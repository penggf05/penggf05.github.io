---
title: Hello World
date: 2026-12-04 10:00:00
lang: en
---

Welcome. This site is built with [Hexo](https://hexo.io/), and every push to the source repository triggers a rebuild and republish on GitHub Pages.

It is bilingual: **English by default**, with a Chinese edition under `/zh/`. The **EN / 中文** switch is at the bottom-right corner of each page.

## Publishing

```bash
hexo new "My New Post"
git add -A && git commit -m "post: my new post" && git push
```

GitHub Actions takes care of the build and the `gh-pages` update.

## Chinese edition

Add a second file with the same `permalink` and `lang: zh-CN`:

```yaml
---
title: 你好，世界
date: 2026-12-04 10:00:00
permalink: 2026/12/04/hello-world/
lang: zh-CN
---
```

Pages are paired by URL, so sharing the permalink is what makes the switch work. A post with no `lang` field appears in both editions.
