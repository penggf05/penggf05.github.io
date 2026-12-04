'use strict';

/**
 * 修复：文章正文不渲染，页面里只有标题和日期
 *
 * 现象：hexo generate 之后 <div id="articleContent"> 是空的，线上文章页也没有正文。
 * 原因：Hexo 8 内置的 before_generate/render_post 过滤器只在 `post.content == null`
 *       时才渲染 Markdown；源文件处理阶段 content 已被置成空字符串，
 *       `'' == null` 为 false，于是整批文章被跳过，页面输出空白。
 *
 * 处理：生成前兜底渲染一次——content 为空或仍是 Markdown 原文时，
 *       用文章源码走一遍正常的 post.render 流程。只影响构建，不改动源文件。
 */

hexo.extend.filter.register('before_generate', function () {
  const ctx = this;
  const jobs = [];

  ['Post', 'Page'].forEach(function (name) {
    ctx.model(name).forEach(function (doc) {
      const html = doc.content || '';
      const raw = doc._content || '';
      if (html.length > 0 && html !== raw) return; // 已经是 HTML，跳过

      const data = Object.assign({}, doc);
      data.content = raw;
      data._content = undefined;

      jobs.push(
        ctx.post.render(doc.full_source, data).then(function (result) {
          doc.content = result.content;
          if (result.excerpt) doc.excerpt = result.excerpt;
          if (result.more) doc.more = result.more;
          return doc.save();
        })
      );
    });
  });

  return Promise.all(jobs);
}, 1);