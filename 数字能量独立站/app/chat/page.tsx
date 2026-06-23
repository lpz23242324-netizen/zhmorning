'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Message {
  id: number
  role: 'ai' | 'user'
  content: string
  timestamp: Date
}

function GrandmaAvatar({ size = 48 }: { size?: number }) {
  return (
    <img
      src="/grandma.png"
      alt="重明奶奶"
      width={size}
      height={size}
      className="w-full h-full object-cover"
    />
  )
}

export default function ChatPage() {
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [inputMode, setInputMode] = useState<'text' | 'voice'>('text')
  const [userInfo, setUserInfo] = useState<{ gender: string; birthdate: string } | null>(null)
  const [mainNumber, setMainNumber] = useState<number | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices()
    }

    const stored = sessionStorage.getItem('userInfo')
    if (stored) {
      const info = JSON.parse(stored)
      setUserInfo(info)

      const digits = info.birthdate.replace(/\D/g, '')
      let sum = digits.split('').reduce((acc: number, d: string) => acc + parseInt(d, 10), 0)
      while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
        sum = sum.toString().split('').reduce((acc: number, d: string) => acc + parseInt(d, 10), 0)
      }
      setMainNumber(sum)

      setMessages([{
        id: 1,
        role: 'ai',
        content: getIntroMessage(info),
        timestamp: new Date()
      }])
    } else {
      router.push('/')
    }
  }, [router])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const getIntroMessage = (info: { gender: string; birthdate: string }): string => {
    const genderText = info.gender === 'male' ? '男孩' : '女孩'
    const { year, month, day } = {
      year: info.birthdate.substring(0, 4),
      month: info.birthdate.substring(5, 7),
      day: info.birthdate.substring(8, 10)
    }
    return `孩子，奶奶想了解一下你... 你是${genderText}，${year}年${month}月${day}日出生的是吗？告诉奶奶你的生日，让奶奶好好算算...`
  }

  const speakText = (text: string) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'zh-CN'
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: inputText,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsLoading(true)
    stopSpeaking()

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          userInfo
        })
      })

      const data = await response.json()

      const aiMessage: Message = {
        id: Date.now() + 1,
        role: 'ai',
        content: data.message || '奶奶好像走神了，再跟奶奶说一遍好不好？',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, aiMessage])

      if (data.message) {
        setTimeout(() => speakText(data.message), 500)
      }
    } catch {
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: 'ai',
        content: '奶奶暂时没办法思考这个问题，我们换个话题好不好？',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const startVoiceRecording = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert('抱歉，您的浏览器不支持语音识别')
      return
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    recognitionRef.current = new SpeechRecognition()
    recognitionRef.current.lang = 'zh-CN'
    recognitionRef.current.continuous = false
    recognitionRef.current.onresult = (event: any) => {
      setInputText(event.results[0][0].transcript)
      setIsRecording(false)
      setTimeout(handleSend, 500)
    }
    recognitionRef.current.onerror = () => setIsRecording(false)
    recognitionRef.current.onend = () => setIsRecording(false)
    setIsRecording(true)
    recognitionRef.current.start()
  }

  const stopVoiceRecording = () => {
    recognitionRef.current?.stop()
    setIsRecording(false)
  }

  return (
    <main className="min-h-screen flex flex-col relative">
      {/* 背景图片 */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/chat-bg.png)' }}
      />

      {/* 半透明遮罩 */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />

      <header className="relative z-20 flex items-center justify-between px-5 py-4
                        backdrop-blur-xl border-b border-white/[0.05]">
        <button
          onClick={() => { stopSpeaking(); router.push('/') }}
          className="flex items-center gap-2 text-[#F5F5DC]/60 hover:text-[#D4AF37] transition-colors text-lg"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-lg">返回</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-[#D4AF37]/60 text-xl">✦</span>
          <h1 className="text-xl font-medium text-[#D4AF37]">重明奶奶</h1>
          <span className="text-[#D4AF37]/60 text-xl">✦</span>
        </div>

        <div className="w-16" />
      </header>

      {mainNumber && (
        <div className="relative z-20 px-4 py-3 backdrop-blur-sm border-b border-white/[0.05]">
          <p className="text-center text-[#F5F5DC]/60 text-base">
            你的主命格：<span className="text-[#D4AF37] font-bold text-lg">{mainNumber}号</span>
          </p>
        </div>
      )}

      <div className="relative z-10 flex-1 overflow-y-auto px-5 py-8 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'ai' && (
              <div className="mr-4 flex-shrink-0">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                  <GrandmaAvatar size={56} />
                </div>
              </div>
            )}

            <div className={`max-w-[80%] px-6 py-5 ${
              msg.role === 'ai'
                ? 'bg-white/[0.08] backdrop-blur-lg border border-white/[0.1] rounded-3xl rounded-tl-sm'
                : 'bg-gradient-to-br from-[#D4AF37]/30 to-[#D4AF37]/20 border border-[#D4AF37]/50 rounded-3xl rounded-tr-sm'
            }`}>
              <p className="text-[#F5F5DC] leading-relaxed text-lg whitespace-pre-wrap">
                {msg.content}
              </p>
              <div className="flex items-center justify-end mt-4 gap-4">
                <span className="text-[#F5F5DC]/40 text-sm">
                  {msg.timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
                </span>
                {msg.role === 'ai' && (
                  <button
                    onClick={() => speakText(msg.content)}
                    className="text-sm text-[#D4AF37]/70 hover:text-[#D4AF37] transition-colors flex items-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3 9v6h4l5 5V4L7 9H3z"/>
                    </svg>
                    朗读
                  </button>
                )}
              </div>
            </div>

            {msg.role === 'user' && (
              <div className="ml-4 flex-shrink-0 w-12 h-12 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center">
                <svg className="w-6 h-6 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"/>
                </svg>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="mr-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#D4AF37]/40">
                <GrandmaAvatar size={56} />
              </div>
            </div>
            <div className="bg-white/[0.08] backdrop-blur-lg border border-white/[0.1] rounded-3xl px-6 py-5">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="w-2.5 h-2.5 bg-[#D4AF37] rounded-full animate-bounce"
                          style={{ animationDelay: `${i * 150}ms` }} />
                  ))}
                </div>
                <span className="text-[#F5F5DC]/60 text-base">奶奶在思考...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {isSpeaking && (
        <div className="relative z-20 px-4 py-4 bg-red-950/50 border-t border-red-500/20">
          <button onClick={stopSpeaking} className="w-full flex items-center justify-center gap-3 text-red-200 text-lg">
            <span className="text-xl animate-pulse">🔊</span>
            <span className="font-medium">播放中... 点击停止</span>
          </button>
        </div>
      )}

      <div className="relative z-20 border-t border-white/[0.05] backdrop-blur-xl p-5 pb-10">
        <div className="flex gap-3 mb-5">
          <button
            onClick={() => setInputMode('text')}
            className={`px-6 py-3 rounded-full text-lg transition-all ${
              inputMode === 'text'
                ? 'bg-[#D4AF37] text-[#0d0a15] font-bold shadow-[0_4px_20px_rgba(212,175,55,0.4)]'
                : 'bg-white/[0.05] text-[#F5F5DC]/60 border border-white/15'
            }`}
          >
            💬 文字
          </button>
          <button
            onClick={() => setInputMode('voice')}
            className={`px-6 py-3 rounded-full text-lg transition-all ${
              inputMode === 'voice'
                ? 'bg-[#D4AF37] text-[#0d0a15] font-bold shadow-[0_4px_20px_rgba(212,175,55,0.4)]'
                : 'bg-white/[0.05] text-[#F5F5DC]/60 border border-white/15'
            }`}
          >
            🎤 语音
          </button>
        </div>

        {inputMode === 'text' ? (
          <div className="flex gap-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="跟奶奶说说你的想法..."
              className="flex-1 py-4 px-6 rounded-2xl bg-white/[0.08] border border-white/15
                       text-[#F5F5DC] text-lg placeholder:text-[#F5F5DC]/30
                       focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white/[0.12]
                       transition-all"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !inputText.trim()}
              className="px-8 py-4 bg-[#D4AF37] text-[#0d0a15] font-bold text-lg rounded-2xl
                         shadow-[0_4px_20px_rgba(212,175,55,0.4)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.5)]
                         active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <button
              onMouseDown={startVoiceRecording}
              onMouseUp={stopVoiceRecording}
              onTouchStart={startVoiceRecording}
              onTouchEnd={stopVoiceRecording}
              disabled={isLoading}
              className={`relative w-24 h-24 rounded-full transition-all shadow-[0_4px_25px_rgba(0,0,0,0.4)] ${
                isRecording
                  ? 'bg-red-500 shadow-[0_0_40px_rgba(239,68,68,0.6)]'
                  : 'bg-[#D4AF37] hover:bg-[#F5E6C8]'
              } disabled:opacity-50`}
            >
              <svg className="w-10 h-10 mx-auto text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
              </svg>
              {isRecording && (
                <span className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping opacity-50" />
              )}
            </button>
            <p className="text-[#F5F5DC]/60 text-base mt-4">
              {isRecording ? '松开停止' : '按住说话'}
            </p>
          </div>
        )}

        <div className="flex justify-center mt-6">
          <button
            onClick={() => { stopSpeaking(); router.push('/report') }}
            className="text-[#F5F5DC]/60 hover:text-[#D4AF37] text-lg transition-colors flex items-center gap-2"
          >
            完成对话，查看分析报告
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </main>
  )
}
