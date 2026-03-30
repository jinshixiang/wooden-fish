# 木鱼积德 - 微信小程序

禅意极简风格，点击木鱼累积功德。

## 文件结构

```
wooden-fish/
├── app.js              # 小程序入口
├── app.json            # 全局配置
├── app.wxss            # 全局样式
├── assets/
│   └── sounds/
│       └── knock.mp3   # 敲击音效（需自行添加）
├── pages/
│   └── index/
│       ├── index.js    # 核心逻辑（音频池 + 动画 + 存储）
│       ├── index.wxml  # 页面结构
│       └── index.wxss  # 页面样式（禅意极简）
└── README.md
```

## 使用方法

1. 打开 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 导入项目，选择 `wooden-fish` 目录
3. AppID 填你的小程序 AppID（或测试号）
4. 添加音效文件：`assets/sounds/knock.mp3`
5. 添加木鱼图片：`assets/images/wooden-fish.png`
6. 编译运行

## 功能清单

- [x] 点击木鱼 → 播放敲击音效
- [x] 木鱼缩放反馈动画（0.15s）
- [x] +N 飘字动画（最多10个叠加）
- [x] 功德本地持久化（wx.setStorageSync）
- [x] 设置弹窗（+1/+3/+9、音效开关、震动开关）
- [x] 清零按钮（二次确认）
- [x] 音频实例池（4个实例轮播，支持快速连点）
- [x] 震动反馈（wx.vibrateShort）

## 设计规范

- 风格：Zen Minimalism（禅意极简）
- 配色：米白底 #FAF8F5 / 檀木棕 #8B7355 / 暗金 #C9A96E
- 字体：思源宋体 + 苹方
