/**
 * TTS 语音合成 API
 * 返回音频URL而不是文件
 */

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

    const { text } = req.body;

    if (!text) {
        return res.status(400).json({ error: '文本不能为空' });
    }

    // 检查API Key是否存在
    const apiKey = process.env.MINIMAX_API_KEY;
    if (!apiKey) {
        return res.status(500).json({ error: 'API密钥未配置' });
    }

    try {
        const response = await fetch('https://api.minimaxi.com/v1/t2a_speech', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + apiKey
            },
            body: JSON.stringify({
                model: 'speech-02',
                text: text,
                stream: false,
                voice_id: 'female_tianmei'
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            console.error('TTS API错误:', response.status, errText);
            return res.status(500).json({ error: '语音合成失败' });
        }

        // 返回音频缓冲区作为base64
        const audioBuffer = await response.buffer();
        const audioBase64 = audioBuffer.toString('base64');

        res.json({
            success: true,
            audioData: audioBase64,
            audioFormat: 'mp3'
        });
    } catch (error) {
        console.error('TTS错误:', error);
        res.status(500).json({ error: '语音合成失败: ' + error.message });
    }
};
