# Jianlai Knowledge Base

一个基于 React + Vite 的《剑来》人物与世界观资料站。项目把人物档案、章节索引、地点、势力、大事件、时间线、名物、语录和关系图谱组织成可检索的前端应用，适合作为前端工程和结构化资料整理练习。

## Features

- 人物独立档案页
- 全站搜索
- 章节索引与人物出现线索
- 地点、势力、大事件和名物资料库
- 时间线与关系图谱
- 移动端和桌面端响应式布局

## Tech Stack

- React
- React Router
- Vite
- ESLint

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment

The project is a static Vite app. Deploy the generated `dist` directory to Vercel, Netlify, GitHub Pages, or any static hosting service.

Configured files:

- `vercel.json` handles SPA fallback on Vercel.
- `netlify.toml` handles SPA fallback on Netlify.

## Content Notice

This project is a non-commercial learning project and does not provide novel正文 or EPUB content. The repository intentionally ignores local source archives such as `*.epub`, generated bundles such as `dist`, and packaged artifacts such as `*.zip`.

Some names, places, and plot references belong to their original rights holders. The written descriptions in this repository are organized as short summaries, annotations, and study notes.
