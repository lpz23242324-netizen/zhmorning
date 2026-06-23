'use client'

interface DatePickerProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

function CalendarIcon() {
  return (
    <svg
      className="w-5 h-5 text-gold/60"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" className="text-gold" />
      <path d="M16 2v4M8 2v4M3 10h18" className="text-gold" />
      <circle cx="8" cy="15" r="1" fill="currentColor" className="text-gold/60" />
      <circle cx="12" cy="15" r="1" fill="currentColor" className="text-gold/60" />
      <circle cx="16" cy="15" r="1" fill="currentColor" className="text-gold/60" />
    </svg>
  )
}

export default function DatePicker({ value, onChange, placeholder = '选择日期', className = '' }: DatePickerProps) {
  return (
    <div className={`relative ${className}`}>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full px-4 py-3 pl-12
          bg-night-card border-2 border-gold/30 rounded-xl
          text-white
          focus:outline-none focus:border-gold focus:shadow-glow-sm
          transition-all duration-300
          [color-scheme:dark]
        "
        style={{
          colorScheme: 'dark',
        }}
      />
      <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <CalendarIcon />
      </div>
    </div>
  )
}
