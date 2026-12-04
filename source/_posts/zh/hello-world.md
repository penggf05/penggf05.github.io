---
title: 你好，世界
date: 2026-12-04 10:00:00
lang: zh-CN
---

欢迎。这个站点用 [Hexo](https://hexo.io/) 构建，源码仓库每次推送都会触发自动重建，并发布到 GitHub Pages。

站点是双语的：**英文为默认语言**，中文版在 `/zh/` 下。每页右下角都有 **EN / 中文** 切换按钮。

## 发布流程

```bash
hexo new "文章标题"
git add -A && git commit -m "post: 文章标题" && git push
```

构建和 `gh-pages` 更新都由 GitHub Actions 完成。

## 中文版

再建一个文件，permalink 与英文版一致，并标注 `lang: zh-CN`：

```yaml
---
title: Hello World
date: 2026-12-04 10:00:00
lang: en
---
```

语言切换按 URL 配对，所以共用 permalink 是关键。没写 `lang` 的文章会在两种语言下都出现。
