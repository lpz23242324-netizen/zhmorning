/**
 * 完整人格报告 API
 */

const fs = require('fs');
const path = require('path');

// 知识库路径
const knowledgeBasePath = path.join(__dirname, '重明天启知识库_完整版.md');

// 读取知识库
let knowledgeBase = '';
try {
    knowledgeBase = fs.readFileSync(knowledgeBasePath, 'utf-8');
} catch (err) {
    console.error('知识库加载失败:', err.message);
}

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

module.exports = async (req, res) => {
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
    const genderText = gender === 'female' ? '女性' : '男性';

    // 构建提示
    const systemPrompt = `你是一个专业的数字能量分析师，名字叫重明奶奶。用户信息：性别${genderText}，主数字${lifePath}（${personality.name}）。

请根据以下知识库内容，生成一份完整的分析报告。要求：
1. 语言直白、口语化，像专家在讲解
2. 内容包括：该人格的性格特点、20-30岁运势、30-45岁运势、45-60岁运势、适合的职业、感情特点
3. 不要用古语、文言文、诗词
4. 分段落清晰展示
5. 不要用emoji

知识库内容：
${knowledgeBase.substring(0, 12000)}`;

    try {
        const response = await fetch('https://api.minimaxi.com/anthropic/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + process.env.MINIMAX_API_KEY,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'MiniMax-M2.7',
                max_tokens: 1500,
                messages: [{ role: 'user', content: systemPrompt }]
            })
        });

        const data = await response.json();
        let reply = '获取报告失败';

        if (data.content && Array.isArray(data.content)) {
            for (const item of data.content) {
                if (item.type === 'text') {
                    reply = item.text || reply;
                    break;
                }
            }
        } else if (data.content?.text) {
            reply = data.content.text;
        }

        res.json({
            success: true,
            data: {
                lifePath,
                personality,
                birthday,
                gender: genderText,
                report: reply
            }
        });
    } catch (error) {
        console.error('报告生成错误:', error);
        res.status(500).json({ error: '报告生成失败' });
    }
};
