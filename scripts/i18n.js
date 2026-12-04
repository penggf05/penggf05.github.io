'use strict';

/**
 * 双语站点支持
 *
 * 构建方式（见 package.json）：
 *   英文（默认，站点根 /）   hexo generate
 *   中文（子路径 /zh/）      hexo generate --config _config.yml,_config.zh.yml
 *
 * 本脚本负责两件事：
 *   1. 按文章 front-matter 的 `lang` 过滤：一次构建只出当前语言的文章。
 *      没写 lang 的文章视为通用内容，两种语言都展示。
 *   2. 给每个 HTML 页面注入右下角的语言切换胶囊 + hreflang 互链。
 */

var PILL_CLASS = 'hexo-lang-switch';

function isZh(lang) {
  return /^zh/i.test(String(lang || ''));
}

// ---------- 1. 文章按语言过滤 ----------
hexo.extend.filter.register(
  'before_generate',
  function () {
    var zhBuild = isZh(hexo.config.language);
    var kept = hexo.locals.get('posts').filter(function (post) {
      if (!post.lang) return true; // 未标注语言 -> 双语共用
      return zhBuild ? isZh(post.lang) : !isZh(post.lang);
    });
    hexo.locals.set('posts', function () {
      return kept;
    });
  },
  5
);

// ---------- 2. 注入切换入口 ----------
hexo.extend.filter.register('after_render:html', function (str, data) {
  var path = (data && data.path) || '';
  if (!/\.html$/i.test(path)) return str;

  var zhBuild = isZh(hexo.config.language);
  var siteUrl = String(hexo.config.url || '').replace(/\/+$/, '');
  var enUrl = zhBuild ? siteUrl.replace(/\/zh$/i, '') : siteUrl;
  var zhUrl = enUrl + '/zh';

  // 相对路径：index.html -> ''，archives/index.html -> 'archives/'
  var rel = path.replace(/index\.html$/i, '');
  if (/\.html$/i.test(rel)) rel = ''; // 404.html 之类的独立页，回对应语言首页
  var suffix = rel ? (rel.slice(-1) === '/' ? rel : rel + '/') : '';

  // 站内切换一律用相对路径：换域名（github.io → 自定义域名）时不会指错地方
  var enTarget = '/' + suffix;
  var zhTarget = '/zh/' + suffix;
  var enAbs = enUrl + '/' + suffix;
  var zhAbs = zhUrl + '/' + suffix;
  var cur = zhBuild ? zhAbs : enAbs;

  var pill =
    '<div class="' +
    PILL_CLASS +
    '" role="group" aria-label="Language">' +
    '<a href="' +
    enTarget +
    '" hreflang="en" lang="en"' +
    (zhBuild ? '' : ' class="is-active" aria-current="true"') +
    '>EN</a>' +
    '<a href="' +
    zhTarget +
    '" hreflang="zh-CN" lang="zh-CN"' +
    (zhBuild ? ' class="is-active" aria-current="true"' : '') +
    '>中文</a>' +
    '</div>' +
    '<style>' +
    '.' +
    PILL_CLASS +
    '{position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;align-items:center;gap:2px;' +
    'padding:3px;border-radius:999px;background:rgba(20,20,24,.78);border:1px solid rgba(255,255,255,.16);' +
    'box-shadow:0 6px 20px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);' +
    'font:500 12px/1 -apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}' +
    '.' +
    PILL_CLASS +
    ' a{padding:6px 11px;border-radius:999px;color:rgba(255,255,255,.72);text-decoration:none;' +
    'transition:background .18s,color .18s}' +
    '.' +
    PILL_CLASS +
    ' a:hover{color:#fff;background:rgba(255,255,255,.14)}' +
    '.' +
    PILL_CLASS +
    ' a.is-active{background:#fff;color:#111}' +
    '@media(max-width:480px){.' +
    PILL_CLASS +
    '{right:10px;bottom:10px}}' +
    '</style>';

  var out = str.replace(/<html([^>]*?)\slang="[^"]*"/i, '<html$1 lang="' + (zhBuild ? 'zh-CN' : 'en') + '"');

  var head =
    '<link rel="alternate" hreflang="en" href="' + enAbs + '">' +
    '<link rel="alternate" hreflang="zh-CN" href="' + zhAbs + '">' +
    '<link rel="alternate" hreflang="x-default" href="' + enAbs + '">' +
    '<link rel="canonical" href="' + cur + '">';
  out = /<\/head>/i.test(out) ? out.replace(/<\/head>/i, head + '</head>') : out;

  return /<\/body>/i.test(out) ? out.replace(/<\/body>/i, pill + '</body>') : out + pill;
});
