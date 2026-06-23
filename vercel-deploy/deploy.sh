#!/bin/bash
# 重明天启 - 一键部署到 Vercel (Linux/macOS/WSL)

echo "==========================================="
echo "重明天启 - 一键部署到 Vercel"
echo "==========================================="
echo ""

# 检查Node.js
if ! command -v node &> /dev/null; then
    echo "[错误] 未安装 Node.js"
    echo "请从 https://nodejs.org 下载安装"
    exit 1
fi

echo "[1/4] 检查 Node.js..."
node --version

# 检查Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo ""
    echo "[2/4] 安装 Vercel CLI..."
    npm install -g vercel
else
    echo "[2/4] Vercel CLI 已安装"
    vercel --version
fi

echo ""
echo "[3/4] 检查登录状态..."
if ! vercel teams list &> /dev/null; then
    echo "[提示] 需要登录 Vercel"
    echo "请在浏览器中完成登录授权"
    vercel login
fi

echo ""
echo "[4/4] 开始部署..."
echo ""

cd "$(dirname "$0")"
vercel --yes

echo ""
echo "==========================================="
echo "部署完成！"
echo "==========================================="
echo ""
echo "重要：请在 Vercel Dashboard 中设置环境变量："
echo "  MINIMAX_API_KEY=sk-cp-HRE7-jsOgyL-FzsjorpqlDdqQsR5iXzd0U98hj62JGU1TScC31a3ku1PuRH3PCOEMuASl5qc9P3Oy1UEKr9GhUuc5MpC4UBG8814G3q1QnPm-5e2GhQIvbs"
echo ""
