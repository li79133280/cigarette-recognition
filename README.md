# 🚬 Cigarette Recognition WeChat Mini Program

微信小程序 —— 拍照识别香烟品牌、产地、价格信息

![License](https://img.shields.io/github/license/cigarette-recognition/cigarette-recognition)
![WeChat](https://img.shields.io/badge/WeChat-Mini_Program-07C160)

## ✨ 功能特性

| 功能 | 说明 |
|------|------|
| 📷 拍照识别 | 拍摄香烟包装自动识别品牌 |
| 🖼️ 相册选择 | 从相册选取图片识别 |
| 🔍 品牌搜索 | 搜索 35+ 个香烟品牌详情 |
| 📜 历史记录 | 自动保存识别历史 |
| 💰 价格查询 | 查看香烟价格、产地、焦油量 |
| 🏷️ 同品牌系列 | 展示同品牌不同规格产品 |

## 🛠️ 技术栈

- **前端**：微信小程序原生开发
- **图像识别**：百度 AI API（可选，未配置时使用模拟数据）
- **数据存储**：本地缓存（支持 50 条历史记录）
- **数据源**：内置 35+ 品牌数据，支持扩展

## 📂 项目结构

```
cigarette-recognition/
├── miniprogram/                # 小程序代码
│   ├── app.js                 # 应用入口（百度AI识别逻辑）
│   ├── app.json               # 应用配置
│   ├── app.wxss               # 全局样式
│   ├── sitemap.json           # 站点地图
│   ├── data/
│   │   └── cigarette.json     # 品牌数据库（35+ 品牌）
│   ├── images/                # 图标资源
│   └── pages/
│       ├── index/             # 首页
│       ├── camera/            # 拍照识别
│       ├── result/            # 结果展示
│       ├── history/           # 历史记录
│       └── search/            # 品牌搜索
├── scripts/                    # Python 脚本
│   ├── souhu.py               # 数据采集
│   └── requirements.txt       # Python 依赖
├── project.config.json         # 微信开发者工具配置
├── .gitignore                  # Git 忽略规则
└── README.md                   # 本文件
```

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/cigarette-recognition/cigarette-recognition.git
cd cigarettete-recognition
```

### 2. 导入微信开发者工具

1. 下载 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 点击「导入项目」
3. 选择 `cigarette-recognition` 目录
4. 输入你的小程序 AppID（或使用测试号）

### 3. 运行

点击开发者工具中的「编译」按钮即可预览。

## 📖 使用说明

### 基本操作

1. **拍照识别** — 点击「拍照识别」拍摄香烟包装
2. **相册选择** — 从手机相册选取香烟图片
3. **品牌搜索** — 在搜索框输入品牌名查询详情
4. **历史记录** — 自动保存识别记录，可随时查看

### 配置百度 AI 识别（可选）

在 `app.js` 中配置百度 AI 的 API Key 和 Secret Key：

```javascript
globalData: {
  baiduApiKey: '你的API Key',
  baiduSecretKey: '你的Secret Key'
}
```

未配置时将使用模拟数据演示。

### 更新品牌数据

编辑 `miniprogram/data/cigarette.json` 添加或修改品牌信息：

```json
{
  "品牌名": {
    "origin": "产地",
    "price": "价格",
    "type": "类型",
    "tar": "焦油量",
    "variants": ["系列1", "系列2"]
  }
}
```

## 🤝 参与贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件。

---

Made with ❤️
