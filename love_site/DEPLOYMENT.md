# 📦 部署指南

本文档详细说明如何将恋爱纪念册网站部署到各种平台，以及如何集成到 Google Sites。

## 🚀 部署选项

### 选项 1：GitHub Pages（推荐，免费）

**优点**：
- 完全免费
- 支持自定义域名
- 自动 HTTPS
- 操作简单

**步骤**：

1. **创建 GitHub 账号**
   - 访问 https://github.com
   - 注册账号

2. **创建新仓库**
   - 点击右上角 "+" → "New repository"
   - 仓库名输入：`love-site` 或 `your-username.github.io`
   - 选择 "Public"
   - 点击 "Create repository"

3. **上传文件**
   
   方法 A - 使用 GitHub 网页界面：
   - 点击 "uploading an existing file"
   - 拖拽所有文件到页面
   - 点击 "Commit changes"
   
   方法 B - 使用 Git 命令行：
   ```bash
   cd d:\desktop1\hanjia_project\love_site
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/love-site.git
   git push -u origin main
   ```

4. **启用 GitHub Pages**
   - 进入仓库页面
   - 点击 "Settings" → "Pages"
   - Source 选择 "main" 分支
   - 点击 "Save"
   - 等待 1-2 分钟

5. **访问网站**
   - 网址：`https://你的用户名.github.io/love-site/`
   - 或 `https://你的用户名.github.io/` (如果仓库名是 your-username.github.io)

---

### 选项 2：Netlify（免费，快速）

**优点**：
- 一键部署
- 自动构建
- 免费 CDN
- 支持表单提交

**步骤**：

1. 访问 https://netlify.com
2. 注册账号
3. 点击 "Add new site" → "Deploy manually"
4. 拖拽整个 `love_site` 文件夹到页面
5. 等待部署完成
6. 获得网址：`https-random-name.netlify.app`
7. 可以在 Site settings 中修改域名

---

### 选项 3：Vercel（免费，高性能）

**优点**：
- 速度极快
- 全球 CDN
- 自动 HTTPS
- 简单易用

**步骤**：

1. 访问 https://vercel.com
2. 注册账号（可用 GitHub 登录）
3. 点击 "New Project"
4. 如果已上传到 GitHub，直接导入仓库
5. 或者点击 "Upload"，上传文件夹
6. 点击 "Deploy"
7. 获得网址：`https://your-project.vercel.app`

---

### 选项 4：Cloudflare Pages（免费，全球加速）

**优点**：
- 全球 CDN
- 无限带宽
- 极速访问
- 免费 SSL

**步骤**：

1. 访问 https://pages.cloudflare.com
2. 注册账号
3. 连接 GitHub 账号
4. 选择仓库
5. 配置构建设置（留空即可）
6. 点击 "Save and Deploy"
7. 获得网址：`https://your-project.pages.dev`

---

## 🌐 集成到 Google Sites

### 方法 1：通过 iframe 嵌入整个网站

1. **先部署网站**（使用上述任一方法）

2. **在 Google Sites 中嵌入**：
   - 打开 [Google Sites](https://sites.google.com)
   - 创建新网站或打开现有网站
   - 点击右侧 "插入" → "嵌入"
   - 输入你的网站网址
   - 调整大小和位置

3. **设置全屏显示**：
   - 选中嵌入的内容
   - 点击工具栏的"全屏"选项

### 方法 2：分模块嵌入

如果想在 Google Sites 中更灵活地安排布局：

1. **创建单独的页面文件**：
   
   例如创建 `photos.html`（只包含照片墙部分）：
   ```html
   <!DOCTYPE html>
   <html>
   <head>
       <link rel="stylesheet" href="css/style.css">
   </head>
   <body>
       <section class="section photos-section">
           <!-- 照片墙内容 -->
       </section>
       <script src="js/main.js"></script>
   </body>
   </html>
   ```

2. **分别部署各个模块**

3. **在 Google Sites 中分别嵌入**

### 方法 3：手动复制样式（不推荐）

1. 在 Google Sites 中手动创建类似布局
2. 参考本项目的设计规范
3. 使用 Google Sites 的内置组件
4. 应用类似的配色和样式

**限制**：
- Google Sites 自定义样式能力有限
- 无法完全还原设计效果
- 需要大量手动调整

---

## 🔐 添加密码保护

### 选项 1：简单 JavaScript 密码（不安全，仅演示用）

在 `index.html` 的 `</head>` 前添加：

```html
<script>
(function() {
    const password = localStorage.getItem('sitePassword');
    if (password !== 'your_password_here') {
        const input = prompt('请输入密码访问：');
        if (input === 'your_password_here') {
            localStorage.setItem('sitePassword', input);
        } else {
            alert('密码错误！');
            window.location.href = 'https://google.com';
        }
    }
})();
</script>
```

### 选项 2：使用 Netlify 的密码保护（推荐）

1. 部署到 Netlify
2. 进入 Site settings
3. 找到 "Access control"
4. 设置密码保护
5. 访客需要输入密码才能查看

### 选项 3：使用 Cloudflare Access

1. 部署到 Cloudflare Pages
2. 使用 Cloudflare Access 添加认证
3. 支持邮箱验证、PIN 码等多种方式

---

## 🌍 自定义域名

### 购买域名

推荐平台：
- Namecheap
- GoDaddy
- Cloudflare Registrar（最便宜）

### 配置 DNS

以 GitHub Pages 为例：

1. **在 DNS 提供商添加记录**：
   ```
   类型: CNAME
   名称: www
   值: your-username.github.io
   ```

2. **在 GitHub 仓库设置**：
   - Settings → Pages
   - Custom domain 输入你的域名
   - 点击 Save
   - 等待 DNS 验证

3. **启用 HTTPS**：
   - 勾选 "Enforce HTTPS"

---

## 📊 添加访问统计（可选）

### Google Analytics

1. 访问 https://analytics.google.com
2. 创建账号和资源
3. 获取跟踪 ID（如 G-XXXXXXXXXX）
4. 在 `index.html` 的 `</head>` 前添加：

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 💾 自动部署（进阶）

### 使用 GitHub Actions

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

每次 push 代码后会自动部署。

---

## 🐛 常见问题

### 1. 网站显示 404

**原因**：路径配置错误

**解决**：
- 检查 GitHub Pages 设置中的路径
- 确保文件名正确（大小写敏感）

### 2. 图片无法显示

**原因**：图片路径错误或跨域限制

**解决**：
- 使用相对路径：`images/photo.jpg`
- 或使用图床（如 ImgBB、Imgur）

### 3. CSS/JS 不生效

**原因**：文件路径错误

**解决**：
- 检查 `<link>` 和 `<script>` 标签的路径
- 确保文件夹结构正确

### 4. Google Maps 不显示

**原因**：没有配置嵌入链接

**解决**：
- 参考 README.md 中的 Google Maps 集成步骤
- 或使用其他地图服务

---

## 📱 测试清单

部署后，请测试：

- [ ] 所有页面能正常访问
- [ ] 图片能正常显示
- [ ] 导航链接工作正常
- [ ] 表单提交功能正常
- [ ] 移动端显示正常
- [ ] 桌面端显示正常
- [ ] 各浏览器兼容（Chrome、Firefox、Safari）

---

## 🎉 完成！

恭喜！你的恋爱纪念册已经成功部署上线了！

分享链接给你的另一半吧！💕

---

**需要帮助？**

- 查看主 README.md
- 检查浏览器控制台错误信息
- 确认所有文件路径正确
