'use client'

import { useState } from 'react'

interface VoiceInputProps {
  onResult: (text: string) => void
  className?: string
}

function MicIcon({ active }: { active: boolean }) {
  return (
    <svg
      className={`w-8 h-8 ${active ? 'text-night' : 'text-gold'}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="9" y="2" width="6" height="12" rx="3" className={active ? 'text-night' : 'text-gold'} />
      <path d="M5 10 Q5 16 9 18 L9 22 M19 10 Q19 16 15 18 L15 22" className={active ? 'text-night' : 'text-gold'} />
      <path d="M9 18 L15 18" className={active ? 'text-night' : 'text-gold'} />
    </svg>
  )
}

function VoiceWaveIcon() {
  return (
    <div className="flex items-center justify-center gap-1 h-8">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="w-1 bg-gold rounded-full voice-wave-bar"
          style={{ height: `${12 + i * 4}px` }}
        />
      ))}
    </div>
  )
}

export default function VoiceInput({ onResult, className = '' }: VoiceInputProps) {
  const [isRecording, setIsRecording] = useState(false)
  const [recognition, setRecognition] = useState<any>(null)
  const [isSupported, setIsSupported] = useState(true)

  const initRecognition = () => {
    if (typeof window === 'undefined') return null

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
    if (!SpeechRecognition) {
      setIsSupported(false)
      return null
    }

    const rec = new SpeechRecognition()
    rec.lang = 'zh-CN'
    rec.continuous = false
    rec.interimResults = false

    rec.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      onResult(transcript)
      setIsRecording(false)
    }

    rec.onerror = () => {
      setIsRecording(false)
    }

    rec.onend = () => {
      setIsRecording(false)
    }

    return rec
  }

  const startRecording = () => {
    if (!isSupported) {
      alert('抱歉，您的浏览器不支持语音识别')
      return
    }

    const rec = recognition || initRecognition()
    if (rec) {
      setRecognition(rec)
      rec.start()
      setIsRecording(true)
    }
  }

  const stopRecording = () => {
    if (recognition) {
      recognition.stop()
    }
    setIsRecording(false)
  }

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <button
        onMouseDown={startRecording}
        onMouseUp={stopRecording}
        onMouseLeave={isRecording ? stopRecording : undefined}
        onTouchStart={startRecording}
        onTouchEnd={stopRecording}
        disabled={!isSupported}
        className={`
          relative w-20 h-20 rounded-full
          transition-all duration-300
          ${isRecording
            ? 'bg-gold shadow-glow-lg animate-pulse'
            : 'bg-night-card border-2 border-gold/40 hover:border-gold'
          }
          ${!isSupported ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        {isRecording ? (
          <VoiceWaveIcon />
        ) : (
          <MicIcon active={false} />
        )}
        {/* 录音时的脉冲环 */}
        {isRecording && (
          <span className="absolute inset-0 rounded-full border-2 border-gold animate-ping opacity-50" />
        )}
      </button>

      <p className="text-text-muted text-sm">
        {isRecording ? '松开结束' : '按住说话'}
      </p>
    </div>
  )
}
