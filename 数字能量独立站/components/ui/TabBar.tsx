'use client'

interface TabBarProps {
  tabs: { key: string; label: string }[]
  activeTab: string
  onChange: (key: string) => void
  className?: string
}

export default function TabBar({ tabs, activeTab, onChange, className = '' }: TabBarProps) {
  return (
    <div className={`flex gap-2 overflow-x-auto pb-2 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`
            px-4 py-2 rounded-full text-sm whitespace-nowrap
            transition-all duration-300
            ${activeTab === tab.key
              ? 'bg-gold text-night font-medium shadow-glow-sm'
              : 'bg-night-card text-text-muted border border-gold/20 hover:text-gold hover:border-gold/40'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
