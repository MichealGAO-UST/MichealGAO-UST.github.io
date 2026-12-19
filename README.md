# Weiheng Gao — 个人网站

一个纯静态的个人学术网站（HTML + CSS + 原生 JS），无构建步骤、无第三方依赖（字体来自 Google Fonts，离线时自动回退到系统字体）。

**已上线：** <https://michealgao-ust.github.io/>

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

## 上线与更新

网站已部署在 **GitHub Pages**：

- 公开地址：<https://michealgao-ust.github.io/>
- 仓库：<https://github.com/MichealGAO-UST/MichealGAO-UST.github.io>
- 发布方式：`main` 分支根目录，GitHub Pages 自动构建（每次 push 后约 1 分钟生效）

日常更新流程：

```powershell
cd personal-site
git add -A
git commit -m "Update content"
git push
```

### 绑定自定义域名（可选）

仓库 Settings → Pages → Custom domain 填入域名，并在域名服务商处添加 CNAME 记录指向 `michealgao-ust.github.io`，随后可勾选 Enforce HTTPS。

## 注意事项

- `assets/resume.pdf` 目前按你的选择原样公开，包含 +86 和 +852 两个手机号；如果之后想换成脱敏/英文版，替换该文件并重新 push 即可。
- 首页中论文链接指向 arXiv；如果论文之后挂到会议/期刊，记得更新 `pub-venue` 那行文字。
