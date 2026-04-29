# Contribution Guide

Thank you for your interest in contributing! We welcome all types of contributions:

- 🐛 Bug fixes
- ✨ New features
- 📖 Documentation improvements
- 🎨 UI/UX improvements
- 🌐 Translations

## How to Contribute

### 1. Report Bugs

Please report bugs via GitHub Issues with:
- Detailed bug description
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment info

### 2. Submit Code

#### Development Flow

1. **Fork** this repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/[your-username]/cigarette-recognition.git
   ```

3. Create a new branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. Make changes and commit:
   ```bash
   git add .
   git commit -m 'Add: description of your changes'
   ```

5. Push to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

6. Create **Pull Request**

### 3. Commit Messages

Follow this format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (no functional change)
- `refactor`: Refactoring
- `test`: Testing
- `chore`: Build process or auxiliary tools

**Example:**
```
feat(camera): Add camera capture feature

- Add camera photo feature
- Support album image selection
- Integrate Baidu image recognition API

Closes #123
```

### 4. Code Standards

- Follow WeChat mini program development guidelines
- Use ES6+ syntax
- Clear, descriptive variable names
- Add comments where necessary
- Ensure code readability

### 5. Pull Request Requirements

- Clearly describe what was added/changed
- Link related Issues
- Pass local tests
- Update related documentation

## Development Environment

- WeChat Developer Tools
- Node.js 16+
- Git

---

Thank you for your contribution! 🎉