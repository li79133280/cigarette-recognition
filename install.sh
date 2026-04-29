#!/bin/bash
# 安装脚本 - 安装项目依赖

echo "正在安装香烟识别项目依赖..."

# 检查Python版本
if ! command -v python3 &> /dev/null; then
    echo "错误: 未安装Python3"
    exit 1
fi

echo "Python版本: $(python3 --version)"

# 创建虚拟环境(可选)
# python3 -m venv venv
# source venv/bin/activate

# 安装依赖
echo "安装Python依赖..."
pip3 install -r scripts/requirements.txt

# 检查安装结果
if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 安装完成!"
    echo ""
    echo "使用方法:"
    echo "  1. 微信开发者工具导入项目"
    echo "  2. 修改 project.config.json 中的 appid"
    echo "  3. 运行 python3 scripts/souhu.py 采集数据"
    echo "  4. 修改 data/cigarette.json 添加你的数据"
else
    echo "❌ 安装失败"
    exit 1
fi