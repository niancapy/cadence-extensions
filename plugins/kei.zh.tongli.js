globalThis.manifest = {"schemaVersion":2,"mediaType":"comic","lang":"zh","nsfw":false,"contentWarning":"mixed","version":"1.7.0","iconUrl":"https://cdn.jsdelivr.net/gh/keiyoushi/extensions-source@main/src/zh/tongli/res/mipmap-xxxhdpi/ic_launcher.png","id":"kei.zh.tongli","name":"東立","baseUrl":"https://ebook.tongli.com.tw","preferences":[{"key":"firebaseKey","label":"官方授权 Firebase API 密钥","type":"secret"},{"key":"email","label":"邮箱（留空匿名阅读）","type":"text"},{"key":"password","label":"密码","type":"secret"}],"capabilities":["popular","latest","search","detail","pages"]};
(function install() {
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
  "iconUrl": "https://cdn.jsdelivr.net/gh/keiyoushi/extensions-source@main/src/zh/tongli/res/mipmap-xxxhdpi/ic_launcher.png",
  "id": "kei.zh.tongli",
  "name": "東立",
  "baseUrl": "https://ebook.tongli.com.tw",
  "preferences": [
    {
      "key": "firebaseKey",
      "label": "官方授权 Firebase API 密钥",
      "type": "secret"
    },
    {
      "key": "email",
      "label": "邮箱（留空匿名阅读）",
      "type": "text"
    },
    {
      "key": "password",
      "label": "密码",
      "type": "secret"
    }
  ],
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
      const create = function tongli({ config, json }) {
  const api = 'https://api.tongli.tw';
  const row = book => ({
    url: '/book/' + book.BookGroupID + '/' + book.IsSerial, title: book.BookTitle || book.Title, cover: book.BookCoverURL || book.CoverURL,
  });
  let pending;
  async function token() {
    const value = await cadence.storage.get('anonymous');
    const saved = value && JSON.parse(value);
    if (saved?.expires > Date.now()) return saved.id;
    const endpoint = saved ? 'https://securetoken.googleapis.com/v1/token'
      : 'https://www.googleapis.com/identitytoolkit/v3/relyingparty/signupNewUser';
    const body = saved ? { grant_type: 'refresh_token', refresh_token: saved.refresh } : { returnSecureToken: true };
    const data = await json(endpoint + '?key=' + encodeURIComponent(config.key), JSON.stringify(body), { 'Content-Type': 'application/json' });
    const id = data.idToken || data.id_token, refresh = data.refreshToken || data.refresh_token;
    if (!id || !refresh) throw Error('Anonymous session failed');
    await cadence.storage.set('anonymous', JSON.stringify({ id, refresh, expires: Date.now() + 3600000 }));
    return id;
  }
  async function authorized(path) {
    pending ??= token().finally(() => { pending = undefined; });
    const response = await cadence.http.get(api + path, { headers: { Authorization: 'Bearer ' + await pending } });
    if (response.status !== 200) throw Error('HTTP ' + response.status);
    return JSON.parse(response.body);
  }
  return {
    async list(mode, page, keyword) {
      if (mode === 'popular') return { rows: (await json(api + '/SellRanking/1')).RankingSet[0].Week.map(row), hasNextPage: false };
      if (mode === 'latest') {
        const data = await json(api + '/SellShelf/6e7e5b75-1acd-4b7c-0097-08d6179fc10a/' + page + '?pageSize=20');
        return { rows: data.Books.map(row), hasNextPage: data.Page < data.TotalPage };
      }
      const boundary = 'cadence-' + Date.now();
      const body = '--' + boundary + '\r\nContent-Disposition: form-data; name="SearchStr"\r\n\r\n' + keyword + '\r\n--' + boundary + '--\r\n';
      const result = await json(api + '/Search', body, { 'Content-Type': 'multipart/form-data; boundary=' + boundary });
      return { rows: result.map(row), hasNextPage: false };
    },
    async detail(path) {
      const [, , id, serial] = path.split('/').map(encodeURIComponent);
      const data = await json(api + '/Book?bookGroupID=' + id + '&isSerial=' + serial);
      const volumes = await authorized('/Book/BookVol/' + id + '?bookID=null&isSerial=' + serial);
      return {
        ...row(data), desc: data.Introduction, author: data.Authors.map(a => a.Name).join(', '),
        chapters: volumes.filter(v => !v.IsUpcoming).map(v => ({
          url: '/volume/' + v.BookID, title: (v.IsFree || v.IsPurchased ? '' : '🔒 ') + v.Vol,
        })).reverse(),
      };
    },
    async pages(path) {
      const result = await authorized('/Comic/sas/' + encodeURIComponent(path.split('/')[2]));
      return result.Pages.map(page => page.ImageURL);
    },
  };
};
      const options = { ...host, readerPages };
      return (function customize(host, create) {
  const api = 'https://api.tongli.tw';
  let session;
  async function authorize() {
    const key = await cadence.prefs.get('firebaseKey');
    const email = await cadence.prefs.get('email');
    const password = email && await cadence.prefs.get('password');
    if (!key || (email && !password)) throw host.failure('loginRequired', '请填写官方授权配置');
    if (session?.key === key && session.email === email && session.password === password && session.until > Date.now()) {
      return session.token;
    }
    const operation = email ? 'verifyPassword' : 'signupNewUser';
    const url = 'https://www.googleapis.com/identitytoolkit/v3/relyingparty/' + operation + '?key=' + encodeURIComponent(key);
    const body = email ? { email, password, returnSecureToken: true } : { returnSecureToken: true };
    const response = await cadence.http.post(url, JSON.stringify(body), { headers: { 'Content-Type': 'application/json' } });
    if (response.status === 400) throw host.failure('loginRequired', '登录或授权失败');
    if (response.status !== 200) throw host.failure('networkError', '登录服务异常');
    const { idToken, expiresIn } = JSON.parse(response.body);
    if (!idToken) throw host.failure('loginRequired', '会话无效');
    session = { key, email, password, token: idToken, until: Date.now() + (Number(expiresIn) - 60) * 1000 };
    return idToken;
  }
  async function authorized(path) {
    const token = await authorize();
    const response = await cadence.http.get(api + path, {
      headers: { Authorization: 'Bearer ' + token, 'X-Requested-With': 'XMLHttpRequest' },
    });
    if (response.status === 401) {
      session = undefined;
      throw host.failure('loginRequired', '请重新登录');
    }
    if (response.status === 404 && path.startsWith('/Comic/sas/')) throw host.failure('lockedChapter', '未购买章节');
    if (response.status === 400) throw host.failure('networkError', JSON.parse(response.body).Error || '区域限制');
    if (response.status !== 200) throw host.failure('networkError', 'HTTP ' + response.status);
    return JSON.parse(response.body);
  }
  return {
    list: create(host).list,
    async detail(path) {
      const [, , id, serial] = path.split('/').map(encodeURIComponent);
      const book = await host.json(api + '/Book?bookGroupID=' + id + '&isSerial=' + serial);
      const volumes = await authorized('/Book/BookVol/' + id + '?bookID=null&isSerial=' + serial);
      const chapters = volumes.filter(v => !v.IsUpcoming).map(v => ({
        url: '/volume/' + v.BookID, title: (v.IsFree ? '' : '🔒 ') + v.Vol,
      })).reverse();
      return { title: book.BookTitle || book.Title, cover: book.BookCoverURL || book.CoverURL,
        author: book.Authors.map(a => a.Name).join(', '), desc: book.Introduction, chapters };
    },
    async pages(path, comic) {
      const [, , id, serial] = comic.split('/').map(encodeURIComponent);
      const volumes = await authorized('/Book/BookVol/' + id + '?bookID=null&isSerial=' + serial);
      const volume = volumes.find(v => '/volume/' + v.BookID === path);
      if (!volume?.IsFree || volume.IsUpcoming) throw host.failure('lockedChapter', '受限章节');
      const result = await authorized('/Comic/sas/' + encodeURIComponent(volume.BookID));
      return result.Pages.map(page => page.ImageURL);
    },
  };
})(options, create);
    },
new RegExp("[\\x00-\\x1f\\x7f-\\x9f\\u2028\\u2029]|<[^>]*>|(?:^|[^a-zA-Z0-9_])(?:(?:[sS][iI][gG]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS]|[xX]-[aA][mM][zZ]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[sS][eE][cC][uU][rR][iI][tT][yY]-[tT][oO][kK][eE][nN]|[eE][xX][pP][iI][rR][eE][sS])|[xX]-[gG][oO][oO][gG]-(?:[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]|[eE][xX][pP][iI][rR][eE][sS])|[aA][cC][cC][eE][sS][sS][_-][tT][oO][kK][eE][nN]|[aA][pP][iI][_-][kK][eE][yY])\\s*=|(?:[aA][uU][tT][hH][oO][rR][iI][zZ][aA][tT][iI][oO][nN]|[cC][oO][oO][kK][iI][eE]|[rR][eE][fF][eE][rR][eE][rR]|[uU][sS][eE][rR]-[aA][gG][eE][nN][tT]|[hH][eE][aA][dD][eE][rR][sS]|[xX]-[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][uU][tT][hH]-[tT][oO][kK][eE][nN]|[xX]-[tT][oO][kK][eE][nN]|[aA][pP][iI]-[kK][eE][yY]|[xX]-[aA][cC][cC][eE][sS][sS]-[tT][oO][kK][eE][nN])\\s*[:：])|://|(?:^|[^a-zA-Z0-9_+-])(?:(?:[dD][aA][tT][aA]|[jJ][aA][vV][aA][sS][cC][rR][iI][pP][tT]|[fF][iI][lL][eE]|[bB][lL][oO][bB]|[hH][tT][tT][pP][sS]?|[wW][sS][sS]?):|(?:[wW][wW][wW]\\.|//)\\S)|//|\\\\|[wW][wW][wW]\\.|<[sS][cC][rR][iI][pP][tT]|[?&](?:[sS][iI][gG]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE])=|\\.(?:[jJ][pP][eE]?[gG]|[pP][nN][gG]|[gG][iI][fF]|[wW][eE][bB][pP]|[aA][vV][iI][fF]|[bB][mM][pP]|[sS][vV][gG]|[mM][pP]4|[mM]3[uU]8|[wW][eE][bB][mM]|[hH][tT][mM][lL]?)\\b", "u"), {}, undefined);

})();

;globalThis.manifest.verified = {"at":"2026-12-28T02:34:49.807Z","stage":"catalog","region":"CN"};
