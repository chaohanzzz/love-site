# 💕 情侣恋爱纪念册网站

一个简约、优雅、温馨的恋爱记录网站，包含照片墙、旅游地图、纪念日时间轴、留言墙和日历功能。

## ✨ 功能特性

### 📸 照片墙（Photo Wall）
- 网格布局展示照片
- 圆角卡片设计，带柔和阴影
- 鼠标悬停放大效果
- 显示日期和描述信息
- 渐进式淡入动画

### 🗺️ 旅游地图（Travel Map）
- 展示去过的城市
- 旅行卡片展示详细信息
- 支持嵌入 Google My Maps
- 响应式布局

### 🎂 纪念日（Anniversary）
- 自动计算在一起天数
- 动态数字增长动画
- 时间轴展示重要日子
- 粉色圆点连接线设计

### 💬 留言墙（Message Wall）
- 实时发送留言功能
- 多彩渐变卡片样式
- 自动保存到列表
- 支持集成 Google Forms

### 📅 日历（Calendar）
- 支持嵌入 Google Calendar
- 彩色图例说明
- 标注重要纪念日

## 🎨 设计规范

- **主色调**：柔和粉色 (#f8c8dc)
- **背景渐变**：浅粉色 → 浅桃色
- **圆角**：16px
- **阴影**：`0 8px 24px rgba(0,0,0,0.05)`
- **间距系统**：24px 网格
- **字体**：Noto Sans SC（现代无衬线）
- **完全响应式**：支持移动端和平板

## 📁 项目结构

```
love_site/
├── index.html          # 主页文件
├── css/
│   └── style.css       # 全局样式
├── js/
│   └── main.js         # JavaScript 功能
└── README.md           # 项目说明
```

## 🚀 快速开始

### 方法一：直接打开（最简单）

1. 双击打开 `index.html` 文件即可在浏览器中查看

### 方法二：本地服务器（推荐）

使用 Python 启动本地服务器：

```bash
# Python 3
python -m http.server 8000

# 然后访问 http://localhost:8000
```

或使用 VS Code 的 Live Server 插件：
- 右键点击 `index.html`
- 选择 "Open with Live Server"

### 方法三：部署到服务器

可以部署到以下免费平台：
- **GitHub Pages**（推荐）
- **Netlify**
- **Vercel**
- **Cloudflare Pages**

## ⚙️ 个性化配置

### 1. 修改恋爱开始日期

编辑 `js/main.js` 文件：

```javascript
// 第2行
const LOVE_START_DATE = new Date('2024-03-01'); // 改成你们的日期
```

### 2. 更换照片

#### 方法 A：使用在线图片
编辑 `index.html` 中的图片 URL：

```html
<img src="你的图片链接" alt="描述">
```

#### 方法 B：使用本地图片
1. 创建 `images` 文件夹
2. 将照片放入文件夹
3. 修改 HTML 中的图片路径：

```html
<img src="images/photo1.jpg" alt="描述">
```

### 3. 修改纪念日内容

编辑 `index.html` 中的时间轴部分，找到 `.timeline-item` 修改日期、标题和描述。

### 4. 添加旅行记录

在 `index.html` 的 `.travel-cards` 区域添加新的旅行卡片：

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

## 🌐 集成 Google 服务

### 集成 Google My Maps

1. 访问 [Google My Maps](https://www.google.com/mymaps)
2. 创建新地图，标注去过的城市
3. 点击"分享" → "嵌入到我的网站"
4. 复制 iframe 代码
5. 在 `js/main.js` 中的 `initGoogleMap()` 函数添加：

```javascript
function initGoogleMap() {
    const mapElement = document.getElementById('travelMap');
    const myMapUrl = '你的地图嵌入链接';
    mapElement.innerHTML = `<iframe src="${myMapUrl}" width="100%" height="100%" frameborder="0"></iframe>`;
}
```

### 集成 Google Calendar

1. 打开 [Google Calendar](https://calendar.google.com)
2. 选择要共享的日历
3. 点击"设置和共享" → "集成日历"
4. 复制嵌入代码中的 `src` URL
5. 在 `js/main.js` 中的 `initGoogleCalendar()` 函数添加：

```javascript
function initGoogleCalendar() {
    const calendarElement = document.querySelector('.calendar-wrapper');
    const calendarUrl = '你的日历嵌入链接';
    calendarElement.innerHTML = `<iframe src="${calendarUrl}" width="100%" height="600" frameborder="0"></iframe>`;
}
```

### 集成 Google Forms（留言功能）

1. 创建 [Google Form](https://docs.google.com/forms)
2. 添加"姓名"和"留言"字段
3. 点击"发送" → 获取链接
4. 可以用 iframe 嵌入，或使用 Google Sheets API 自动读取留言

## 📱 在 Google Sites 中使用

### 方法一：嵌入整个网站
1. 将网站部署到 GitHub Pages 或其他平台
2. 在 Google Sites 中添加"嵌入"元素
3. 粘贴网站链接

### 方法二：分模块嵌入
1. 将各个板块单独部署
2. 在 Google Sites 中逐个嵌入各板块的 URL

### 方法三：复制设计风格
参考本项目的样式，在 Google Sites 中手动配置：
- 使用相同的配色方案
- 应用圆角和阴影效果
- 采用类似的布局结构

## 🎯 浏览器兼容性

- ✅ Chrome/Edge (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ 移动端浏览器

## 💡 技巧和建议

1. **照片优化**：建议压缩照片大小（< 500KB）以加快加载速度
2. **备份数据**：定期备份照片和留言数据
3. **隐私保护**：如果不想公开，可以设置密码保护
4. **定期更新**：保持内容更新，记录新的回忆
5. **移动端测试**：确保在手机上也能正常使用

## 📦 部署到 GitHub Pages

1. 在 GitHub 创建新仓库
2. 上传所有文件
3. 进入仓库 Settings → Pages
4. 选择 main 分支
5. 等待几分钟后访问生成的网址

详细步骤：
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## 🔒 添加密码保护（可选）

如果想要私密性，可以添加简单的密码验证：

在 `index.html` 的 `<script>` 标签前添加：

```html
<script>
    const password = prompt("请输入密码：");
    if (password !== "your_password") {
        alert("密码错误！");
        window.location.href = "https://google.com";
    }
</script>
```

## 📞 技术支持

如有问题，可以：
- 查看浏览器控制台的错误信息
- 确保所有文件路径正确
- 检查网络连接（如果使用在线图片）

## 📝 License

本项目仅供个人使用，请勿用于商业用途。

---

**❤️ 祝你们永远幸福美满！**

Made with 💕 by GitHub Copilot
