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
  "id": "kei.zh-hant.kutoon.3874256377332050007",
  "name": "咕咚漫畫",
  "mediaType": "comic",
  "version": "1.6.7.1.2.0",
  "lang": "zh-Hant",
  "nsfw": false,
  "contentWarning": "mixed",
  "baseUrl": "https://www.kutoon.com",
  "iconUrl": "https://cdn.jsdelivr.net/gh/keiyoushi/extensions-source@main/src/zh/kutoon/res/mipmap-xxxhdpi/ic_launcher.png",
  "origin": {
    "provider": "keiyoushi",
    "pkg": "eu.kanade.tachiyomi.extension.zh.favcomic",
    "sourceId": "3874256377332050007",
    "commit": "b7e8d357b1ede708f592bac9c6256c49302af900",
    "convertedBy": "keiyoushi-converter@1.2.0"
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
  "unsafeText": [
    "[\\x00-\\x1f\\x7f-\\x9f\\u2028\\u2029]|<[^>]*>|(?:^|[^a-zA-Z0-9_])(?:(?:[sS][iI][gG]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS]|[xX]-[aA][mM][zZ]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[sS][eE][cC][uU][rR][iI][tT][yY]-[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS])|[xX]-[gG][oO][oO][gG]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[eE][xX][pP][iI][rR][eE][sS])|[aA][cC][cC][eE][sS][sS][_-][tT][oO][kK][eE][nN]|[aA][pP][iI][_-][kK][eE][yY])\\s*=|(?:[aA][uU][tT][hH][oO][rR][iI][zZ][aA][tT][iI][oO][nN]|[cC][oO][oO][kK][iI][eE]|[rR][eE][fF][eE][rR][eE][rR]|[uU][sS][eE][rR]-[aA][gG][eE][nN][tT]|[hH][eE][aA][dD][eE][rR][sS]|[xX]-[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][uU][tT][hH]-[tT][oO][kK][eE][nN]|[xX]-[tT][oO][kK][eE][nN]|[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][cC][cC][eE][sS][sS]-[tT][oO][kK][eE][nN])\\s*[:：])",
    "://|(?:^|[^a-zA-Z0-9_+-])(?:(?:[dD][aA][tT][aA]|[jJ][aA][vV][aA][sS][cC][rR][iI][pP][tT]|[fF][iI][lL][eE]|[bB][lL][oO][bB]|[hH][tT][tT][pP][sS]?|[wW][sS][sS]?):|(?:[wW][wW][wW]\\.|//)\\S)",
    "//|\\\\|[wW][wW][wW]\\.|<[sS][cC][rR][iI][pP][tT]|[?&](?:[sS][iI][gG]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE])=|\\.(?:[jJ][pP][eE]?[gG]|[pP][nN][gG]|[gG][iI][fF]|[wW][eE][bB][pP]|[aA][vV][iI][fF]|[bB][mM][pP]|[sS][vV][gG]|[mM][pP]4|[mM]3[uU]8|[wW][eE][bB][mM]|[hH][tT][mM][lL]?)\\b"
  ],
  "key": "6X+b6.E>bsXb}+=N",
  "imageTransform": true,
  "wrap": "LAWd6KPgCzOtjxGN",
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
(host => (function install(host, create) {
  // Only individual XHR requests should carry this header.
  delete host.headers['X-Requested-With'];
  const invalid = host.config.unsafeText.map(pattern => new RegExp(pattern, 'u'));
  function plain(value) {
    const text = (value ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return invalid.some(re => re.test(text)) ? '' : text;
  }
  function clean(row) {
    row.title = plain(row.title);
    if (!row.title) throw Error('Invalid title');
    if (!row.url || /[\x00-\x1f\x7f#]/.test(row.url)) throw Error('Invalid logical path');
  }
  function readerPages(urls, headersFor) {
    return urls.map((url, index) => ({ url, httpHeaders: headersFor(index) }));
  }
  const site = create({ ...host, readerPages });
  return {
    async list(mode, page, keyword) {
      const result = await site.list(mode, page, keyword);
      result.rows.forEach(clean);
      return result;
    },
    async detail(path) {
      const manga = await site.detail(path);
      manga.chapters.forEach(clean);
      return { ...manga, title: plain(manga.title), desc: plain(manga.desc), author: plain(manga.author) };
    },
    pages: site.pages,
  };
})(host, function kutoon({ html, manifest, config, text, image, pathOf }) {
  const prefix = manifest.lang === 'zh-Hant' ? '/zh-hant' : '';
  const document = path => html(path, undefined, { Cookie: 'viewId=' + Date.now() + String(Math.floor(Math.random() * 10000)).padStart(4, '0') });
  const coverTransform = { type: 'aesDecrypt', cipher: 'CBC', padding: 'pkcs7', key: config.key, prependedIvLength: 16 };
  const encrypted = url => /^(?:(?:https?:)?\/\/[^/]+)?\/image\//.test(url);
  function thumbnail(img) {
    const cover = image(img);
    return encrypted(cover) ? { cover, coverTransform } : { cover };
  }
  return {
    async list(mode, page, keyword) {
      const search = mode === 'search';
      const params = [];
      if (search) params.push('q=' + encodeURIComponent(keyword));
      if (mode === 'popular') params.push('sort=popular');
      if (page > 1) params.push('page=' + page);
      const doc = await document(prefix + (search ? '/search' : '/category') + (params.length ? '?' + params.join('&') : ''));
      const rows = [];
      for (const link of await doc.select(search ? '.sbox a.res' : '#grid a.poster')) {
        const slug = pathOf(link.absUrl('href')).split('/').pop();
        const img = await link.selectFirst(search ? '.th img' : '.cv img');
        rows.push({ title: link.attr('title'), url: prefix + '/comic/' + slug, ...thumbnail(img) });
      }
      return { rows, hasNextPage: !!await doc.selectFirst('.pager a[rel=next]') };
    },
    async detail(path) {
      const doc = await document(path);
      const chapters = [];
      for (const link of await doc.select('#eps a.ep')) {
        if (await link.selectFirst('.side .mark.coin')) continue;
        chapters.push({ title: await text(link, '.tx b'), url: path + '/' + pathOf(link.absUrl('href')).split('/').pop() });
      }
      return {
        title: await text(doc, '.cm_main h1'), ...thumbnail(await doc.selectFirst('.cm_cover img')),
        desc: await text(doc, '.cm_main .cm_brief'), author: (await doc.select('.cm_main .cm_by a')).map(a => a.text()).join(', '),
        chapters: chapters.reverse(),
      };
    },
    async pages(path) {
      const doc = await document(path);
      const reader = await doc.selectFirst('.comic_chapter_box');
      if (reader?.attr('code') !== '0') throw Error('Locked chapter');
      const wrapped = reader.attr('data-k');
      let transform = coverTransform;
      if (wrapped) {
        const hex = await cadence.crypto.xorBytes({
          data: wrapped.padEnd(Math.ceil(wrapped.length / 4) * 4, '='), key: '00', keyEncoding: 'hex', outputEncoding: 'hex',
        });
        const key = await cadence.crypto.aesDecrypt({
          cipher: 'CBC', key: config.wrap, iv: hex.slice(0, 32), ivEncoding: 'hex',
          ciphertext: hex.slice(32), inputEncoding: 'hex', outputEncoding: 'hex',
        });
        if (key.length !== 32) throw Error('Invalid page key');
        transform = { ...coverTransform, key, keyEncoding: 'hex' };
      }
      return (await doc.select('#content > img[data-src]')).map(img => {
        const url = image(img);
        return encrypted(url) ? { url, imageTransform: transform } : url;
      });
    },
  };
})),
new RegExp("[\\x00-\\x1f\\x7f-\\x9f\\u2028\\u2029]|<[^>]*>|(?:^|[^a-zA-Z0-9_])(?:(?:[sS][iI][gG]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS]|[xX]-[aA][mM][zZ]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[sS][eE][cC][uU][rR][iI][tT][yY]-[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS])|[xX]-[gG][oO][oO][gG]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[eE][xX][pP][iI][rR][eE][sS])|[aA][cC][cC][eE][sS][sS][_-][tT][oO][kK][eE][nN]|[aA][pP][iI][_-][kK][eE][yY])\\s*=|(?:[aA][uU][tT][hH][oO][rR][iI][zZ][aA][tT][iI][oO][nN]|[cC][oO][oO][kK][iI][eE]|[rR][eE][fF][eE][rR][eE][rR]|[uU][sS][eE][rR]-[aA][gG][eE][nN][tT]|[hH][eE][aA][dD][eE][rR][sS]|[xX]-[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][uU][tT][hH]-[tT][oO][kK][eE][nN]|[xX]-[tT][oO][kK][eE][nN]|[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][cC][cC][eE][sS][sS]-[tT][oO][kK][eE][nN])\\s*[:：])|://|(?:^|[^a-zA-Z0-9_+-])(?:(?:[dD][aA][tT][aA]|[jJ][aA][vV][aA][sS][cC][rR][iI][pP][tT]|[fF][iI][lL][eE]|[bB][lL][oO][bB]|[hH][tT][tT][pP][sS]?|[wW][sS][sS]?):|(?:[wW][wW][wW]\\.|//)\\S)|//|\\\\|[wW][wW][wW]\\.|<[sS][cC][rR][iI][pP][tT]|[?&](?:[sS][iI][gG]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE])=|\\.(?:[jJ][pP][eE]?[gG]|[pP][nN][gG]|[gG][iI][fF]|[wW][eE][bB][pP]|[aA][vV][iI][fF]|[bB][mM][pP]|[sS][vV][gG]|[mM][pP]4|[mM]3[uU]8|[wW][eE][bB][mM]|[hH][tT][mM][lL]?)\\b", "u"), {}, function validateImageTransform(value) {
  const check = valid => { if (!valid) throw Error('Invalid image transform'); };
  const integer = (n, min = 1, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n >= min && n <= max;
  const fields = (...allowed) => check(Object.keys(value).every(name => name === 'type' || allowed.includes(name)));
  const bytes = (text, encoding = 'utf8') => {
    check(typeof text === 'string');
    if (encoding === 'hex') {
      check(text.length % 2 === 0 && !/[^a-f0-9]/i.test(text));
      return text.length / 2;
    }
    if (encoding === 'base64') {
      check(text.length % 4 === 0 && /^[A-Za-z0-9+/]*={0,2}$/.test(text));
      if (text.endsWith('==')) check(/[AQgw]==$/.test(text));
      else if (text.endsWith('=')) check(/[AEIMQUYcgkosw048]=$/.test(text));
      return text.length / 4 * 3 - (text.endsWith('==') ? 2 : text.endsWith('=') ? 1 : 0);
    }
    check(encoding === 'utf8');
    let size = 0;
    for (const char of text) {
      const code = char.codePointAt(0);
      check(code < 0xd800 || code > 0xdfff);
      size += code < 128 ? 1 : code < 2048 ? 2 : code < 65536 ? 3 : 4;
    }
    return size;
  };
  check(value && typeof value === 'object' && !Array.isArray(value));
  const { type, cipher, key, keyEncoding, iv, ivEncoding, prependedIvLength, count, mapping, rows, cols } = value;
  if (type === 'aesDecrypt') {
    fields('cipher', 'key', 'keyEncoding', 'iv', 'ivEncoding', 'prependedIvLength', 'padding', 'aad', 'aadEncoding', 'outputFormat');
    check(['CBC', 'ECB', 'CTR', 'GCM'].includes(cipher) && [16, 24, 32].includes(bytes(key, keyEncoding)));
    check([undefined, 'raw', 'dataUri'].includes(value.outputFormat));
    check([undefined, 'none'].includes(value.padding) || (value.padding === 'pkcs7' && ['CBC', 'ECB'].includes(cipher)));
    const size = cipher === 'GCM' ? 12 : 16;
    if (iv === undefined) {
      check(ivEncoding === undefined && prependedIvLength === (cipher === 'ECB' ? undefined : size));
    } else {
      check(cipher !== 'ECB' && prependedIvLength === undefined && bytes(iv, ivEncoding) === size);
    }
    if (value.aad === undefined) check(value.aadEncoding === undefined);
    else check(cipher === 'GCM' && bytes(value.aad, value.aadEncoding) <= 2 * 1024 * 1024);
  } else if (type === 'xorBytes') {
    fields('key', 'keyEncoding', 'maxBytes');
    check(integer(bytes(key, keyEncoding), 1, 4096) && (value.maxBytes === undefined || integer(value.maxBytes)));
  } else {
    check(value.skipGif === undefined || typeof value.skipGif === 'boolean');
    if (type === 'reverseVerticalStrips') {
      fields('count', 'skipGif', 'remainderMode');
      check(integer(count, 2, 256) && [undefined, 'firstDest'].includes(value.remainderMode));
    } else if (type === 'reverseHorizontalStrips') {
      fields('count', 'skipGif', 'maxHeight');
      check(integer(count, 2, 256) && (value.maxHeight === undefined || integer(value.maxHeight)));
    } else if (type === 'tileGrid') {
      fields('cols', 'rows', 'mapping', 'skipGif');
      const n = rows * cols;
      check(integer(cols, 1, 64) && integer(rows, 1, 64) && integer(n, 2, 256));
      check(Array.isArray(mapping) && mapping.length === n && new Set(mapping).size === n);
      for (const index of mapping) check(integer(index, 0, n - 1));
    } else {
      fields('axis', 'strips', 'skipGif');
      check(type === 'stripMap' && ['horizontal', 'vertical'].includes(value.axis));
      check(Array.isArray(value.strips) && integer(value.strips.length, 1, 256));
      for (const strip of value.strips) {
        check(Array.isArray(strip) && strip.length === 3 && integer(strip[0], 0) && integer(strip[1], 0) && integer(strip[2]));
      }
    }
  }
  return value;
});

;globalThis.manifest.verified = undefined;
