# lmagic233.github.io

LittleMagic 的个人博客，由简书（https://www.jianshu.com/u/49e6a4e2bf69）全量迁移而来。

## 内容

- 文章：`_posts/`，共 445 篇，front matter 中的 `date`（发布）与 `last_modified_at`（最后修改）沿用简书时间。
- 分类（文集）：`categories/` 与 `_data/categories.yml`，共 21 个，名称与简书一致。
- 图片：`assets/img/<简书文章ID>/`，正文全部引用本地路径，不依赖简书图床。
- 旧链接兼容：`p/<简书文章ID>/index.html` 会跳转到新的可读 URL。

## 结构

| 路径 | 说明 |
| --- | --- |
| `_config.yml` | 站点配置（Jekyll + GitHub Pages 原生构建） |
| `_layouts/` | `default` / `home` / `post` / `category` / `page` |
| `assets/css/style.css` | 全站样式，含深色模式 |
| `assets/js/site.js` | 主题切换、目录、图片灯箱 |
| `search.json` | 站内搜索索引（标题/文集/摘要） |
| `p/<id>/` | 简书旧链接跳转页 |

## 本地预览

```bash
bundle install
bundle exec jekyll serve
```

不装 Ruby 也可以直接推到 GitHub，Pages 会自动构建。

## 部署方式

仓库里同时支持两条发布路径，二选一：

1. **GitHub Actions（推荐）**：`.github/workflows/pages.yml`。到 Settings → Pages → Build and deployment，
   Source 选 **GitHub Actions**，之后每次 push 都会自动构建并发布，日志在 Actions 页可查。
2. **分支构建**：Source 选 **Deploy from a branch** → `master` → `/` (root)。

> 注意：GitHub Pages 的构建依赖 GitHub Actions。如果账号的 Actions 被禁用，
> 两条路径都无法生成网站，需要先让 GitHub 恢复账号的 Actions 权限。

## 写新文章

在 `_posts/` 新建 `YYYY-MM-DD-<slug>.md`，front matter 至少包含：

```yaml
---
title: "标题"
date: 2026-12-01 10:00:00 +0800
category: "技术杂谈"
category_slug: tech-notes
permalink: /posts/2026/12/01/my-post/
---
```

## 评论（giscus）

在仓库 Settings → General → Features 中开启 **Discussions**，然后到 https://giscus.app 用本仓库生成配置，
把 `repo_id` 与 `category_id` 填进 `_config.yml` 的 `giscus` 段即可显示评论区。

## 许可

文章内容采用 CC BY-SA 4.0；站点模板代码沿用仓库原有的 MIT 许可。
