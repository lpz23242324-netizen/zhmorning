@echo off
chcp 65001 >nul
echo ===========================================
echo 重明天启 - 一键部署到 Vercel
echo ===========================================
echo.

REM 检查Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 未安装 Node.js
    echo 请从 https://nodejs.org 下载安装
    pause
    exit /b 1
)

echo [1/4] 检查 Node.js...
node --version

REM 检查Vercel CLI
where vercel >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [2/4] 安装 Vercel CLI...
    npm install -g vercel
) else (
    echo [2/4] Vercel CLI 已安装
    vercel --version
)

echo.
echo [3/4] 检查登录状态...
vercel teams list >nul 2>&1
if %errorlevel% neq 0 (
    echo [提示] 需要登录 Vercel
    echo 请在浏览器中完成登录授权
    vercel login
)

echo.
echo [4/4] 开始部署...
echo.

cd /d "%~dp0"
vercel --yes

echo.
echo ===========================================
echo 部署完成！
echo ===========================================
echo.
echo 重要：，请在 Vercel Dashboard 中设置环境变量：
echo   MINIMAX_API_KEY=sk-cp-HRE7-jsOgyL-FzsjorpqlDdqQsR5iXzd0U98hj62JGU1TScC31a3ku1PuRH3PCOEMuASl5qc9P3Oy1UEKr9GhUuc5MpC4UBG8814G3q1QnPm-5e2GhQIvbs
echo.
pause
