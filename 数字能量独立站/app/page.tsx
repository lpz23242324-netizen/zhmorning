'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

// 判断是否为闰年
function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)
}

// 获取某月的最大天数
function getMaxDays(year: number, month: number): number {
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28
  }
  if ([4, 6, 9, 11].includes(month)) {
    return 30
  }
  return 31
}

export default function HomePage() {
  const router = useRouter()
  const [gender, setGender] = useState<'male' | 'female' | ''>('')
  const [birthYear, setBirthYear] = useState<number | null>(null)
  const [birthMonth, setBirthMonth] = useState<number | null>(null)
  const [birthDay, setBirthDay] = useState<number | null>(null)

  // 生成年份选项（1950-2025）
  const years = Array.from({ length: 76 }, (_, i) => 2025 - i)

  // 月份选项
  const months = Array.from({ length: 12 }, (_, i) => i + 1)

  // 根据选择的年月生成日期选项
  const days = birthYear && birthMonth
    ? Array.from({ length: getMaxDays(birthYear, birthMonth) }, (_, i) => i + 1)
    : []

  const handleStart = () => {
    if (!gender || !birthYear || !birthMonth || !birthDay) {
      alert('请填写完整信息')
      return
    }
    const fullDate = `${birthYear}-${birthMonth.toString().padStart(2, '0')}-${birthDay.toString().padStart(2, '0')}`
    sessionStorage.setItem('userInfo', JSON.stringify({ gender, birthdate: fullDate }))
    router.push('/chat')
  }

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* 背景图片 */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/background.png)' }}
      />

      {/* 半透明遮罩 */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12">

        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-7xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F5E6C8] to-[#D4AF37] mb-4 drop-shadow-lg">
            重明天启
          </h1>
          <p className="text-[#F5F5DC]/60 text-xl md:text-2xl tracking-[0.3em] font-light">
            数字能量 · 命运密码
          </p>
        </div>

        {/* 头像 */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/30 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden
                        bg-gradient-to-br from-[#1a1025]/80 to-[#0d0a15]
                        backdrop-blur-xl border-4 border-[#D4AF37]/40
                        shadow-[0_0_40px_rgba(212,175,55,0.4)]">
            <img
              src="/grandma.png"
              alt="重明奶奶"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -inset-4 border border-[#D4AF37]/30 rounded-full animate-spin"
               style={{ animationDuration: '20s' }}/>
          <div className="absolute -inset-8 border-2 border-dashed border-[#D4AF37]/15 rounded-full animate-spin"
               style={{ animationDuration: '30s', animationDirection: 'reverse' }}/>
        </div>

        {/* 引导语 */}
        <p className="text-center text-[#F5F5DC]/80 text-xl md:text-2xl mb-14 px-6 font-light italic">
          "孩子，让奶奶看看你的生命数字..."
        </p>

        {/* 表单区域 */}
        <div className="w-full max-w-md">
          <div className="relative bg-white/[0.05] backdrop-blur-2xl
                        rounded-3xl border border-white/[0.1]
                        shadow-[0_8px_40px_rgba(0,0,0,0.4)]
                        p-10 space-y-10">

            <div>
              <label className="block text-[#D4AF37]/90 text-lg mb-5 font-medium tracking-wide">
                你的性别
              </label>
              <div className="grid grid-cols-2 gap-5">
                <button
                  onClick={() => setGender('male')}
                  className={`py-5 px-6 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center gap-3 ${
                    gender === 'male'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/25 shadow-[0_0_25px_rgba(212,175,55,0.4)]'
                      : 'border-white/15 bg-white/[0.03] hover:border-white/25'
                  }`}
                >
                  <span className="text-3xl">👨</span>
                  <span className="text-[#F5F5DC] text-lg font-medium">男孩</span>
                </button>
                <button
                  onClick={() => setGender('female')}
                  className={`py-5 px-6 rounded-2xl border-2 transition-all duration-300 flex items-center justify-center gap-3 ${
                    gender === 'female'
                      ? 'border-[#D4AF37] bg-[#D4AF37]/25 shadow-[0_0_25px_rgba(212,175,55,0.4)]'
                      : 'border-white/15 bg-white/[0.03] hover:border-white/25'
                  }`}
                >
                  <span className="text-3xl">👩</span>
                  <span className="text-[#F5F5DC] text-lg font-medium">女孩</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[#D4AF37]/90 text-lg mb-5 font-medium tracking-wide">
                出生日期
              </label>

              {/* 年份选择 */}
              <div className="mb-4">
                <select
                  value={birthYear || ''}
                  onChange={(e) => {
                    setBirthYear(e.target.value ? parseInt(e.target.value) : null)
                    setBirthDay(null)
                  }}
                  className="w-full py-4 px-4 rounded-2xl bg-white/[0.06] border border-white/15
                           text-[#F5F5DC] text-lg text-center
                           focus:outline-none focus:border-[#D4AF37]/60 focus:bg-white/[0.1]
                           transition-all duration-300 cursor-pointer
                           appearance-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23F5F5DC'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                    backgroundSize: '1.5rem'
                  }}
                >
                  <option value="" className="bg-[#1a1025]">选择年份</option>
                  {years.map(year => (
                    <option key={year} value={year} className="bg-[#1a1025]">{year}年</option>
                  ))}
                </select>
              </div>

              {/* 月份选择 */}
              <div className="grid grid-cols-6 gap-2 mb-4">
                {months.map(month => (
                  <button
                    key={month}
                    onClick={() => {
                      setBirthMonth(month)
                      setBirthDay(null)
                    }}
                    disabled={!birthYear}
                    className={`py-3 px-2 rounded-xl text-center transition-all duration-300 ${
                      birthMonth === month
                        ? 'bg-[#D4AF37] text-[#0d0a15] font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                        : birthYear
                          ? 'bg-white/[0.06] text-[#F5F5DC]/80 border border-white/10 hover:border-[#D4AF37]/40 hover:bg-white/[0.1]'
                          : 'bg-white/[0.03] text-[#F5F5DC]/30 cursor-not-allowed'
                    }`}
                  >
                    {month}
                  </button>
                ))}
              </div>

              {/* 日期选择 */}
              <div className="grid grid-cols-7 gap-2">
                {days.map(day => (
                  <button
                    key={day}
                    onClick={() => setBirthDay(day)}
                    className={`py-3 rounded-xl text-center transition-all duration-300 ${
                      birthDay === day
                        ? 'bg-[#D4AF37] text-[#0d0a15] font-bold shadow-[0_0_15px_rgba(212,175,55,0.4)]'
                        : 'bg-white/[0.06] text-[#F5F5DC]/80 border border-white/10 hover:border-[#D4AF37]/40 hover:bg-white/[0.1]'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>

              {!birthYear && (
                <p className="text-[#F5F5DC]/40 text-sm mt-4 text-center">请先选择年份</p>
              )}
              {birthYear && !birthMonth && (
                <p className="text-[#F5F5DC]/40 text-sm mt-4 text-center">再选择月份</p>
              )}
              {birthYear && birthMonth && !birthDay && (
                <p className="text-[#F5F5DC]/40 text-sm mt-4 text-center">最后选择日期</p>
              )}
            </div>

            <button
              onClick={handleStart}
              disabled={!gender || !birthYear || !birthMonth || !birthDay}
              className="w-full py-5 px-8 rounded-full
                         bg-gradient-to-r from-[#D4AF37] via-[#F5E6C8] to-[#D4AF37]
                         text-[#0d0a15] font-bold text-xl tracking-wide
                         shadow-[0_6px_25px_rgba(212,175,55,0.5)]
                         hover:shadow-[0_6px_35px_rgba(212,175,55,0.6)]
                         active:scale-[0.98]
                         transition-all duration-300
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              开始解读
            </button>
          </div>
        </div>

        {/* 底部装饰 */}
        <div className="flex items-center gap-4 mt-14">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/40"/>
          <span className="text-[#D4AF37]/50 text-sm tracking-widest">✦</span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/40"/>
        </div>
      </div>
    </main>
  )
}
