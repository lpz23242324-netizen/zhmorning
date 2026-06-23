/**
 * 重明奶奶 - 数字能量
 * 主逻辑
 */

(function() {
    'use strict';

    // DOM 元素
    const introPage = document.getElementById('intro');
    const chatPage = document.getElementById('chat');
    const reportPage = document.getElementById('report');
    const startBtn = document.getElementById('startBtn');
    const reportBtn = document.getElementById('reportBtn');
    const backBtn = document.getElementById('backBtn');
    const backToChatBtn = document.getElementById('backToChatBtn');
    const sendBtn = document.getElementById('sendBtn');
    const messageInput = document.getElementById('messageInput');
    const messagesContainer = document.getElementById('messages');
    const typingIndicator = document.getElementById('typing');
    const voiceInputBtn = document.getElementById('voiceInputBtn');
    const voiceOutputBtn = document.getElementById('voiceOutputBtn');
    const voiceIndicator = document.getElementById('voiceIndicator');
    const reportContent = document.getElementById('reportContent');

    // 性别按钮
    const genderBtns = document.querySelectorAll('.toggle-btn');
    // 日期输入
    const yearInput = document.getElementById('year');
    const monthInput = document.getElementById('month');
    const dayInput = document.getElementById('day');

    // 用户数据
    let userData = {
        gender: null,
        year: '',
        month: '',
        day: ''
    };

    // 语音识别
    let recognition = null;
    let isRecording = false;

    // 音频播放器（使用HTMLAudioElement）
    let audioPlayer = null;
    let currentAudioUrl = null;
    let isPlaying = false;

    // 初始化
    function init() {
        setupEventListeners();
        initVoiceInput();
    }

    // 初始化语音识别
    function initVoiceInput() {
        // 检查浏览器支持
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'zh-CN';

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                messageInput.value = transcript;
                stopRecording();
                sendMessage();
            };

            recognition.onerror = (event) => {
                console.error('语音识别错误:', event.error);
                stopRecording();
            };

            recognition.onend = () => {
                stopRecording();
            };
        } else {
            console.log('浏览器不支持语音识别');
            if (voiceInputBtn) {
                voiceInputBtn.style.display = 'none';
            }
        }
    }

    // 开始录音
    function startRecording() {
        if (recognition && !isRecording) {
            isRecording = true;
            recognition.start();
            if (voiceInputBtn) {
                voiceInputBtn.classList.add('recording');
            }
        }
    }

    // 停止录音
    function stopRecording() {
        if (recognition && isRecording) {
            isRecording = false;
            recognition.stop();
            if (voiceInputBtn) {
                voiceInputBtn.classList.remove('recording');
            }
        }
    }

    // 播放语音回复（使用后端TTS API）
    async function playVoiceReply(text) {
        if (!text) return;

        try {
            showVoicePlaying();

            const response = await fetch('/api/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: text })
            });

            const data = await response.json();
            if (data.success && data.audioData) {
                // 停止之前的播放
                stopCurrentAudio();

                // 初始化音频播放器
                if (!audioPlayer) {
                    audioPlayer = new Audio();
                }

                // 使用base64数据创建音频URL
                currentAudioUrl = `data:audio/mp3;base64,${data.audioData}`;
                audioPlayer.src = currentAudioUrl;
                audioPlayer.play();
                isPlaying = true;

                audioPlayer.onended = () => {
                    isPlaying = false;
                    hideVoicePlaying();
                };
                audioPlayer.onerror = () => {
                    isPlaying = false;
                    hideVoicePlaying();
                    console.error('音频播放失败');
                };
            } else {
                hideVoicePlaying();
            }
        } catch (error) {
            console.error('语音播放失败:', error);
            hideVoicePlaying();
        }
    }

    // 停止当前音频
    function stopCurrentAudio() {
        if (audioPlayer) {
            audioPlayer.pause();
            audioPlayer.currentTime = 0;
            isPlaying = false;
        }
    }

    // 切换播放/暂停
    function toggleAudio() {
        if (isPlaying) {
            audioPlayer.pause();
            isPlaying = false;
            updateVoiceBtnState(false);
        } else if (currentAudioUrl) {
            audioPlayer.play();
            isPlaying = true;
            updateVoiceBtnState(true);
        }
    }

    function updateVoiceBtnState(playing) {
        if (voiceOutputBtn) {
            if (playing) {
                voiceOutputBtn.classList.add('playing');
            } else {
                voiceOutputBtn.classList.remove('playing');
            }
        }
    }

    function showVoicePlaying() {
        if (voiceIndicator) {
            voiceIndicator.style.display = 'flex';
        }
    }

    function hideVoicePlaying() {
        if (voiceIndicator) {
            voiceIndicator.style.display = 'none';
        }
        updateVoiceBtnState(false);
    }

    // 事件监听
    function setupEventListeners() {
        // 性别选择
        genderBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                genderBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                userData.gender = btn.dataset.value;
                validateForm();
            });
        });

        // 日期输入
        [yearInput, monthInput, dayInput].forEach((input, index) => {
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '');
                if (index === 0) userData.year = e.target.value;
                if (index === 1) userData.month = e.target.value;
                if (index === 2) userData.day = e.target.value;
                if (e.target.value.length === e.target.maxLength) {
                    const nextInput = [yearInput, monthInput, dayInput][index + 1];
                    if (nextInput) nextInput.focus();
                }
                validateForm();
            });
        });

        // 开始解读
        startBtn.addEventListener('click', startReading);

        // 查看完整报告
        reportBtn.addEventListener('click', showFullReport);

        // 返回
        backBtn.addEventListener('click', goBack);

        // 返回聊天页
        if (backToChatBtn) {
            backToChatBtn.addEventListener('click', () => {
                reportPage.classList.remove('active');
                chatPage.classList.add('active');
            });
        }

        // 发送消息
        sendBtn.addEventListener('click', sendMessage);
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });

        // 语音输入按钮
        if (voiceInputBtn) {
            voiceInputBtn.addEventListener('click', () => {
                if (isRecording) {
                    stopRecording();
                } else {
                    startRecording();
                }
            });
        }

        // 语音输出按钮
        if (voiceOutputBtn) {
            voiceOutputBtn.addEventListener('click', () => {
                const lastGrandmaMsg = messagesContainer.querySelector('.grandma-message:last-child .message-bubble p');
                if (lastGrandmaMsg) {
                    if (isPlaying && currentAudioUrl) {
                        toggleAudio();
                    } else {
                        playVoiceReply(lastGrandmaMsg.textContent);
                    }
                }
            });
        }
    }

    // 验证表单
    function validateForm() {
        const isValid =
            userData.gender &&
            userData.year.length === 4 &&
            userData.month.length >= 1 &&
            userData.day.length >= 1;
        startBtn.disabled = !isValid;
        if (reportBtn) {
            reportBtn.disabled = !isValid;
        }
    }

    // 查看完整报告
    async function showFullReport() {
        introPage.classList.remove('active');
        reportPage.classList.add('active');

        const birthday = `${userData.year}-${userData.month.padStart(2, '0')}-${userData.day.padStart(2, '0')}`;

        reportContent.innerHTML = '<div class="report-loading"><p>正在生成报告...</p></div>';

        try {
            const response = await fetch('/api/report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    birthday: birthday,
                    gender: userData.gender
                })
            });

            const data = await response.json();
            if (data.success && data.data) {
                const d = data.data;
                reportContent.innerHTML = `
                    <div class="report-content">
                        <h2 style="text-align:center;color:var(--ink-green);margin-bottom:20px;">
                            ${d.personality.name} · 完整分析报告
                        </h2>
                        <div style="text-align:center;color:var(--ink-light);margin-bottom:30px;">
                            生日：${birthday} | 性别：${d.gender} | 主数字：${d.lifePath}
                        </div>
                        <div style="white-space:pre-wrap;line-height:2;">${d.report}</div>
                    </div>
                `;
            } else {
                reportContent.innerHTML = '<div class="report-loading"><p>报告生成失败，请重试</p></div>';
            }
        } catch (error) {
            console.error('报告获取失败:', error);
            reportContent.innerHTML = '<div class="report-loading"><p>报告生成失败，请重试</p></div>';
        }
    }

    // 开始解读
    function startReading() {
        introPage.classList.remove('active');
        chatPage.classList.add('active');

        const birthday = `${userData.year}-${userData.month.padStart(2, '0')}-${userData.day.padStart(2, '0')}`;
        const genderText = userData.gender === 'female' ? '女性' : '男性';

        addMessage('user', `我的生日是${birthday}，${genderText}。`);

        showTyping();
        callBackendAPI('孩子，你来啦，我是' + birthday + '，' + genderText).then(reply => {
            hideTyping();
            addMessage('grandma', reply);
        });
    }

    // 返回首页
    function goBack() {
        chatPage.classList.remove('active');
        introPage.classList.add('active');
        clearMessages();
    }

    // 清空消息
    function clearMessages() {
        messagesContainer.innerHTML = '';
    }

    // 发送消息
    function sendMessage() {
        const text = messageInput.value.trim();
        if (!text) return;

        addMessage('user', text);
        messageInput.value = '';

        showTyping();
        callBackendAPI(text).then(reply => {
            hideTyping();
            addMessage('grandma', reply);
        });
    }

    // 调用后端API
    async function callBackendAPI(userMessage) {
        try {
            const birthday = `${userData.year}-${userData.month.padStart(2, '0')}-${userData.day.padStart(2, '0')}`;

            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage,
                    birthday: birthday,
                    gender: userData.gender
                })
            });

            const data = await response.json();
            return data.reply || '孩子，奶奶此刻有些疲惫...';
        } catch (error) {
            console.error('API调用失败:', error);
            // 模拟回复作为后备
            const replies = [
                '孩子，奶奶看到了...你的数字能量正在流转',
                '莫急...让奶奶细细道来',
                '此乃天机，奶奶已窥见一二',
                '汝之心事，奶奶已然知晓',
                '命运之轮转动，此刻正是解读之时'
            ];
            return replies[Math.floor(Math.random() * replies.length)];
        }
    }

    // 添加消息
    function addMessage(type, text) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;

        if (type === 'grandma') {
            messageDiv.innerHTML = `
                <div class="message-avatar">
                    <img src="grandma.png" alt="奶奶">
                </div>
                <div class="message-bubble">
                    <p>${text}</p>
                </div>
            `;
        } else {
            messageDiv.innerHTML = `
                <div class="message-bubble">
                    <p>${text}</p>
                </div>
            `;
        }

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // 显示打字指示器
    function showTyping() {
        typingIndicator.classList.add('show');
    }

    // 隐藏打字指示器
    function hideTyping() {
        typingIndicator.classList.remove('show');
    }

    // 启动
    init();
})();
