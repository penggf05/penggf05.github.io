# penggf05 站点源码

- 线上地址：<https://penggf05.github.io/penggf05.github-io/>
- 仓库地址：<https://github.com/penggf05/penggf05.github-io>
- 上游工作区：`Ganxy03/Hexo-Blogs` 的 `nodes/penggf05`

**本仓库 `main` 只放源码。** `gh-pages` 分支是 Actions 自动生成的编译产物，不要手改，下次构建会被覆盖。

## 目录结构

```
_config.yml          站点配置（标题、作者、url、主题）
source/_posts/       文章，Markdown
source/              页面、图片等静态资源
themes/keep/         当前启用的主题
scaffolds/           新建文章模板
.github/workflows/   构建发布流程
package.json         依赖清单
```

## 拉下来就能用

需要 Node.js 20+、Git。

```bash
git clone https://github.com/penggf05/penggf05.github-io.git
cd penggf05.github-io
npm ci                  # 按 package-lock.json 精确安装，别用 npm install
npx hexo server         # 预览 http://localhost:4000/penggf05.github-io/
```

## 怎么更新

1. **拉最新**

   ```bash
   git pull
   ```

2. **写文章**

   ```bash
   npx hexo new "文章标题"          # 生成 source/_posts/文章标题.md
   ```

   也可以直接把 `.md` 丢进 `source/_posts/`。文件头要有 front-matter：

   ```yaml
   ---
   title: 文章标题
   date: 2026-12-04 10:00:00
   tags:
     - 标签
   ---
   ```

3. **本地预览**：`npx hexo server`，改完刷新浏览器即可，不用重启。

   > Keep 主题的配置在 `themes/keep/_config.yml`，站点级覆盖写在 `_config.yml` 的 `theme_config:` 下。

4. **提交**

   ```bash
   git add -A
   git commit -m "新增文章：xxx"
   git push
   ```

5. **等上线**：仓库 Actions 页面的 `Build and publish` 跑完（约 1 分钟），
   它会 `npm ci` → `hexo generate` → 把 `public/` 强制推到 `gh-pages` → Pages 自动重新发布。

只改配置（标题、主题、菜单）也一样：改 `_config.yml` → `git push` → 自动上线。

## 不要提交这些

`node_modules/`、`public/`、`db.json` 已在 `.gitignore` 里。换机器用 `npm ci` 重建就行，提交它们会让仓库变成几百 MB。

## 和工作区的关系（重要）

本仓库的 `main` 由上游 `Ganxy03/Hexo-Blogs` 的 Actions 用 `git subtree split` **强制推送**同步过来。

- 同一处改动**只在一个地方做**：要么在本仓库改，要么在工作区改。
- 如果两边都改，下一次工作区同步会把本仓库的提交覆盖掉。

打算长期直接在本仓库维护的话，把同步方向反过来（以节点仓库为准）更合适，改一次工作流即可。

## 主题

当前 `theme: keep`（Keep v4）。主题自带的 `package.json` 只用于主题自身开发，站点构建只用根目录 `package.json`。
