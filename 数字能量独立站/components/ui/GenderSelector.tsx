'use client'

interface GenderSelectorProps {
  value: 'male' | 'female' | ''
  onChange: (value: 'male' | 'female') => void
  className?: string
}

function MaleIcon() {
  return (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="10" cy="14" r="5" className="text-blue-400" />
      <path d="M13.5 10.5 L20 4 M20 4 L17 4 M20 4 L20 7" className="text-blue-400" />
    </svg>
  )
}

function FemaleIcon() {
  return (
    <svg
      className="w-6 h-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="5" className="text-pink-400" />
      <path d="M12 13 L12 20 M9 17 L12 20 L15 17" className="text-pink-400" />
    </svg>
  )
}

export default function GenderSelector({ value, onChange, className = '' }: GenderSelectorProps) {
  return (
    <div className={`flex gap-6 ${className}`}>
      <label className="flex items-center gap-3 cursor-pointer group">
        <input
          type="radio"
          name="gender"
          value="male"
          checked={value === 'male'}
          onChange={() => onChange('male')}
          className="sr-only"
        />
        <div
          className={`
            w-12 h-12 rounded-full flex items-center justify-center
            border-2 transition-all duration-300
            ${value === 'male'
              ? 'border-blue-400 bg-blue-400/20 shadow-[0_0_15px_rgba(96,165,250,0.3)]'
              : 'border-gold/30 bg-night-card hover:border-gold/50'
            }
          `}
        >
          <MaleIcon />
        </div>
        <span className={`
          transition-colors duration-300
          ${value === 'male' ? 'text-blue-400' : 'text-text-secondary group-hover:text-white'}
        `}>
          男
        </span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer group">
        <input
          type="radio"
          name="gender"
          value="female"
          checked={value === 'female'}
          onChange={() => onChange('female')}
          className="sr-only"
        />
        <div
          className={`
            w-12 h-12 rounded-full flex items-center justify-center
            border-2 transition-all duration-300
            ${value === 'female'
              ? 'border-pink-400 bg-pink-400/20 shadow-[0_0_15px_rgba(244,114,182,0.3)]'
              : 'border-gold/30 bg-night-card hover:border-gold/50'
            }
          `}
        >
          <FemaleIcon />
        </div>
        <span className={`
          transition-colors duration-300
          ${value === 'female' ? 'text-pink-400' : 'text-text-secondary group-hover:text-white'}
        `}>
          女
        </span>
      </label>
    </div>
  )
}
