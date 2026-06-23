'use client'

import Avatar from './Avatar'

interface ChatBubbleProps {
  role: 'ai' | 'user'
  content: string
  timestamp?: Date
  avatarType?: 'grandma' | 'user' | 'male' | 'female'
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function ChatBubble({
  role,
  content,
  timestamp = new Date(),
  avatarType,
}: ChatBubbleProps) {
  const isAI = role === 'ai'

  return (
    <div
      className={`
        flex gap-3 animate-fade-in
        ${isAI ? 'justify-start' : 'justify-end'}
      `}
    >
      {/* AI头像 */}
      {isAI && (
        <Avatar type="grandma" size="sm" glow className="flex-shrink-0" />
      )}

      {/* 消息气泡 */}
      <div
        className={`
          max-w-[75%] px-4 py-3
          ${isAI
            ? 'bg-night-secondary border border-gold/30 rounded-2xl rounded-tl-sm'
            : 'bg-gold/20 border border-gold/40 rounded-2xl rounded-tr-sm'
          }
        `}
      >
        <p className="text-white/90 leading-relaxed whitespace-pre-wrap">
          {content}
        </p>
        {timestamp && (
          <p className="text-xs text-text-muted mt-1">
            {formatTime(timestamp)}
          </p>
        )}
      </div>

      {/* 用户头像 */}
      {!isAI && (
        <Avatar
          type={avatarType || 'user'}
          size="sm"
          className="flex-shrink-0 bg-gold/20"
        />
      )}
    </div>
  )
}
