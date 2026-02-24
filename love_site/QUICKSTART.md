# 🚀 快速开始指南

欢迎使用恋爱纪念册网站！这是一份 5 分钟快速上手指南。

## 📋 第一步：查看网站

### 方法 1：直接打开（最简单）
双击打开 `index.html` 文件，在浏览器中查看效果。

### 方法 2：使用本地服务器（推荐）
```bash
# 方法 A：使用 Python（如果已安装）
python -m http.server 8000

# 方法 B：使用 VS Code Live Server
# 右键点击 index.html → Open with Live Server

# 然后访问：http://localhost:8000
```

---

## ✏️ 第二步：个性化修改

### 1. 修改恋爱开始日期 ⭐ 必改

打开 `js/main.js`，找到第 2 行：

```javascript
const LOVE_START_DATE = new Date('2024-03-01');
```

改成你们的实际日期，例如：
```javascript
const LOVE_START_DATE = new Date('2023-05-20');
```

### 2. 修改标题和文字

打开 `index.html`，查找并修改：

```html
<!-- 第 12 行：网站标题 -->
<title>我们的恋爱纪念册</title>

<!-- 第 16 行：导航栏标题 -->
<div class="nav-brand">💕 我们的故事</div>

<!-- 第 29-31 行：首页标题 -->
<h1 class="hero-title">我们的恋爱纪念册</h1>
<p class="hero-subtitle">记录每一个温柔瞬间，珍藏每一份美好回忆</p>
```

### 3. 更换照片

#### 选项 A：使用在线图片（简单）
找到照片部分（约第 45 行起），修改图片链接：

```html
<img src="你的图片链接" alt="描述">
```

**免费图片网站**：
- Unsplash：https://unsplash.com
- Pexels：https://pexels.com
- ImgBB（图床）：https://imgbb.com

#### 选项 B：使用本地照片
1. 将照片放入 `images/photos/` 文件夹
2. 修改 HTML 中的路径：
```html
<img src="images/photos/photo1.jpg" alt="描述">
```

### 4. 修改纪念日内容

在 `index.html` 中找到纪念日部分（约第 120 行起）：

```html
<div class="timeline-date">2024.02.14</div>
<h3 class="timeline-title">第一次见面</h3>
<p class="timeline-desc">描述...</p>
```

改成你们的实际日期和故事。

### 5. 添加旅行记录

在旅游地图部分（约第 90 行起）添加或修改：

```html
<div class="travel-card">
    <div class="travel-icon">❤️</div>
    <h3 class="travel-city">城市名</h3>
    <div class="travel-date">日期</div>
    <p class="travel-desc">描述</p>
    <div class="travel-images">
        <img src="图片链接" alt="城市名">
    </div>
</div>
```

---

## 🌐 第三步：集成 Google 服务（可选）

### Google My Maps（旅游地图）

1. 访问 https://www.google.com/mymaps
2. 创建新地图，添加标记
3. 点击 "分享" → "嵌入地图"
4. 复制链接
5. 打开 `js/main.js`，找到 `initGoogleMap()` 函数（约第 260 行）
6. 取消注释并粘贴链接：

```javascript
function initGoogleMap() {
    const mapElement = document.getElementById('travelMap');
    const myMapUrl = '你的地图链接';
    mapElement.innerHTML = `<iframe src="${myMapUrl}" width="100%" height="100%" frameborder="0"></iframe>`;
}
```

7. 在 `js/main.js` 底部的初始化部分（约第 350 行）取消注释：
```javascript
initGoogleMap(); // 去掉前面的 //
```

### Google Calendar（日历）

1. 打开 Google Calendar
2. 点击要分享的日历 → 设置和共享
3. 向下滚动到 "集成日历"
4. 复制嵌入代码中的链接
5. 打开 `js/main.js`，找到 `initGoogleCalendar()` 函数（约第 275 行）
6. 取消注释并粘贴链接

7. 在初始化部分取消注释：
```javascript
initGoogleCalendar(); // 去掉前面的 //
```

---

## 🚀 第四步：部署上线

### 最简单：GitHub Pages（免费）

1. 在 GitHub 创建账号（如果还没有）
2. 创建新仓库（New repository）
3. 上传所有文件
4. Settings → Pages → Source 选择 main 分支
5. 等待 1-2 分钟，访问生成的链接

**详细步骤请查看：[DEPLOYMENT.md](DEPLOYMENT.md)**

### 其他选项：
- **Netlify**：拖放文件即可部署
- **Vercel**：连接 GitHub 自动部署
- **Cloudflare Pages**：全球 CDN 加速

---

## ✅ 完成检查清单

在分享给另一半之前，请确认：

- [ ] 已修改恋爱开始日期
- [ ] 已更换为你们的照片（或至少修改了描述）
- [ ] 已修改纪念日内容
- [ ] 已更新旅行记录
- [ ] 已修改首页标题和副标题
- [ ] 天数计数器显示正确
- [ ] 留言功能可以正常使用
- [ ] 在手机上预览效果正常
- [ ] 在不同浏览器测试正常

---

## 💡 小技巧

### 1. 压缩照片
使用 [TinyPNG](https://tinypng.com) 压缩照片，加快加载速度。

### 2. 定期更新
每次有新的照片或纪念日时，及时更新网站。

### 3. 备份文件
在修改前先备份原文件，以防出错。

### 4. 测试测试再测试
在正式分享前，多测试几次，确保没有错误。

### 5. 使用配置文件（可选）
打开 `js/config.js`，可以集中管理所有配置信息。

---

## ❓ 遇到问题？

### 问题 1：天数计数器不动
**解决**：检查 `js/main.js` 中的日期格式是否正确（YYYY-MM-DD）

### 问题 2：照片不显示
**解决**：
- 检查图片路径是否正确
- 检查图片链接是否有效
- 使用浏览器控制台（F12）查看错误信息

### 问题 3：样式不生效
**解决**：
- 清除浏览器缓存（Ctrl + F5）
- 检查 CSS 文件路径是否正确

### 问题 4：留言提交后没反应
**解决**：这是正常的，留言只保存在本地。如需持久化，请参考 README.md 集成 Google Forms。

---

## 📚 更多帮助

- **README.md**：完整功能说明
- **DEPLOYMENT.md**：详细部署指南
- **js/config.js**：集中配置文件

---

## 🎉 祝贺！

你已经学会了如何使用和个性化这个恋爱纪念册！

现在就开始记录你们的美好时光吧！💕

---

**Made with 💕 by GitHub Copilot**
