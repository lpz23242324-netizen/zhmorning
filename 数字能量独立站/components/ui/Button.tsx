'use client'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  className?: string
  type?: 'button' | 'submit' | 'reset'
}

const variantStyles = {
  primary: `
    bg-gradient-to-r from-gold via-gold-light to-gold
    text-night font-semibold
    hover:shadow-glow-lg active:scale-95
  `,
  outline: `
    bg-transparent border-2 border-gold/50 text-gold
    hover:bg-gold/10 hover:border-gold active:scale-95
  `,
  ghost: `
    bg-transparent text-gold
    hover:bg-gold/10 active:scale-95
  `,
}

const sizeStyles = {
  sm: 'px-4 py-2 text-sm rounded-full',
  md: 'px-6 py-3 text-base rounded-full',
  lg: 'px-8 py-4 text-lg rounded-full',
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button',
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative overflow-hidden
        transition-all duration-300
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
    >
      {/* 光泽效果 */}
      {variant === 'primary' && (
        <span
          className="
            absolute inset-0 bg-white/20
            translate-y-full
            transition-transform duration-300
            hover:translate-y-0
          "
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  )
}
