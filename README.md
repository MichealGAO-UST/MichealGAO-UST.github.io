# Weiheng Gao — 个人网站

一个纯静态的个人学术网站（HTML + CSS + 原生 JS），无构建步骤、无第三方依赖（字体来自 Google Fonts，离线时自动回退到系统字体）。

## 本地预览

后台已启动一个预览服务器：<http://127.0.0.1:8000>

如需手动重新启动：

```powershell
cd personal-site
python -m http.server 8000
```

## 目录结构

```
personal-site/
├─ index.html            首页：About / Education / Research / Publications / News / Contact
├─ blog.html             博客列表页
├─ assets/
│  ├─ css/style.css      全部样式（顶部 :root 可调色、字体、页面宽度）
│  ├─ js/main.js         小增强：页脚年份、导航高亮
│  ├─ img/               图片素材（预留）
│  └─ resume.pdf         简历（当前为中文版）
└─ README.md
```

## 常用修改

| 想改什么 | 在哪里改 |
| --- | --- |
| 首页文字、教育经历、科研、论文、动态、联系方式 | `index.html` |
| 整体配色 / 字体 / 内容宽度 | `assets/css/style.css` 顶部的 `:root` 变量 |
| 更换简历 | 替换 `assets/resume.pdf` |
| 博客列表 | `blog.html` |

## 如何添加一篇博客

1. 新建 `posts/your-slug.html`（可直接复制 `blog.html` 的头部和页脚，正文使用 `article` / `article-head` / `article-body` 这几个样式类，样式已写好）。
2. 在 `blog.html` 中，把空状态替换为下面这样的列表（`blog.html` 里也留有注释示例）：

```html
<ul class="posts">
  <li class="post-row">
    <h2><a href="posts/your-slug.html">Post title</a></h2>
    <p>Dec 2026 · A one-line summary of the post.</p>
  </li>
</ul>
```

## 之后上线

- **GitHub Pages**：新建仓库，把 `personal-site/` 里的内容放到仓库根目录（或 `docs/`），在 Settings → Pages 选择对应分支即可。若绑定了自定义域名，再加一个 `CNAME` 文件。
- **Vercel / Cloudflare Pages**：直接导入仓库，不需要构建命令，输出目录填 `/`（或 `personal-site`）。

## 注意事项

- 当前 `assets/resume.pdf` 包含手机号（+86 和 +852）。如果网站对外公开，建议换一份去掉手机号的简历，或告诉我帮你生成一份英文脱敏版。
- 首页中论文链接指向 arXiv；如果论文之后挂到会议/期刊，记得更新 `pub-venue` 那行文字。
