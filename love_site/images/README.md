# Images 文件夹

将你的照片放在这个文件夹中。

## 📁 建议的文件夹结构

```
images/
├── photos/           # 照片墙的照片
│   ├── photo1.jpg
│   ├── photo2.jpg
│   └── ...
├── travel/           # 旅行照片
│   ├── beijing.jpg
│   ├── shanghai.jpg
│   └── ...
└── special/          # 特殊日子的照片
    ├── first-date.jpg
    ├── anniversary.jpg
    └── ...
```

## 💡 照片优化建议

1. **尺寸推荐**：
   - 照片墙：宽度 800-1200px
   - 旅行卡片：宽度 400-600px

2. **文件大小**：
   - 单张照片 < 500KB
   - 使用 [TinyPNG](https://tinypng.com/) 或 [Squoosh](https://squoosh.app/) 压缩

3. **格式选择**：
   - JPG：适合照片
   - PNG：适合透明背景图片
   - WebP：更小的文件大小（推荐）

## 🔄 如何使用本地照片

在 `index.html` 中替换图片链接：

```html
<!-- 原来的在线图片 -->
<img src="https://images.unsplash.com/photo-xxx" alt="描述">

<!-- 改为本地图片 -->
<img src="images/photos/photo1.jpg" alt="描述">
```

## 🌐 提示

如果不想上传照片到服务器，可以继续使用在线图片链接（如 Unsplash、ImgBB 等）。
