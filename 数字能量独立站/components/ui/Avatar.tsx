'use client'

interface AvatarProps {
  /** 头像类型 */
  type?: 'grandma' | 'user' | 'male' | 'female'
  /** 头像尺寸 */
  size?: 'sm' | 'md' | 'lg' | 'xl'
  /** 是否显示光晕 */
  glow?: boolean
  /** 自定义类名 */
  className?: string
}

const sizeMap = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-16 h-16',
  xl: 'w-24 h-24',
}

const iconSizeMap = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-xl',
  xl: 'text-3xl',
}

/** 纯色图标组件 - 替代emoji */
function GrandmaIcon({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  return (
    <svg
      className={iconSizeMap[size]}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 头部轮廓 */}
      <circle cx="12" cy="8" r="5" className="text-gold" />
      {/* 眼睛 */}
      <circle cx="10" cy="7" r="0.5" fill="currentColor" className="text-gold-dark" />
      <circle cx="14" cy="7" r="0.5" fill="currentColor" className="text-gold-dark" />
      {/* 微笑 */}
      <path d="M10 9.5 Q12 11 14 9.5" className="text-gold-dark" />
      {/* 身体/衣服 */}
      <path d="M6 14 Q6 12 8 12 L16 12 Q18 12 18 14 L18 20 Q18 22 16 22 L8 22 Q6 22 6 20 Z" className="text-gold" fill="rgba(212, 175, 55, 0.2)" />
      {/* 头发丝 */}
      <path d="M7 6 Q8 4 10 5" className="text-gold-dark" />
      <path d="M14 5 Q16 4 17 6" className="text-gold-dark" />
    </svg>
  )
}

function UserIcon({ size = 'md', type = 'user' }: { size?: 'sm' | 'md' | 'lg' | 'xl', type: 'user' | 'male' | 'female' }) {
  const color = type === 'male' ? 'text-blue-400' : type === 'female' ? 'text-pink-400' : 'text-gold'
  return (
    <svg
      className={iconSizeMap[size]}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* 头部轮廓 */}
      <circle cx="12" cy="8" r="4" className={color} />
      {/* 眼睛 */}
      <circle cx="10.5" cy="7.5" r="0.5" fill="currentColor" />
      <circle cx="13.5" cy="7.5" r="0.5" fill="currentColor" />
      {/* 身体 */}
      <path d="M6 14 Q6 12 8 12 L16 12 Q18 12 18 14 L18 20 Q18 22 16 22 L8 22 Q6 22 6 20 Z" className={color} fill={type === 'male' ? 'rgba(96, 165, 250, 0.2)' : type === 'female' ? 'rgba(244, 114, 182, 0.2)' : 'rgba(212, 175, 55, 0.2)'} />
    </svg>
  )
}

export default function Avatar({
  type = 'user',
  size = 'md',
  glow = false,
  className = '',
}: AvatarProps) {
  const sizeClass = sizeMap[size]
  const isGrandma = type === 'grandma'

  const avatarContent = (
    <div
      className={`
        ${sizeClass} rounded-full
        bg-gradient-to-br from-gold/30 to-night-card
        border-2 border-gold/40
        flex items-center justify-center
        ${className}
      `}
    >
      {isGrandma ? (
        <GrandmaIcon size={size} />
      ) : (
        <UserIcon size={size} type={type as 'user' | 'male' | 'female'} />
      )}
    </div>
  )

  if (glow) {
    return (
      <div className="avatar-container">
        <div className="avatar-glow">
          {avatarContent}
        </div>
      </div>
    )
  }

  return avatarContent
}
