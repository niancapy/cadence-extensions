"use strict";
(function install(config, publicUrl, api, parseXml) {
  const { manifest, apiUrl, prefix } = config;
  if (!publicUrl(apiUrl)) throw Error('Invalid request URL');
  globalThis.manifest = manifest;
  const BLOCKED_TYPE_IDS = new Set(config.blockedCategoryIds);
  const adult = new RegExp(config.blockedCategoryPattern, 'i');

  function visible(row) {
    if (/直播|iptv|#genre#/i.test([row.type_name, row.vod_class, row.vod_name].join(' '))) return false;
    if (manifest.nsfw) return true;
    return !BLOCKED_TYPE_IDS.has(String(row.type_id).trim()) &&
      ![row.type_name, row.vod_class, row.vod_name, row.vod_remarks, row.vod_content].some(value => adult.test(value));
  }

  async function request(query, path = '') {
    const response = await cadence.http.request({
      method: 'GET', url: apiUrl + path, query, followRedirects: false,
    }).catch(() => { throw Error('Video request failed'); });
    if (!(response.status >= 200 && response.status < 300)) throw Error('Video request failed');
    if (parseXml) return response.body;
    try {
      return JSON.parse(response.body);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      throw Error('Invalid video response');
    }
  }

  async function videos(params) {
    const data = await api(request, config, params, parseXml);
    if (!Array.isArray(data.list)) throw Error('Invalid video response');
    if (!manifest.nsfw && Array.isArray(data.class)) {
      for (const category of data.class) {
        if (adult.test(category.type_name)) BLOCKED_TYPE_IDS.add(String(category.type_id).trim());
      }
    }
    return data;
  }

  function validId(raw) {
    return raw && !/[\x00-\x1f\x7f-\x9f\u2028\u2029\ud800-\udfff]|\/\/|[?&#=]|\.(?:mp4|m3u8)\b/iu.test(raw);
  }

  async function encode(raw) {
    return prefix + await cadence.crypto.base64UrlEncode(raw);
  }

  async function decode(key) {
    if (typeof key !== 'string' || !/^v1:[\w-]+$/.test(key)) throw Error('Invalid logical key');
    const raw = await cadence.crypto.base64UrlDecode(key.slice(prefix.length));
    if (!validId(raw) || await encode(raw) !== key) throw Error('Invalid logical key');
    return raw;
  }

  function cover(row) {
    return publicUrl(row.vod_pic) ? row.vod_pic : '';
  }

  async function browse(page, keyword) {
    const data = await videos({ page, keyword });
    const items = [];
    for (const row of data.list) {
      const raw = String(row.vod_id ?? '');
      if (!validId(raw) || !row.vod_name?.trim() || !visible(row)) continue;
      items.push({
        mediaId: await encode(raw), title: row.vod_name, cover: cover(row),
        remark: [row.vod_remarks, row.vod_year, row.vod_area, row.type_name].filter(Boolean).join(' · '),
      });
    }
    return { items, hasNextPage: Number(data.pagecount) > page };
  }

  function format(url) {
    if (!publicUrl(url)) return;
    const path = url.split('?', 1)[0].slice(url.indexOf('://') + 3);
    if (!path.includes('/')) return;
    if (/\.m3u8$/i.test(path)) return 'hls';
    if (/\.mp4$/i.test(path)) return 'mp4';
  }

  function playbackLines(row) {
    if (parseXml) return row.lines;
    if (config.engine === 'appysv2' && Array.isArray(row.vod_url_with_player)) {
      return row.vod_url_with_player.map(line => ({
        name: line?.name || line?.code, urls: line?.url, parse: line?.parse,
      }));
    }
    const names = (row.vod_play_from || '').split('$$$');
    return (row.vod_play_url || '').split('$$$').map((urls, index) => ({ name: names[index], urls }));
  }

  async function detail(mediaId) {
    const id = await decode(mediaId);
    const data = await videos({ id });
    const row = data.list.find(item => String(item.vod_id) === id);
    if (!row?.vod_name?.trim() || !visible(row)) throw Error('Video unavailable');
    if (Number(row.parse) === 1 || row.playUrl) throw Error('Playback requires external parsing');
    const lines = [];
    for (const [lineIndex, line] of playbackLines(row).entries()) {
      if (typeof line.urls !== 'string' || !line.urls || Number(line.parse) === 1) continue;
      const name = line.name || '线路 ' + (lineIndex + 1);
      if (!manifest.nsfw && adult.test(name)) continue;
      const episodes = [];
      for (const [index, entry] of line.urls.split(/(?<!&)#/).entries()) {
        const split = entry.indexOf('$');
        const raw = entry.slice(split + 1).trim();
        const title = split > 0 ? entry.slice(0, split).trim() : '第 ' + (index + 1) + ' 集';
        if (!raw || (!manifest.nsfw && adult.test(title))) continue;
        if (!format(raw) && !(config.type === 4 && (publicUrl(raw) || /^[\w.-]+$/.test(raw)))) continue;
        episodes.push({ raw, title, coordinate: lineIndex + ':' + index });
      }
      if (episodes.length) lines.push({ name, episodes });
    }
    if (!lines.length) throw Error('No direct video stream');
    return { row, lines };
  }

  globalThis.getPopular = async function (page = 1) { return browse(page); };
  globalThis.getLatest = async function (page = 1) { return browse(page); };
  globalThis.search = async function (keyword, page = 1) { return browse(page, keyword); };

  globalThis.getDetail = async function (mediaId) {
    const { row, lines } = await detail(mediaId);
    const result = {
      title: row.vod_name, cover: cover(row), lines: [],
      desc: [row.vod_year, row.vod_area, row.type_name, row.vod_actor, row.vod_director,
        row.vod_content].filter(Boolean).join(' · '),
    };
    for (const line of lines) {
      const episodes = [];
      for (const { coordinate, title } of line.episodes) {
        episodes.push({ epId: await encode(coordinate), title });
      }
      result.lines.push({ name: line.name, episodes });
    }
    return result;
  };

  globalThis.getStream = async function (mediaId, epId) {
    const coordinate = await decode(epId);
    if (!/^\d+:\d+$/.test(coordinate)) throw Error('Invalid episode');
    // Re-read and filter even on cold room joins. Coordinates never contain signed URLs.
    const { lines } = await detail(mediaId);
    for (const { name, episodes } of lines) {
      const episode = episodes.find(item => item.coordinate === coordinate);
      if (!episode) continue;
      const { raw } = episode;
      const direct = format(raw);
      if (direct) return { url: raw, format: direct, httpHeaders: {} };
      const { url, header } = await api(request, config, { play: raw, flag: name });
      const kind = format(url);
      if (!kind) throw Error('No direct video stream');
      const httpHeaders = {};
      for (const [key, value] of Object.entries(header || {})) {
        if (/^(?:User-Agent|Referer|Origin)$/i.test(key) && typeof value === 'string' &&
            !/[\x00-\x1f\x7f]/.test(value)) httpHeaders[key] = value;
      }
      return { url, format: kind, httpHeaders };
    }
    throw Error('Episode unavailable');
  };
})({"manifest":{"schemaVersion":2,"mediaType":"video","name":"分享异果","lang":"zh","baseUrl":"https://iqiyizyapi.com","id":"vod.zh.site-1a966c","version":"1.0.0","nsfw":false,"contentWarning":"mixed","capabilities":["popular","latest","search","detail","streams"]},"apiUrl":"https://iqiyizyapi.com/api.php/provide/vod/at/xml/","prefix":"v1:","type":0,"engine":"maccms-xml","blockedCategoryIds":["6","39"],"blockedCategoryPattern":"伦理|倫理|福利|三级|三級|成人|里番|裏番|情色|无码|無碼|有码|有碼|麻豆|18\\+|AV女优|AV女優|色情|写真|寫真|热舞|熱舞|擦边|擦邊|两性|兩性|偷拍|自拍|约炮|約炮|情欲|情慾|黄片|黃片|爆乳|人妻|乱伦|亂倫|\\bjav\\b|porn|hentai|adult|nsfw|xxx"},
function isPublicHttpUrl(value) {
  if (typeof value !== 'string' || /[\s\\#\x00-\x1f\x7f]|%(?![\da-f]{2})/i.test(value)) return false;
  try {
    decodeURI(value);
  } catch (error) {
    if (error instanceof URIError) return false;
    throw error;
  }
  const match = /^https?:\/\/([a-z0-9.-]+)(?::(\d{1,5}))?(?:[/?]|$)/i.exec(value);
  if (!match || (match[2] && (+match[2] === 0 || +match[2] > 65535))) return false;
  const host = match[1].toLowerCase();
  const parts = host.split('.');
  if (parts.length < 2 || host.length > 253 ||
      parts.some(part => !part || part.length > 63 || part.startsWith('-') || part.endsWith('-'))) return false;
  if (/^(?:0x[\da-f]*|\d+)$/.test(parts.at(-1))) {
    if (parts.length !== 4 || parts.some(part => !/^(?:0|[1-9]\d{0,2})$/.test(part) || +part > 255)) return false;
    const [a, b, c] = parts.map(Number);
    return a > 0 && a < 224 && a !== 10 && a !== 127 &&
      !(a === 100 && b >= 64 && b <= 127) && !(a === 169 && b === 254) &&
      !(a === 172 && b >= 16 && b <= 31) && !(a === 192 && (b === 168 ||
        (b === 0 && (c === 0 || c === 2)) || (b === 88 && c === 99))) &&
      !(a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) &&
      !(a === 203 && b === 0 && c === 113);
  }
  return !/\.(?:localhost|local|internal|lan|home|intranet|localdomain|corp|arpa)$/.test(host);
},
async function macCms(request, { type, engine }, { page, keyword, id }, parseXml) {
  if (engine === 'appysv2') {
    let response;
    if (id) response = await request({ id }, 'video_detail');
    else if (keyword) response = await request({ text: keyword, pg: page }, 'search');
    else response = await request({ pg: page, tid: 0 });
    const data = response.data ?? response;
    if (Array.isArray(data)) return { list: data, pagecount: response.pagecount };
    if (id && data.vod_id != null) return { list: [data] };
    return data;
  }
  const ac = type === 0 ? 'videolist' : 'detail';
  const query = id ? { ac, ids: id } : { ac, pg: page };
  if (keyword) query.wd = keyword;
  const body = await request(query);
  return type === 0 ? parseXml(body) : body;
},
function parseMacCmsXml(xml) {
  const data = { class: [], list: [] };
  const fields = {
    id: 'vod_id', tid: 'type_id', type: 'type_name', name: 'vod_name', pic: 'vod_pic',
    year: 'vod_year', area: 'vod_area', actor: 'vod_actor', director: 'vod_director',
    note: 'vod_remarks', des: 'vod_content', class: 'vod_class',
  };
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  const decode = text => text.replace(/&(amp|lt|gt|quot|apos|nbsp|#\d{1,7}|#[xX][\da-fA-F]{1,6});/g, (_, key) => {
    if (key[0] !== '#') return entities[key];
    const code = key[1].toLowerCase() === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1));
    return code <= 0x10ffff ? String.fromCodePoint(code) : '\ufffd';
  });
  const stack = [];
  let video;
  let value = '';
  const tagName = /([a-zA-Z_:][\w.:-]*)/y;
  const attribute = /\s+([a-zA-Z_:][\w.:-]*)\s*=\s*(?:"([^"<]*)"|'([^'<]*)')/y;
  const tagEnd = /\s*(\/?)>/y;
  let pos = 0;
  function take(delimiter) {
    const end = xml.indexOf(delimiter, pos);
    if (end < 0) throw Error('Invalid XML');
    const chunk = xml.slice(pos, end);
    pos = end + delimiter.length;
    return chunk;
  }
  while (pos < xml.length) {
    if (xml[pos] !== '<') {
      if (!stack.length && /\s/.test(xml[pos])) {
        pos++;
        continue;
      }
      value += decode(take('<'));
      pos--;
      continue;
    }
    if (xml.startsWith('<![CDATA[', pos)) {
      pos += 9;
      value += take(']]>');
      continue;
    }
    if (xml.startsWith('<!--', pos)) {
      pos += 4;
      const comment = take('-->');
      if (comment.includes('--') || comment.endsWith('-')) throw Error('Invalid XML');
      continue;
    }
    if (xml.startsWith('<?', pos)) {
      pos += 2;
      if (!/^[a-zA-Z_:][\w.:-]*(?:\s|$)/.test(take('?>'))) throw Error('Invalid XML');
      continue;
    }
    pos++;
    if (xml[pos] === '/') {
      pos++;
      const key = take('>').trimEnd();
      const frame = stack.pop();
      if (frame?.key !== key) throw Error('Invalid XML');
      const { attr } = frame;
      const text = value.trim();
      value = frame.parentText;
      if (key === 'ty') data.class.push({ type_id: attr, type_name: text });
      if (key === 'video') {
        data.list.push(video);
        video = undefined;
      } else if (video && key === 'dd') {
        video.lines.push({ name: attr, urls: text });
      } else if (video && Object.hasOwn(fields, key)) {
        video[fields[key]] = text;
      }
    } else {
      tagName.lastIndex = pos;
      const key = tagName.exec(xml)?.[1];
      if (!key) throw Error('Invalid XML');
      pos = tagName.lastIndex;
      const attributes = Object.create(null);
      while (true) {
        attribute.lastIndex = pos;
        const match = attribute.exec(xml);
        if (!match) break;
        if (Object.hasOwn(attributes, match[1])) throw Error('Invalid XML');
        attributes[match[1]] = decode(match[2] ?? match[3]);
        pos = attribute.lastIndex;
      }
      tagEnd.lastIndex = pos;
      const end = tagEnd.exec(xml);
      if (!end) throw Error('Invalid XML');
      pos = tagEnd.lastIndex;
      if (end[1]) continue;
      const attr = key === 'ty' ? attributes.id : attributes.flag;
      stack.push({ key, attr, parentText: value });
      value = '';
      if (key === 'list') data.pagecount = attributes.pagecount;
      if (key === 'video') video = { lines: [] };
    }
  }
  if (stack.length) throw Error('Invalid XML');
  return data;
});
