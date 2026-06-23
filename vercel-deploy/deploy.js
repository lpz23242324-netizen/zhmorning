/**
 * Vercel 自动部署脚本
 * 使用说明：
 * 1. 确保已安装 Vercel CLI: npm install -g vercel
 * 2. 确保已登录 Vercel: vercel login
 * 3. 运行: node deploy.js
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const deployDir = __dirname;

console.log('===========================================');
console.log('重明天启 - Vercel 部署脚本');
console.log('===========================================\n');

// 检查 Node.js 版本
console.log('1. 检查环境...');
const nodeVersion = process.version;
console.log(`   Node.js 版本: ${nodeVersion}`);

// 检查 Vercel CLI
console.log('\n2. 检查 Vercel CLI...');
try {
    execSync('vercel --version', { stdio: 'pipe' });
    console.log('   Vercel CLI 已安装');
} catch (error) {
    console.log('   Vercel CLI 未安装，正在安装...');
    execSync('npm install -g vercel', { stdio: 'inherit' });
}

// 检查目录
console.log('\n3. 检查部署目录...');
const files = fs.readdirSync(deployDir);
console.log(`   找到 ${files.length} 个文件/目录`);

// 显示部署配置
console.log('\n4. 部署配置:');
console.log('   - 前端: index.html (静态HTML)');
console.log('   - API: /api/* (Serverless Functions)');
console.log('   - 知识库: api/重明天启知识库_完整版.md');

// 环境变量提示
console.log('\n5. 环境变量设置:');
console.log('   请在 Vercel Dashboard 中设置以下环境变量:');
console.log('   - MINIMAX_API_KEY: 您的 MiniMax API 密钥');
console.log('   - 原值: sk-cp-HRE7-jsOgyL-FzsjorpqlDdqQsR5iXzd0U98hj62JGU1TScC31a3ku1PuRH3PCOEMuASl5qc9P3Oy1UEKr9GhUuc5MpC4UBG8814G3q1QnPm-5e2GhQIvbs');

// 开始部署
console.log('\n===========================================');
console.log('开始部署...');
console.log('===========================================\n');

try {
    // 执行部署
    const output = execSync('vercel --yes', {
        cwd: deployDir,
        encoding: 'utf-8',
        maxBuffer: 10 * 1024 * 1024
    });

    console.log(output);

    // 提取部署URL
    const urlMatch = output.match(/https:\/\/[a-zA-Z0-9-]+\.vercel\.app/);
    if (urlMatch) {
        console.log('\n===========================================');
        console.log('部署成功!');
        console.log('===========================================');
        console.log(`\n访问地址: ${urlMatch[0]}`);
        console.log('\n请记得在 Vercel Dashboard 中设置环境变量 MINIMAX_API_KEY');
    }
} catch (error) {
    console.error('\n部署失败:', error.message);

    if (error.message.includes('token')) {
        console.log('\n请先登录 Vercel: vercel login');
    }

    console.log('\n备选方案:');
    console.log('1. 手动部署: cd F:/cctrain/vercel-deploy && vercel');
    console.log('2. 在 Vercel Dashboard 中导入 Git 仓库部署');
}
