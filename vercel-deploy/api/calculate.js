/**
 * 计算人格 API
 * 数字能量计算
 */

const fs = require('fs');
const path = require('path');

// 数字能量计算函数
function calculateLifePathNumber(birthday) {
    const digits = birthday.replace(/\D/g, '').split('').map(Number);
    let sum = digits.reduce((a, b) => a + b, 0);
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        sum = sum.toString().split('').reduce((a, b) => a + parseInt(b), 0);
    }
    return sum;
}

// 获取人格类型名称
function getPersonalityType(number) {
    const types = {
        1: { name: '天空人格', desc: '开创、独立、创造' },
        2: { name: '星星人格', desc: '和谐、沟通、合作' },
        3: { name: '太阳人格', desc: '表现、创意、活力' },
        4: { name: '森林人格', desc: '稳定、务实、组织' },
        5: { name: '大地人格', desc: '自由、探索、变化' },
        6: { name: '月亮人格', desc: '情感、审美、疗愈' },
        7: { name: '海洋人格', desc: '智慧、洞察、内省' },
        8: { name: '火山人格', desc: '力量、成就、物质' },
        9: { name: '幻象人格', desc: '理想、慈悲、智慧' }
    };
    return types[number] || { name: '未知', desc: '' };
}

module.exports = (req, res) => {
    // 设置CORS头
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { birthday, gender } = req.body;

    if (!birthday || !gender) {
        return res.status(400).json({ error: '缺少必要参数' });
    }

    const lifePath = calculateLifePathNumber(birthday);
    const personality = getPersonalityType(lifePath);

    res.json({
        success: true,
        data: { lifePath, personality, birthday, gender }
    });
};
