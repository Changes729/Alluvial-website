# Alluvial-website

Alluvial 笔记项目的站点前端：Markdown 笔记的展示站点（只读渲染，使用 [`marked`](https://marked.js.org/) 将 Markdown 解析为 HTML，配合 `github-markdown-css` 做 GitHub 风格排版）。

## 功能

- **首页（AlluvialHomepage）**：左侧 DivPic 头图 + Intro 简介 + Articles 文章列表，右侧纵向 Gallery 长栏（当前为 UI 框架，内容待填充）。
- **目录树浏览**：左侧文件树（react-complex-tree）逐层加载目录与 Markdown 文件，点击即在右侧渲染。
- **潮汐日记（Tidal）**：按 `/日志/<年份>/<日期>/README.md` 组织的日记视图，打开时自动为今天创建条目。

## 运行形态

Web 站点：请求 `/markdowns/...`，文件返回 `text/markdown`，目录返回 `text/directory`（文件名列表）。

路由一览（`src/app.tsx`）：

- `/` → AlluvialHomepage，站点首页

## 技术栈

- React 19 + TypeScript
- marked（Markdown → HTML 渲染）+ github-markdown-css（排版样式）
- react-router 7（路由）、react-complex-tree（目录树）
- esbuild 构建，SCSS / CSS Modules 样式

## 开发

```sh
pnpm install
pnpm build
```

`pnpm build` 实际执行 `node script/esbuild.mjs`：清理并输出到 `dist/`（入口 `src/app.tsx`，静态文件来自 `public/`，`public/html/index.html` 会同时复制为 `dist/index.html` 作为 SPA 根入口），随后启动 esbuild serve + watch 开发服务器，监听端口打印在终端（反代会把未知路径回落到 `index.html`）。

Web 模式需要后端提供 `/markdowns` 的读接口（目录列表 / Markdown 文件）。

## 相关仓库

- [`alluvial-editor`](../alluvial-editor)：姊妹项目的编辑器内核（Milkdown/ProseMirror）与桌面壳（Go + webview）
