globalThis.manifest = {"schemaVersion":2,"mediaType":"comic","lang":"zh","nsfw":false,"contentWarning":"mixed","version":"1.7.0","iconUrl":"https://cdn.jsdelivr.net/gh/keiyoushi/extensions-source@main/src/zh/manhuagui/res/mipmap-xxxhdpi/ic_launcher.png","id":"kei.zh.manhuagui","name":"漫画柜","baseUrl":"https://www.manhuagui.com","mirrors":["https://tw.manhuagui.com","https://www.mhgui.com","https://tw.mhgui.com"],"preferences":[{"key":"showR18Default","label":"显示成人内容","type":"switch","defaultValue":false}],"rateLimit":{"permits":10,"periodMs":10000,"hosts":{"i.hamreus.com":{"permits":4,"periodMs":1000},"cf.hamreus.com":{"permits":4,"periodMs":1000}}},"capabilities":["popular","latest","search","detail","pages"]};
(function install() {
function lzDecompressBase64(input) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  if (!input || input.length > 2097152 || !/^[a-zA-Z0-9+/]+={0,3}$/.test(input)) throw Error('Invalid LZ input');
  let bit = 0;
  function read(width) {
    let value = 0;
    for (let i = 0; i < width; i++, bit++) {
      const digit = alphabet.indexOf(input[Math.floor(bit / 6)]);
      if (digit < 0) throw Error('Truncated LZ input');
      value |= ((digit >> (5 - bit % 6)) & 1) << i;
    }
    return value;
  }
  const first = read(2);
  if (first === 2 && /^Q={0,3}$/.test(input)) return '';
  if (first >= 2) throw Error('Invalid LZ prefix');
  let previous = String.fromCharCode(read(first ? 16 : 8));
  const dictionary = [null, null, null, previous];
  const output = [previous];
  let length = 1;
  let width = 3;
  for (;;) {
    const code = read(width);
    if (code === 2) return output.join('');
    if (code < 2) dictionary.push(String.fromCharCode(read(code ? 16 : 8)));
    const entry = code < 2 ? dictionary.at(-1) : code === dictionary.length ? previous + previous[0] : dictionary[code];
    if (!entry || (length += entry.length) > 2097152 || dictionary.length > 262144) throw Error('Invalid LZ stream');
    output.push(entry);
    dictionary.push(previous + entry[0]);
    if (dictionary.length >= 2 ** width) width++;
    previous = entry;
  }
}
function unpackPackedJs(source) {
  if (source.length > 2097152) throw Error('Packed input too large');
  const signature = /function\s*\(\s*p\s*,\s*a\s*,\s*c\s*,\s*k\s*,\s*e\s*,\s*\w+\s*\)/.exec(source);
  if (!signature) throw Error('Unknown packed format');
  const args = /}\s*\(?\s*\(\s*('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")\s*\.split\(\s*['"]\|['"]\s*\)/.exec(source.slice(signature.index));
  if (!args) throw Error('Invalid packed arguments');
  const literal = value => value.slice(1, -1).replace(/\\(['"\\\/]|x[\da-f]{2}|u[\da-f]{4}|[nrt])/gi, (_, part) =>
    part.length > 1 ? String.fromCharCode(parseInt(part.slice(1), 16)) : ({ n: '\n', r: '\r', t: '\t' })[part] || part);
  const radix = Number(args[2]);
  const words = literal(args[4]).split('|');
  if (radix < 2 || radix > 62 || words.length !== Number(args[3])) throw Error('Invalid packed dictionary');
  const digits = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let length = 0;
  return literal(args[1]).replace(/\b[0-9a-zA-Z]+\b/g, token => {
    let index = 0;
    for (const digit of token) {
      const value = digits.indexOf(digit);
      index = index * radix + value;
      if (value >= radix || index >= words.length) return token;
    }
    const word = words[index] || token;
    length += word.length;
    if (length > 4194304) throw Error('Packed output too large');
    return word;
  });
}
(function install(manifest, config, keyCodec, adapter, invalidText, codecs, validateTransform) {
  'use strict';
  globalThis.manifest = manifest;
  const { encodeKey, decodeKey } = keyCodec(cadence.crypto);
  const defaults = config;
  let base, origin, headers, custom, current;

  // The host selects the mirror after validating the script manifest.
  function selectMirror() {
    const selected = (cadence.source?.baseUrl || manifest.baseUrl).replace(/\/$/, '');
    if (base === selected) return;
    base = selected;
    origin = base.match(/^https?:\/\/[^/]+/)[0];
    current = undefined;
    config = { ...defaults };
    for (const key of ['headers', 'imageHeaders']) {
      if (defaults[key]) config[key] = { ...defaults[key] };
    }
    if (base !== manifest.baseUrl) {
      for (const values of [config, config.headers, config.imageHeaders]) {
        for (const [key, value] of Object.entries(values ?? {})) {
          if (typeof value === 'string' && (value === manifest.baseUrl || value.startsWith(manifest.baseUrl + '/'))) {
            values[key] = base + value.slice(manifest.baseUrl.length);
          }
        }
      }
    }
    headers = { Referer: base + '/', ...config.headers };
    for (const name of config.removeHeaders || []) delete headers[name];
    custom = adapter({ base, origin, config, manifest, headers, html, json, request, cards, details,
      chapters, images, text, image, attr, format, form, pathOf, absolute, failure, codecs, ...codecs });
  }

  function plain(value) {
    const label = (value || '').replace(/\s+/g, ' ').trim();
    return invalidText.test(label) ? '' : label;
  }

  function headersFor(url, values = headers, media = false) {
    const copy = { ...values };
    if (!url.startsWith(origin + '/')) {
      for (const key of Object.keys(copy)) {
        const allowed = media ? /^(?:referer|origin|accept|accept-language|user-agent|content-type|x-requested-with)$/i.test(key)
          : !/cookie|authorization|token|api-key|secret/i.test(key);
        if (!allowed) delete copy[key];
      }
    }
    return copy;
  }

  function absolute(value) {
    if (!value) return '';
    if (typeof value !== 'string' || /[\x00-\x1f\x7f]/.test(value)) throw Error('Invalid media URL');
    if (value.startsWith('//')) value = origin.split(':')[0] + ':' + value;
    if (value.startsWith('/')) value = origin + value;
    if (!/^[a-zA-Z][\w+.-]*:/.test(value)) value = base + '/' + value;
    if (!/^https?:\/\/[^/?#@\s\\]+(?:[/?]|$)/i.test(value) || /[\s\\]/.test(value)) throw Error('Invalid media URL');
    return value;
  }

  function pathOf(value) {
    const url = absolute(value).split('#')[0];
    if (!url.startsWith(origin + '/')) throw Error('Foreign logical path');
    return url.slice(origin.length);
  }

  function failure(code, message) {
    return cadence.error ? cadence.error(code, message) : Error(message);
  }

  async function request(url, body, extra = {}) {
    if (config.optInCookie && await (cadence.prefs ?? cadence.storage).get('showR18Default') === true) {
      extra = { ...extra, Cookie: config.optInCookie };
    }
    const options = { headers: headersFor(absolute(url), { ...headers, ...extra }) };
    if (body !== undefined) options.headers['Content-Type'] ??= 'application/x-www-form-urlencoded';
    for (const name of config.removeHeaders || []) delete options.headers[name];
    const response = body === undefined
      ? await cadence.http.get(absolute(url), options)
      : await cadence.http.post(absolute(url), body, options);
    if (response.status === 401) throw failure('loginRequired', 'HTTP 401');
    if ([403, 503].includes(response.status) && /cf-turnstile|cf-chl-|Just a moment/i.test(response.body)) {
      throw failure('challengeRequired', 'Site challenge');
    }
    if (response.status < 200 || response.status >= 300) throw Error('HTTP ' + response.status);
    return response;
  }

  async function html(url, body, extra) {
    const response = await request(url, body, extra);
    return cadence.html.parse(response.body, response.url || absolute(url));
  }

  async function json(url, body, extra) {
    return JSON.parse((await request(url, body, extra)).body);
  }

  async function first(node, selector) {
    return selector ? node.selectFirst(selector) : node;
  }

  async function text(node, selector) {
    const field = await first(node, selector);
    return field?.text().trim() || field?.attr('content') || '';
  }

  function attr(node, name) {
    if (!node?.attr(name)) return '';
    if (/[\x00-\x1f\x7f]/.test(node.attr(name))) throw Error('Invalid media URL');
    return node.absUrl(name) || node.attr(name).trim();
  }

  function image(node, name) {
    for (const key of [...[name].flat(), 'data-src', 'data-original', 'data-lazy-src', 'data-cfsrc', 'src', 'content']) {
      if (key && node?.attr(key) && !node.attr(key).startsWith('data:')) return attr(node, key);
    }
    return '';
  }

  function format(template, page, keyword, encode = true) {
    return template.replace(/\{paged:([^{}]*(?:\{(?:page0?|offset1?:\d+)\}[^{}]*)*)\}/g, (_, part) => page > 1 ? part : '')
      .replaceAll('{paged}', page > 1 ? 'page/' + page + '/' : '')
      .replaceAll('{page}', page).replaceAll('{page0}', page - 1)
      .replace(/\{offset(1)?(?::(\d+))?\}/g, (_, one, size) => (page - 1) * (size || config.size || 20) + (one ? 1 : 0))
      .replace(/\{(q|trim)\}/g, (_, type) => {
        const value = type === 'trim' ? keyword.trim() : keyword;
        return encode ? encodeURIComponent(value) : value;
      });
  }

  function form(mode, page, keyword) {
    const fields = config.forms?.[mode] || config.jsonBodies?.[mode];
    if (!fields) return;
    const body = Object.create(null);
    for (const [key, value] of Object.entries(fields)) {
      if (typeof value !== 'string') body[key] = value;
      else {
        const field = format(value, page, keyword, false);
        body[key] = config.numeric?.[mode]?.includes(key) ? Number(field) : field;
      }
    }
    return config.jsonBodies?.[mode] ? JSON.stringify(body) : body;
  }

  async function cards(doc, mode, coverImage = image) {
    const rows = [];
    for (const node of await doc.select(config[mode + 'Selector'] || config.items)) {
      const link = node.hasAttr(config.linkAttr || 'href') ? node : await first(node, config[mode + 'Link'] || config.link || 'a[href]');
      const cover = await first(node, config.listCover || 'img');
      const raw = link?.attr(config.linkAttr || 'href');
      if (!raw || /[\x00-\x1f\x7f]/.test(raw)) continue;
      const url = config.linkPrefix ? config.linkPrefix + raw : attr(link, config.linkAttr || 'href');
      const label = config[mode + 'Title'] || config.listTitle;
      const title = (label && await text(node, label)) || link?.attr('title') || link?.text().trim() || cover?.attr('alt');
      if (url && title) rows.push({ url, title, cover: await coverImage(cover, config.coverAttr) });
    }
    const next = config[mode + 'Next'] || config.next || 'a[rel=next], a.next, .pagination .next a';
    return { rows, hasNextPage: !!await doc.selectFirst(next) || rows.length === config.size };
  }

  async function chapters(doc) {
    const rows = [];
    for (const node of await doc.select(config.chapters)) {
      let link;
      if (config.chapterLink === 'a:not(:has(img))') {
        for (const anchor of await node.select('a[href]')) {
          if (!await anchor.selectFirst('img')) {
            link = anchor;
            break;
          }
        }
      } else link = node.hasAttr('href') ? node : await first(node, config.chapterLink || 'a[href]');
      const url = attr(link, config.chapterAttr || 'href');
      const title = (config.chapterName && await text(node, config.chapterName)) || link?.text() || link?.attr('title');
      if (url && title) {
        const row = { url, title };
        if (config.dateFormat && config.dateSelector) {
          const dateText = await text(node, config.dateSelector);
          const values = dateText.match(/\d+/g);
          const fields = config.dateFormat.match(/y+|u+|M+|d+/g);
          if (values?.length === 3 && fields?.length === 3 && !config.dateFormat.includes('MMM')) {
            const parts = Object.fromEntries(fields.map((name, i) => [name[0], Number(values[i])]));
            const year = parts.y || parts.u;
            const date = new Date(Date.UTC(year, parts.M - 1, parts.d));
            if (year >= 1000 && date.getUTCMonth() === parts.M - 1 && date.getUTCDate() === parts.d) {
              row.updated_at_ms = date.getTime();
            }
          }
        }
        rows.push(row);
      }
    }
    return rows;
  }

  async function details(doc, url) {
    const title = await text(doc, config.title || 'h1, meta[property="og:title"]');
    const cover = image(await doc.selectFirst(config.cover || 'meta[property="og:image"], .cover img'));
    const desc = await text(doc, config.desc || 'meta[name=description], .description');
    const author = config.author ? await text(doc, config.author) : '';
    let list;
    if (config.single) list = [{ title, url }];
    else if (config.totalSelector) {
      const form = await doc.selectFirst(config.totalSelector);
      const count = form ? Number(form.attr('data-total')) : 1;
      if (!Number.isInteger(count) || count < 1 || count > 10000) throw Error('Invalid part count');
      list = Array.from({ length: count }, (_, i) => ({
        title: 'Page ' + (count - i), url: i === count - 1 ? url : url.replace(/\/$/, '') + '/' + (count - i),
      }));
    } else if (config.partSelector) {
      const nodes = await doc.select(config.partSelector);
      const count = nodes.length ? Number(nodes.at(-1).text()) : 1;
      if (!Number.isInteger(count) || count < 1 || count > 10000) throw Error('Invalid part count');
      list = Array.from({ length: count }, (_, i) => ({ title: 'Part ' + (count - i), url: url.replace(/\/$/, '') + '/' + (count - i) }));
    } else {
      list = await paginated(doc, config.chapterNext, chapters);
      if (!list.length && config.singleFallback) list.push({ title: config.singleFallback, url });
    }
    return { title, cover, desc, author, chapters: list };
  }

  async function paginated(doc, selector, extract) {
    const rows = await extract(doc);
    if (!selector) return rows;
    const seen = new Set();
    let next = attr(await doc.selectFirst(selector), 'href');
    while (next) {
      const path = pathOf(next);
      if (seen.has(path)) throw Error('Invalid pagination');
      seen.add(path);
      const page = await html(path);
      rows.push(...await extract(page));
      next = attr(await page.selectFirst(selector), 'href');
    }
    return rows;
  }

  async function imageList(doc) {
    const urls = [];
    for (const element of await doc.select(config.pages)) {
      const img = element.tag === 'img' || config.pageAttr ? element : await element.selectFirst('img');
      const url = config.pageOverride ? attr(img, config.pageAttr) : image(img, config.pageAttr);
      if (url) {
        const src = config.upgradeHttp ? url.replace(/^http:/, 'https:') : url;
        urls.push(config.imageReplace ? src.replace(...config.imageReplace) : src);
      }
    }
    return urls;
  }

  async function images(doc, chapter) {
    if (config.locked && await doc.selectFirst(config.locked)) throw failure('lockedChapter', 'Restricted chapter');
    const links = config.pageNumbers && await doc.select(config.pageNumbers);
    const urls = await paginated(doc, config.pageNext, imageList);
    if (links) {
      const last = links.reduce((max, node) => Math.max(max, Number(node.text()) || 0), 1);
      if (!Number.isInteger(last) || last > 10000) throw Error('Invalid page count');
      for (let page = 2; page <= last; page++) {
        const next = await html(chapter.replace(/\/$/, '') + '/' + page);
        urls.push(...await imageList(next));
      }
    }
    return urls;
  }

  function mediaHeaders(url, extra) {
    const defaults = config.imageHeaders && (!config.foreignImages || !url.startsWith(origin + '/'))
      ? config.imageHeaders : headers;
    return headersFor(url, { ...defaults, ...extra }, true);
  }

  function coverFields(row) {
    const cover = absolute(row.cover);
    const fields = { cover, coverHeaders: config.foreignImages ? mediaHeaders(cover) : headersFor(cover) };
    if (cover && row.coverTransform !== undefined) fields.coverTransform = validateTransform(row.coverTransform);
    return fields;
  }

  async function browse(mode, page, keyword = '', filters = {}) {
    selectMirror();
    let result;
    if (custom.list) result = await custom.list(mode, page, keyword, filters);
    else {
      const route = format(config[mode], page, keyword);
      const url = route.startsWith('/') ? base + route : route;
      const extra = config.jsonBodies?.[mode] ? { 'Content-Type': 'application/json' } : {};
      const body = form(mode, page, keyword);
      result = await cards(await html(url, body, extra), mode);
    }
    const items = [];
    const ids = new Set();
    let invalidCard;
    const filter = config.languageFilter;
    for (const row of result.rows) {
      const title = typeof row.title === 'string' && plain(row.title);
      if (!title || !row.url) {
        invalidCard ??= Error(!title ? 'Missing title' : 'Invalid media URL');
        continue;
      }
      if (filter?.suffix && title.endsWith(filter.suffix) === filter.exclude) continue;
      try {
        const path = pathOf(row.url);
        const mediaId = await encodeKey(config.lowercase ? path.toLowerCase() : path);
        if (ids.has(mediaId)) continue;
        items.push({ mediaId, title, remark: '', ...coverFields(row) });
        ids.add(mediaId);
      } catch (error) {
        if (!(error instanceof URIError) && !['Invalid media URL', 'Foreign logical path', 'Unsafe logical path'].includes(error.message)) throw error;
        invalidCard ??= error;
      }
    }
    if (!items.length && invalidCard) throw invalidCard;
    return { items, hasNextPage: !!result.hasNextPage };
  }

  if (config.popular) globalThis.getPopular = async (page = 1, filters = {}) => browse('popular', page, '', filters);
  if (config.latest) globalThis.getLatest = async (page = 1, filters = {}) => browse('latest', page, '', filters);
  globalThis.search = async (keyword, page = 1, filters = {}) => browse('search', page, keyword, filters);
  globalThis.getDetail = async id => {
    selectMirror();
    const path = await decodeKey(id);
    const manga = custom.detail ? await custom.detail(path) : await details(await html(path), path);
    const list = [];
    const ids = new Set();
    for (const row of config.reverse ? [...manga.chapters].reverse() : manga.chapters) {
      const chapterPath = pathOf(row.url);
      const chapter_id = await encodeKey(config.chapterUrlReplace ? chapterPath.replace(...config.chapterUrlReplace) : chapterPath);
      if (ids.has(chapter_id)) continue;
      ids.add(chapter_id);
      if (!plain(row.title)) throw Error('Missing chapter title');
      list.push({ chapter_id, title: plain(row.title), index: list.length, updated_at_ms: row.updated_at_ms });
    }
    if (!list.length || !plain(manga.title)) throw Error('Missing details or chapters');
    return { title: plain(manga.title), ...coverFields(manga),
      tags: manga.tags && [...new Set(manga.tags.map(plain).filter(Boolean))],
      desc: plain(manga.desc), author: plain(manga.author), chapters: list };
  };
  async function loadPages(comicId, chapterId) {
    const comic = await decodeKey(comicId);
    const chapter = await decodeKey(chapterId);
    let urls;
    if (custom.pages && !config.pageOverride) urls = await custom.pages(chapter, comic);
    else if (config.landingRedirect) {
      let response = await request(chapter);
      const go = response.url.match(/[?&]go=([^&]+)/)?.[1];
      if (go) response = await request(pathOf(decodeURIComponent(go)));
      if (/[?&]go=/.test(response.url)) throw failure('lockedChapter', 'Restricted chapter');
      urls = await images(await cadence.html.parse(response.body, response.url), chapter);
    } else urls = await images(await html(chapter), chapter);
    if (!urls.length) throw Error('Missing pages');
    return urls;
  }

  function resolved(page) {
    const url = absolute(typeof page === 'string' ? page : page?.url);
    if (!url) throw Error('Invalid page');
    const result = { url, httpHeaders: mediaHeaders(url, page.httpHeaders) };
    if (page.imageTransform !== undefined) result.imageTransform = validateTransform(page.imageTransform);
    return result;
  }

  globalThis.getChapterPages = async (comicId, chapterId) => {
    selectMirror();
    const pages = await loadPages(comicId, chapterId);
    if (config.lazyPages) current = { comicId, chapterId, pages };
    return { pages: pages.map((page, index) => config.lazyPages
      ? { index, lazy: true, pageToken: String(index + 1) }
      : { index, ...resolved(page) }) };
  };
  if (config.lazyPages) globalThis.resolvePageUrl = async (comicId, chapterId, token) => {
    selectMirror();
    if (!/^[1-9]\d{0,4}$/.test(token)) throw Error('Invalid page token');
    const pages = current?.comicId === comicId && current.chapterId === chapterId
      ? current.pages : await loadPages(comicId, chapterId);
    const page = pages[Number(token) - 1];
    if (!page) throw Error('Invalid page token');
    return resolved(custom.resolve ? await custom.resolve(page) : page);
  };
})(
{
  "schemaVersion": 2,
  "mediaType": "comic",
  "lang": "zh",
  "nsfw": false,
  "contentWarning": "mixed",
  "version": "1.7.0",
  "iconUrl": "https://cdn.jsdelivr.net/gh/keiyoushi/extensions-source@main/src/zh/manhuagui/res/mipmap-xxxhdpi/ic_launcher.png",
  "id": "kei.zh.manhuagui",
  "name": "漫画柜",
  "baseUrl": "https://www.manhuagui.com",
  "mirrors": [
    "https://tw.manhuagui.com",
    "https://www.mhgui.com",
    "https://tw.mhgui.com"
  ],
  "preferences": [
    {
      "key": "showR18Default",
      "label": "显示成人内容",
      "type": "switch",
      "defaultValue": false
    }
  ],
  "rateLimit": {
    "permits": 10,
    "periodMs": 10000,
    "hosts": {
      "i.hamreus.com": {
        "permits": 4,
        "periodMs": 1000
      },
      "cf.hamreus.com": {
        "permits": 4,
        "periodMs": 1000
      }
    }
  },
  "capabilities": [
    "popular",
    "latest",
    "search",
    "detail",
    "pages"
  ]
},
{
  "popular": true,
  "latest": true,
  "headers": {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
    "Accept-Language": "zh-CN,zh;q=0.9,en-US;q=0.8,en;q=0.7"
  },
  "items": "ul#contList > li",
  "link": "a.bcover",
  "searchSelector": "div.book-result > ul > li",
  "searchLink": "div.book-detail dl > dt > a",
  "next": "span.current + a",
  "ownsHeaders": true
},
function keyCodec(crypto) {
  function validate(path) {
    const decoded = decodeURIComponent(path);
    if (!/^\/(?!\/)/.test(path) || /\/\/|\\|[\x00-\x1f\x7f#]|(?:^|\/)\.\.?(?:\/|$|\?)|%(?:2e|2f|5c|0d|0a)/i.test(decoded) ||
        /(?:[?&])(?:token|sig|signature|expires|access_token|api_key|x-amz-[\w-]+)=/i.test(decoded)) {
      throw Error('Unsafe logical path');
    }
    return path;
  }
  async function encodeKey(path) {
    return 'k1:' + (await crypto.base64UrlEncode(validate(path))).replace(/=+$/, '');
  }
  async function decodeKey(key) {
    if (!/^k1:[\w-]+$/.test(key)) throw Error('Invalid logical key');
    const path = validate(await crypto.base64UrlDecode(key.slice(3)));
    if (await encodeKey(path) !== key) throw Error('Noncanonical logical key');
    return path;
  }
  return { encodeKey, decodeKey };
},
host => {
      const readerPages = (urls, headers) => urls.map((url, i) => ({ url, httpHeaders: headers(i) }));
      const create = function manhuagui({ base, html, cards, text, image }) {
  async function options() {
    return await (cadence.prefs ?? cadence.storage).get('showR18Default') === true ? { Cookie: 'isAdult=1' } : {};
  }
  return {
    async list(mode, page, keyword) {
      const route = keyword ? '/s/' + encodeURIComponent(keyword) : '/list/' + (mode === 'latest' ? 'update' : 'view');
      return cards(await html(route + '_p' + page + '.html', undefined, await options()), keyword ? 'search' : 'popular');
    },
    async detail(path) {
      const headers = await options();
      const doc = await html(path, undefined, headers);
      const hidden = await doc.selectFirst('#__VIEWSTATE');
      if (hidden && !headers.Cookie) throw Error('Restricted chapter list');
      const list = hidden ? await cadence.html.parse(lzDecompressBase64(hidden.attr('value')), base + path) : doc;
      const chapters = [];
      for (const section of await list.select('[id^=chapter-list-]')) {
        for (const group of (await section.select('ul')).reverse()) {
          for (const link of await group.select('li > a.status0')) {
            const title = link.attr('title') || (await link.selectFirst('span')).ownText();
            chapters.push({ title, url: link.attr('href') });
          }
        }
      }
      return { title: await text(doc, 'div.book-title > h1:nth-child(1)'), cover: image(await doc.selectFirst('p.hcover > img')),
        desc: await text(doc, 'div#intro-all'), chapters };
    },
    async pages(path) {
      const headers = await options();
      const doc = await html(path, undefined, headers);
      if (!headers.Cookie && await doc.selectFirst('#erroraudit_show')) throw Error('Restricted chapter');
      const reader = (await doc.select('script')).find(node => node.data().includes('function(p,a,c,k,e,'));
      if (!reader) throw Error('Missing reader data');
      const packed = reader.data().replace(/['"]([0-9A-Za-z+/=]+)['"]\[['"][^'"]*['"]\]\(['"][^'"]*['"]\)/g,
        (_, data) => "'" + lzDecompressBase64(data) + "'.split('|')");
      const script = unpackPackedJs(packed.replace(/\\'/g, '-'));
      const data = JSON.parse(script.slice(script.indexOf('{'), script.lastIndexOf('}') + 1));
      const query = data.sl ? '?e=' + data.sl.e + '&m=' + data.sl.m : '';
      return data.files.map(file => 'https://i.hamreus.com' + data.path + file + query);
    },
  };
};
      const options = { ...host, readerPages };
      return create(options);
    },
new RegExp("[\\x00-\\x1f\\x7f-\\x9f\\u2028\\u2029]|<[^>]*>|(?:^|[^a-zA-Z0-9_])(?:(?:[sS][iI][gG]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS]|[xX]-[aA][mM][zZ]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[sS][eE][cC][uU][rR][iI][tT][yY]-[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS])|[xX]-[gG][oO][oO][gG]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[eE][xX][pP][iI][rR][eE][sS])|[aA][cC][cC][eE][sS][sS][_-][tT][oO][kK][eE][nN]|[aA][pP][iI][_-][kK][eE][yY])\\s*=|(?:[aA][uU][tT][hH][oO][rR][iI][zZ][aA][tT][iI][oO][nN]|[cC][oO][oO][kK][iI][eE]|[rR][eE][fF][eE][rR][eE][rR]|[uU][sS][eE][rR]-[aA][gG][eE][nN][tT]|[hH][eE][aA][dD][eE][rR][sS]|[xX]-[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][uU][tT][hH]-[tT][oO][kK][eE][nN]|[xX]-[tT][oO][kK][eE][nN]|[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][cC][cC][eE][sS][sS]-[tT][oO][kK][eE][nN])\\s*[:：])|://|(?:^|[^a-zA-Z0-9_+-])(?:(?:[dD][aA][tT][aA]|[jJ][aA][vV][aA][sS][cC][rR][iI][pP][tT]|[fF][iI][lL][eE]|[bB][lL][oO][bB]|[hH][tT][tT][pP][sS]?|[wW][sS][sS]?):|(?:[wW][wW][wW]\\.|//)\\S)|//|\\\\|[wW][wW][wW]\\.|<[sS][cC][rR][iI][pP][tT]|[?&](?:[sS][iI][gG]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE])=|\\.(?:[jJ][pP][eE]?[gG]|[pP][nN][gG]|[gG][iI][fF]|[wW][eE][bB][pP]|[aA][vV][iI][fF]|[bB][mM][pP]|[sS][vV][gG]|[mM][pP]4|[mM]3[uU]8|[wW][eE][bB][mM]|[hH][tT][mM][lL]?)\\b", "u"), {lzDecompressBase64, unpackPackedJs}, undefined);

})();

;globalThis.manifest.verified = {"at":"2026-12-28T02:34:49.807Z","stage":"first_image","region":"CN"};
