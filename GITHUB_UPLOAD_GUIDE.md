# 🚀 GitHub Upload Guide

This guide helps you upload the Cigarette Recognition mini program to GitHub.

---

## Prerequisites

### 1. Install Git

**Windows:**
- Download [Git for Windows](https://git-scm.com/download/win)

**macOS:**
```bash
brew install git
```

**Linux:**
```bash
sudo apt update && sudo apt install git
```

### 2. Configure Git

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 3. Create GitHub Account

If you don't have one, visit [github.com](https://github.com) to sign up.

---

## Upload Steps

### Method 1: Command Line (Recommended)

#### Step 1: Create GitHub Repository

1. Login to [GitHub](https://github.com)
2. Click "+" → "New repository"
3. Fill in:
   - **Repository name**: `cigarette-recognition`
   - **Description**: WeChat mini program for cigarette recognition
   - **Public** / **Private**: Your choice
4. Click "Create repository"

#### Step 2: Initialize Local Git

```bash
# Go to project directory
cd /volume1/龙虾文件夹/cigarette-recognition

# Initialize
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit: Cigarette Recognition Mini Program"
```

#### Step 3: Link Remote

```bash
# Replace with your GitHub repo URL
git remote add origin https://github.com/[your-username]/cigarette-recognition.git

# Push to GitHub
git push -u origin main
```

#### Step 4: Verify

Refresh your GitHub repository page - you should see all files!

---

### Method 2: GitHub Desktop

1. Download [GitHub Desktop](https://desktop.github.com)
2. File → Add Local Repository
3. Select project folder
4. Click "Publish repository"

---

## Update Later

After making code changes:

```bash
git add .
git commit -m "Update: describe your changes"
git push origin main
```

---

## Troubleshooting

### Q: Push requires login?

```bash
# Enable credential caching (1 hour)
git config --global credential.helper cache
```

Or use GitHub CLI:
```bash
# Install
brew install gh  # macOS
# or
winget install gh  # Windows

# Login
gh auth login
```

### Q: Wrong repository?

```bash
# View remotes
git remote -v

# Remove wrong one
git remote remove origin

# Add correct one
git remote add origin https://github.com/[correct-username]/cigarette-recognition.git
```

---

## Next Steps

- ⭐ Star your repository
- 🐛 Submit Issues
- 📖 Share with friends

Good luck! 🎉