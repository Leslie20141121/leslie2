# 🎨 Leslie的AI作品集网站

一个现代化、酷炫的个人AI作品集展示网站，采用Vanta.js飞鸟动画背景和霓虹渐变效果。

## ✨ 特色功能

- **动态背景**：Vanta.js实现的3D飞鸟动画效果
- **霓虹渐变**：标题文字带有动态渐变和故障（Glitch）特效
- **交互设计**：卡片悬停时有发光和抬升效果，鼠标跟踪发光
- **响应式布局**：完美适配手机、平板和电脑
- **YouTube视频嵌入**：支持在线播放AI视频作品
- **彩蛋功能**：点击头像5次有惊喜！

## 📁 项目结构

```
D:\Leslie 1121\
├── index.html          # 主HTML页面
├── style.css           # 样式文件（霓虹效果、卡片动画等）
├── script.js           # JavaScript文件（Vanta.js初始化、交互效果）
├── avatar.jpg          # 头像图片（需要自己添加）
├── package.json        # 项目配置
├── vercel.json         # Vercel部署配置
└── README.md           # 项目说明
```

## 🚀 快速开始

### 1. 添加头像图片

将你的头像图片命名为 `avatar.jpg`，放在项目根目录下。
- 推荐尺寸：至少 300x300 像素
- 格式：JPG、PNG或其他常见图片格式

### 2. 本地预览

#### 方法一：使用任何本地服务器
```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js http-server
npx serve .
```

然后在浏览器访问 `http://localhost:8000`

#### 方法二：直接打开
在大多数现代浏览器中，可以直接双击 `index.html` 文件打开预览。

### 3. 部署到Vercel

#### 使用Vercel CLI（推荐）

1. 安装Vercel CLI：
```bash
npm install -g vercel
```

2. 登录Vercel：
```bash
vercel login
```

3. 部署项目：
```bash
cd "D:\Leslie 1121"
vercel
```

按照提示完成部署，Vercel会自动识别配置。

#### 使用Vercel网页界面

1. 访问 [vercel.com](https://vercel.com)
2. 点击 "New Project"
3. 导入你的GitHub仓库（需要先将代码推送到GitHub）
4. Vercel会自动检测配置并部署

## 🎨 自定义修改

### 修改颜色主题

在 `style.css` 的 `:root` 部分修改CSS变量：

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%);
    --glow-color: #667eea;
    /* 更多颜色变量... */
}
```

### 修改Vanta.js效果参数

在 `script.js` 的 `initVantaEffect()` 函数中调整：

```javascript
VANTA.BIRDS({
    el: "#vanta-bg",
    backgroundColor: 0x0a0a0f,  // 背景色
    color1: 0x667eea,           // 鸟群颜色1
    color2: 0x764ba2,           // 鸟群颜色2
    birdSize: 1.2,              // 鸟的大小
    quantity: 3.00              // 鸟的数量
    // 更多参数...
});
```

### 添加或修改作品

在 `index.html` 中找到对应的section区域，按照现有格式添加新的卡片或视频。

## 📱 响应式设计

网站已针对以下设备优化：
- 📱 手机（480px以下）
- 📱 平板（768px以下）
- 💻 电脑（所有更大尺寸）

## 🛠️ 技术栈

- **HTML5**：语义化标签
- **CSS3**：渐变、动画、Grid/Flexbox布局
- **JavaScript (ES6+)**：交互效果和动画
- **Vanta.js**：3D背景动画
- **Three.js**：Vanta.js的依赖库

## 🎯 特色交互

1. **头像浮动动画**：头像自动上下浮动
2. **卡片悬停效果**：鼠标悬停时卡片会发光并抬升
3. **鼠标跟踪发光**：鼠标在卡片上移动时，发光效果会跟随鼠标
4. **渐变文字动画**：标题文字颜色持续变化
5. **故障特效**：标题偶尔出现故障闪烁效果
6. **滚动显示动画**：内容区块滚动到视野时渐入
7. **彩蛋**：点击头像5次触发粒子爆炸效果

## 📝 注意事项

- 确保头像文件名为 `avatar.jpg` 或在HTML中修改对应路径
- YouTube视频可能在某些地区需要VPN才能访问
- Vanta.js效果对性能有一定要求，低端设备可能略卡
- 部署到Vercel后，首次访问可能需要等待几秒钟

## 🔗 相关链接

- [Vanta.js官网](https://www.vantajs.com/)
- [Vercel文档](https://vercel.com/docs)
- [Three.js文档](https://threejs.org/)

## 📄 许可证

MIT License

---

**Made with ❤️ and AI | © 2024 Leslie**
