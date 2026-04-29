# 🚬 Cigarette Recognition WeChat Mini Program

A complete WeChat mini program for recognizing cigarette brands, origins, and prices through photo capture.

![Stars](https://img.shields.io/github/stars/your-username/cigarette-recognition)
![License](https://img.shields.io/github/license/your-username/cigarette-recognition)

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📷 Photo Capture | Take photos of cigarette packages for auto-recognition |
| 🖼️ Album Selection | Select images from photo album |
| 🔍 Brand Search | Search cigarette brands for details |
| 📜 History | Save recognition history |
| 💰 Price Lookup | View cigarette prices and origins |

## 🛠️ Tech Stack

- **Frontend**: Native WeChat Mini Program
- **Image Recognition**: Baidu AI API (optional)
- **Cloud**: WeChat Cloud Development (optional)
- **Storage**: Local cache + Cloud sync

## 📂 Project Structure

```
cigarette-recognition/
├── miniprogram/              # Mini program code
│   ├── app.js               # App entry
│   ├── app.json             # App config
│   └── pages/
│       ├── index/           # Home page
│       ├── camera/          # Camera & recognition
│       ├── result/          # Result display
│       ├── history/         # History records
│       └── search/          # Search feature
├── scripts/                  # Python scripts
│   ├── souhu.py             # Data collection
│   └── requirements.txt     # Python dependencies
├── project.config.json       # WeChat DevTools config
├── install.sh               # Install script
├── README.md                # This file
└── LICENSE                  # MIT License
```

## 🚀 Quick Start

### 1. Clone Project
```bash
git clone https://github.com/your-username/cigarette-recognition.git
cd cigarette-recognition
```

### 2. Import to WeChat DevTools

1. Download [WeChat Developer Tools](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. Click "Import Project"
3. Select `cigarette-recognition` directory
4. Enter your Mini Program AppID (or use test ID)

### 3. Run

Click "Compile" button in WeChat DevTools to preview.

## 📖 Usage

### Basic Operations

1. **Photo Capture**: Click "Take Photo" to capture cigarette package
2. **Album**: Click "Album" to select image from gallery
3. **Search**: Enter cigarette brand name in search box
4. **History**: Recognition records are saved automatically

### Update Data

Edit `data/cigarette.json` to update cigarette data:

```json
{
  "BrandName": {
    "origin": "Origin",
    "price": "Price",
    "type": "Type"
  }
}
```

## 🤝 Contributing

Welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

MIT License - See [LICENSE](LICENSE) file.

---

Made with ❤️