'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

type TabType = 'fortune' | 'personality' | 'love' | 'career' | 'health'

const tabs: { key: TabType; label: string }[] = [
  { key: 'fortune', label: '大运解析' },
  { key: 'personality', label: '性格天赋' },
  { key: 'love', label: '桃花运' },
  { key: 'career', label: '职场天赋' },
  { key: 'health', label: '健康建议' },
]

// 知识库数据
const personalityData: Record<number, {
  name: string
  symbol: string
  traits: string[]
  advantages: string[]
  limitations: string[]
  careers: string[]
  relationships: string
  fortunePeriods: { period: string; title: string; desc: string; advice: string }[]
  loveDesc: string
  loveAdvice: string
  careerStrengths: string
  careercautions: string
  healthTips: string
}> = {
  1: {
    name: '开创型人格',
    symbol: '皇',
    traits: ['领导力强', '独立自主', '勇于开创', '积极进取', '有决断力'],
    advantages: ['天生领导者', '充满创造力', '意志坚定', '勇往直前'],
    limitations: ['可能过于强势', '缺乏耐心', '有时冲动'],
    careers: ['创业', '管理', '销售', '政治', '演艺'],
    relationships: '需要独立空间，适合有独立精神的伴侣',
    fortunePeriods: [
      { period: '20-30岁', title: '奠基期', desc: '建立基础的时候，性格上会比较冲动和急于求成。事业刚开始，需要稳扎稳打，多学习新知识，培养耐心。', advice: '控制冲动情绪，多倾听他人建议' },
      { period: '30-45岁', title: '爆发期', desc: '领导能力和创造力开始充分展现。事业有突破性发展，财运上升，可能获得重要机会。', advice: '善用团队力量，学会授权' },
      { period: '45-60岁', title: '收获期', desc: '前半生的积累开始结出果实。应该享有成就和名誉，在领域内有一定影响力。', advice: '培养接班人，传承经验' },
    ],
    loveDesc: '你的命格天生具有领导魅力，在感情中也倾向于主导。热情直接，但有时会忽略对方的感受。',
    loveAdvice: '学会倾听和尊重对方的想法，感情需要双方共同经营，不要把所有精力都放在事业上。',
    careerStrengths: '领导力强、决策果断、执行力高、有创业精神',
    careercautions: '避免急躁、多倾听团队意见、控制控制欲',
    healthTips: '精力充沛但要注意不要过度消耗。建议多进行舒缓运动如太极、瑜伽，调节身心平衡。避免过度熬夜和辛辣饮食。',
  },
  2: {
    name: '协调型人格',
    symbol: '后',
    traits: ['善于沟通', '协调能力强', '温柔体贴', '注重合作', '第六感敏锐'],
    advantages: ['人际关系高手', '谈判专家', '艺术天赋', '直觉力强'],
    limitations: ['有时犹豫不决', '过于敏感', '容易妥协'],
    careers: ['外交', '公关', '咨询', '艺术', '教育'],
    relationships: '适合找互补型伴侣，需要学会表达自己的需求',
    fortunePeriods: [
      { period: '20-30岁', title: '摸索期', desc: '经历情感和人生方向的探索。可能在选择伴侣或事业方向上犹豫不决，需要勇敢尝试。', advice: '勇敢尝试，学会选择' },
      { period: '30-45岁', title: '成长期', desc: '协调能力和人际关系开始发挥优势。事业稳定上升，财运平稳增长，人脉资源丰富。', advice: '善用沟通能力，适度强势' },
      { period: '45-60岁', title: '圆融期', desc: '人生智慧达到高峰，处理各种关系得心应手。人际关系和谐，家庭和睦。', advice: '传承经验，帮助他人' },
    ],
    loveDesc: '你的命格温柔体贴，善解人意，在感情中善于照顾对方。但有时会过度迁就，失去自我。',
    loveAdvice: '学会表达自己的想法和需求，不要一味迁就。勇敢说出内心真实感受，这样才能获得真正的幸福。',
    careerStrengths: '沟通能力佳、人际关系好、谈判高手、艺术天赋',
    careercautions: '避免优柔寡断、学会拒绝、适度强势',
    healthTips: '心思细腻敏感，需要学会放松。建议多进行户外活动，如散步、爬山等。多与朋友交流，避免郁结于心。',
  },
  3: {
    name: '表达型人格',
    symbol: '人',
    traits: ['善于表达', '创意无限', '魅力四射', '社交能力强', '乐观积极'],
    advantages: ['沟通高手', '创意天才', '娱乐大众', '情绪感染力强'],
    limitations: ['注意力分散', '难以坚持', '过度在意他人看法'],
    careers: ['演艺', '媒体', '创意产业', '销售', '营销'],
    relationships: '需要新鲜感，魅力十足吸引人但有时三分钟热度',
    fortunePeriods: [
      { period: '20-30岁', title: '绽放期', desc: '才华开始展现，魅力四射，机会众多。社交活跃，朋友遍天下。', advice: '找到核心才华，专注发展' },
      { period: '30-45岁', title: '沉淀期', desc: '需要将才华转化为专业能力。财运有波动，需要谨慎理财。', advice: '专注一个方向，学会坚持' },
      { period: '45-60岁', title: '收获期', desc: '如果前期有所积累，可以享受成果。否则可能有些遗憾。', advice: '及早规划，未雨绸缪' },
    ],
    loveDesc: '你的命格充满魅力，社交能力强，感情生活丰富多彩。但有时过于在意表面，容易被新鲜感吸引。',
    loveAdvice: '学会深入了解一个人，不要只看表面。真正的感情需要时间来培养，坚持才能收获幸福。',
    careerStrengths: '创意无限、表达力佳、社交能力强、乐观积极',
    careercautions: '避免虎头蛇尾、专注一个领域、学会理财',
    healthTips: '活泼好动，但要避免过度消耗。保证充足睡眠，不要熬夜。多喝水，保护嗓子和呼吸道。',
  },
  4: {
    name: '务实型人格',
    symbol: '师',
    traits: ['脚踏实地', '勤劳可靠', '组织能力强', '注重细节', '稳定踏实'],
    advantages: ['执行能力强', '忠诚可靠', '管理能力', '数字敏感'],
    limitations: ['缺乏灵活性', '过于保守', '不善表达情感'],
    careers: ['财务', '管理', '技术', '工程', '制造业'],
    relationships: '重视家庭，忠诚可靠，是很好的伴侣选择',
    fortunePeriods: [
      { period: '20-30岁', title: '积累期', desc: '需要耐心积累，打好基础。财运来得慢但稳定，一步一个脚印。', advice: '勤奋学习，积累经验' },
      { period: '30-45岁', title: '发展期', desc: '努力开始得到回报，职位提升，财运稳定增长。成为团队中不可或缺的人才。', advice: '突破思维限制，学习新技能' },
      { period: '45-60岁', title: '稳固期', desc: '前半生的努力开始体现价值，地位稳固。获得同事和家人的尊重。', advice: '考虑多元化投资' },
    ],
    loveDesc: '你的命格稳重踏实，感情专一。一旦确定关系，会非常忠诚。但不善于表达浪漫，需要学会制造惊喜。',
    loveAdvice: '学会表达爱意，不要把感情藏在心里。适当的浪漫和惊喜能让感情更加甜蜜。',
    careerStrengths: '执行力强、忠诚可靠、注重细节、管理能力强',
    careercautions: '避免过于保守、学会变通、表达情感',
    healthTips: '勤劳肯干，但要注意休息。避免久坐，定期运动。建议进行一些有氧运动如跑步、游泳等。',
  },
  5: {
    name: '自由型人格',
    symbol: '魂',
    traits: ['热爱自由', '多才多艺', '适应力强', '好奇心旺盛', '独立思考'],
    advantages: ['学习能力强', '适应变化', '创新思维', '冒险精神'],
    limitations: ['缺乏耐心', '难以专注', '不稳定'],
    careers: ['旅游', '咨询', '媒体', '销售', '自由职业'],
    relationships: '需要空间，不喜欢被束缚，适合独立型的伴侣',
    fortunePeriods: [
      { period: '20-30岁', title: '探索期', desc: '经历各种尝试和变化，机会多但难以把握。好奇心旺盛，兴趣广泛。', advice: '多尝试，找到热爱' },
      { period: '30-45岁', title: '突破期', desc: '前期积累的经验开始发挥作用。财运有机会大幅增长。', advice: '专注热爱领域，深耕发展' },
      { period: '45-60岁', title: '自由期', desc: '如果找到正确方向，可以享受自由和成就。否则可能有些漂泊。', advice: '找准方向，落地生根' },
    ],
    loveDesc: '你的命格热爱自由，不喜欢被束缚。在感情中需要足够的空间，过度管控会让你想逃离。',
    loveAdvice: '找一个同样热爱自由、能给你空间的伴侣。学会在自由和责任之间找到平衡。',
    careerStrengths: '适应力强、学习快、创新思维、冒险精神',
    careercautions: '避免三分钟热度、学会专注、合理规划',
    healthTips: '活泼好动，喜欢新鲜事物。注意交通安全，避免冒险行为。多进行一些能让心情平静的活动。',
  },
  6: {
    name: '理想型人格',
    symbol: '爱',
    traits: ['责任心强', '重视家庭', '追求完美', '乐于助人', '富有爱心'],
    advantages: ['照顾他人', '解决问题', '艺术审美', '人际关系'],
    limitations: ['过度付出', '挑剔', '难以拒绝'],
    careers: ['教育', '医疗', '艺术', '公益', '服务行业'],
    relationships: '家庭为中心，是非常好的父母人选',
    fortunePeriods: [
      { period: '20-30岁', title: '学习期', desc: '重视情感和学习，容易为他人付出。可能在不知不觉中牺牲自己的利益。', advice: '平衡付出与成长' },
      { period: '30-45岁', title: '承担期', desc: '家庭和事业的担子加重，需要平衡多方需求。是人生最忙碌的阶段。', advice: '学会委托，分担压力' },
      { period: '45-60岁', title: '收获期', desc: '付出得到回报，家庭和睦。子女成长有成，家庭幸福美满。', advice: '开始为自己而活' },
    ],
    loveDesc: '你的命格充满爱心，在感情中会全心全意付出。但有时会过度操心，给对方压力。',
    loveAdvice: '学会放手，让对方成长。不要过度操心和管控，相信对方有能力照顾好自己。',
    careerStrengths: '责任心强、照顾他人、追求完美、艺术审美',
    careercautions: '避免过度付出、学会说不、接受不完美',
    healthTips: '操心太多，容易身心疲惫。建议学会放松，可以养花、冥想、做瑜伽等，让生活慢下来。',
  },
  7: {
    name: '分析型人格',
    symbol: '神',
    traits: ['逻辑思维强', '追求真理', '独立自主', '内敛深沉', '洞察力强'],
    advantages: ['分析能力', '科研能力', '专注深度', '判断准确'],
    limitations: ['社交能力弱', '过于理性', '情感表达不足'],
    careers: ['科研', '法律', '医学', '技术', '咨询'],
    relationships: '晚婚，倾向于精神层面的交流',
    fortunePeriods: [
      { period: '20-30岁', title: '求学期', desc: '专注学习和研究，可能不太擅长社交。享受独处的时光，沉迷于知识海洋。', advice: '深耕专业，同时学习社交' },
      { period: '30-45岁', title: '发展期', desc: '专业能力开始发挥作用，在科研或技术领域崭露头角。财运稳定上升。', advice: '尝试适度社交，打开心扉' },
      { period: '45-60岁', title: '成熟期', desc: '成为领域专家，获得尊重和稳定收入。智慧和经验都达到高峰。', advice: '平衡事业与家庭' },
    ],
    loveDesc: '你的命格内敛深沉，在感情中不善于表达。倾向于寻找精神契合的伴侣，但过程可能较长。',
    loveAdvice: '尝试主动一些，不要只等待。感情需要表达和行动，你的真诚需要让对方感受到。',
    careerStrengths: '逻辑思维强、专业深度、专注研究、判断准确',
    careercautions: '避免过于封闭、学会表达情感、增加社交',
    healthTips: '思虑较多，容易用脑过度。建议多进行户外运动，呼吸新鲜空气。多与朋友交流，避免过度独处。',
  },
  8: {
    name: '掌控型人格',
    symbol: '王',
    traits: ['领导力强', '目标导向', '自信果断', '执行力强', '权力欲望'],
    advantages: ['管理能力', '商业头脑', '决策能力', '影响力'],
    limitations: ['可能专治', '忽视他人感受', '过于追求成功'],
    careers: ['商业', '管理', '政治', '金融', '创业'],
    relationships: '需要掌控，在感情中也比较强势',
    fortunePeriods: [
      { period: '20-30岁', title: '准备期', desc: '积累经验和资源，为将来成功打基础。低调行事，暗中积蓄力量。', advice: '低调积累，不要锋芒太露' },
      { period: '30-45岁', title: '爆发期', desc: '领导能力和商业才能充分展现，事业的黄金期。可能获得权力和财富。', advice: '德才兼备，关注员工福祉' },
      { period: '45-60岁', title: '收获期', desc: '前半生的努力开花结果，获得权力和财富。在领域内有重要影响力。', advice: '回馈社会，承担社会责任' },
    ],
    loveDesc: '你的命格自信强势，在感情中也有主导欲。希望掌控局面，但要注意对方的感受。',
    loveAdvice: '学会尊重对方的想法和决定，不要所有事情都要掌控。感情是两个人的事，需要共同经营。',
    careerStrengths: '领导力强、决策果断、商业头脑、执行力高',
    careercautions: '避免刚愎自用、关注员工感受、平衡生活',
    healthTips: '工作狂人，要注意休息。长期高压力对身体不好。建议培养运动习惯，定期体检。',
  },
  9: {
    name: '智慧型人格',
    symbol: '道',
    traits: ['智慧圆满', '洞察力强', '博爱仁慈', '格局宏大', '精神领袖'],
    advantages: ['智慧高', '慈悲心', '格局大', '艺术天赋'],
    limitations: ['可能逃避现实', '难以落地', '过度理想化'],
    careers: ['艺术', '公益', '宗教', '咨询', '疗愈'],
    relationships: '精神优先，寻求灵魂契合的伴侣',
    fortunePeriods: [
      { period: '20-30岁', title: '觉醒期', desc: '经历人生观的重大转变，开始思考生命意义。可能经历一些挫折让你成长。', advice: '多读书，多思考，沉淀智慧' },
      { period: '30-45岁', title: '成长期', desc: '智慧和格局逐渐形成，在精神和专业领域都有发展。开始影响和帮助他人。', advice: '发挥天赋，帮助更多人' },
      { period: '45-60岁', title: '圆成期', desc: '智慧达到圆融，可以帮助和影响更多人。成为精神领袖或领域导师。', advice: '发挥影响力，传承智慧' },
    ],
    loveDesc: '你的命格追求精神契合，在感情中看重灵魂交流。不太在意物质，更在意精神层面的连接。',
    loveAdvice: '现实和理想需要平衡。找到一个既有精神共鸣，又能共同生活的人。',
    careerStrengths: '智慧高、格局大、艺术天赋、慈悲心',
    careercautions: '避免逃避现实、学会落地、接受不完美',
    healthTips: '精神追求高，但身体也需要照顾。不要过度沉迷精神世界，适当的运动和娱乐很重要。',
  },
}

export default function ReportPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<TabType>('fortune')
  const [userInfo, setUserInfo] = useState<{ gender: string; birthdate: string } | null>(null)
  const [mainNumber, setMainNumber] = useState<number | null>(null)

  useEffect(() => {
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
    }
  }, [])

  const data = mainNumber ? personalityData[mainNumber] : null

  return (
    <main className="min-h-screen relative">
      {/* 背景 */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#0d0a15] via-[#1a1025] to-[#2d1f3d]" />
      <div className="fixed inset-0 bg-gradient-radial opacity-30" />

      {/* 顶部导航 */}
      <header className="relative z-20 flex items-center justify-between px-5 py-4
                        backdrop-blur-xl border-b border-white/[0.05]">
        <button
          onClick={() => router.push('/chat')}
          className="flex items-center gap-2 text-[#F5F5DC]/60 hover:text-[#D4AF37] transition-colors text-lg"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="text-lg">返回对话</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-[#D4AF37]/60 text-xl">✦</span>
          <h1 className="text-xl font-medium text-[#D4AF37]">重明天启 分析报告</h1>
          <span className="text-[#D4AF37]/60 text-xl">✦</span>
        </div>

        <div className="w-24" />
      </header>

      {/* 内容区 */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-5 py-6 sm:py-8 pb-12">

        {/* 主命格大卡片 */}
        {data && (
          <div className="relative bg-white/[0.05] backdrop-blur-2xl rounded-3xl
                        border border-white/[0.1] shadow-[0_8px_40px_rgba(0,0,0,0.4)]
                        p-6 sm:p-10 mb-6 sm:mb-8 text-center">
            {/* 标签 */}
            <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2 bg-[#D4AF37]/15 rounded-full mb-4 sm:mb-6">
              <span className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
              <span className="text-[#D4AF37]/90 text-xs sm:text-sm font-medium">你的主命格</span>
            </div>

            {/* 数字 */}
            <div className="relative inline-block mb-4 sm:mb-6">
              <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full
                            bg-gradient-to-br from-[#D4AF37]/25 to-purple-500/15
                            border-2 border-[#D4AF37]/50
                            flex items-center justify-center
                            shadow-[0_0_40px_rgba(212,175,55,0.4)]">
                <span className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F5E6C8]">
                  {mainNumber}
                </span>
              </div>
              <span className="text-[#D4AF37]/60 text-xl sm:text-2xl absolute -right-6 sm:-right-8 top-1/2 -translate-y-1/2">号</span>
            </div>

            {/* 人格名称 */}
            <h2 className="text-2xl sm:text-3xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F5E6C8] mb-2">
              {data.name}
            </h2>
            <p className="text-[#F5F5DC]/50 text-base sm:text-lg mb-4 sm:mb-6">符号：{data.symbol} · {data.traits.slice(0, 3).join(' · ')}</p>

            {/* 简短描述 */}
            <p className="text-[#F5F5DC]/80 leading-relaxed text-sm sm:text-base max-w-md mx-auto">
              {data.advantages.slice(0, 3).join('，')}。{data.limitations.slice(0, 2).join('，')}。
            </p>
          </div>
        )}

        {/* Tab切换 */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5 sm:mb-6 -mx-1 px-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2.5 sm:px-5 sm:py-3 rounded-full text-sm sm:text-base whitespace-nowrap transition-all flex-shrink-0 ${
                activeTab === tab.key
                  ? 'bg-[#D4AF37] text-[#0d0a15] font-bold shadow-[0_4px_20px_rgba(212,175,55,0.4)]'
                  : 'bg-white/[0.05] text-[#F5F5DC]/60 border border-white/10 hover:border-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 内容 */}
        <div className="bg-white/[0.05] backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white/[0.1] p-5 sm:p-8 min-h-[350px] sm:min-h-[400px]">
          {activeTab === 'fortune' && data && <FortuneContent data={data} />}
          {activeTab === 'personality' && data && <PersonalityContent data={data} />}
          {activeTab === 'love' && data && <LoveContent data={data} />}
          {activeTab === 'career' && data && <CareerContent data={data} />}
          {activeTab === 'health' && data && <HealthContent data={data} />}
        </div>

        {/* 底部按钮 */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
          <button
            onClick={() => router.push('/chat')}
            className="flex-1 py-3 sm:py-4 px-6 rounded-full border-2 border-[#D4AF37]/40 text-[#D4AF37]
                       hover:bg-[#D4AF37]/10 transition-colors font-medium text-base sm:text-lg"
          >
            再聊一次
          </button>
          <button className="flex-1 py-3 sm:py-4 px-6 bg-[#D4AF37] text-[#0d0a15] rounded-full
                           shadow-[0_4px_20px_rgba(212,175,55,0.4)] hover:shadow-[0_4px_25px_rgba(212,175,55,0.5)]
                           transition-shadow font-bold text-base sm:text-lg flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            分享报告
          </button>
        </div>

        {/* 底部信息 */}
        {userInfo && (
          <p className="text-center text-[#F5F5DC]/40 text-sm mt-8">
            基于 {userInfo.gender === 'male' ? '男孩' : '女孩'} · {userInfo.birthdate} 的分析
          </p>
        )}

        <div className="flex justify-center mt-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/30"/>
            <span className="text-[#D4AF37]/30 text-sm">✦</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/30"/>
          </div>
        </div>
      </div>
    </main>
  )
}

function FortuneContent({ data }: { data: typeof personalityData[1] }) {
  return (
    <div className="space-y-5 sm:space-y-6">
      <h3 className="text-xl sm:text-2xl font-medium text-[#D4AF37] flex items-center gap-3">
        <span className="w-2 h-2 bg-[#D4AF37] rounded-full" />
        大运解析
      </h3>
      {data.fortunePeriods.map((item, index) => (
        <div key={index} className="relative bg-white/[0.03] rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
            <span className="text-[#D4AF37] font-bold text-base sm:text-lg">{item.period}</span>
            <span className="text-[#F5F5DC]/30 hidden sm:inline">·</span>
            <span className="text-[#F5E6C8] font-medium text-sm sm:text-base">{item.title}</span>
          </div>
          <p className="text-[#F5F5DC]/80 leading-relaxed text-sm mb-3 sm:mb-4">{item.desc}</p>
          <div className="flex items-start gap-2 bg-[#D4AF37]/10 rounded-xl p-3 sm:p-4">
            <span className="text-[#D4AF37] text-base sm:text-lg mt-0.5">💡</span>
            <p className="text-[#F5F5DC]/70 text-xs sm:text-sm">{item.advice}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function PersonalityContent({ data }: { data: typeof personalityData[1] }) {
  return (
    <div className="space-y-5 sm:space-y-6">
      <h3 className="text-xl sm:text-2xl font-medium text-[#D4AF37] flex items-center gap-3">
        <span className="w-2 h-2 bg-[#D4AF37] rounded-full" />
        性格天赋分析
      </h3>

      <div className="bg-white/[0.03] rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
        <h4 className="text-base sm:text-lg font-medium text-[#F5E6C8] mb-3 sm:mb-4 flex items-center gap-2">
          <span className="text-[#D4AF37]">✨</span> 性格特质
        </h4>
        <div className="flex flex-wrap gap-2">
          {data.traits.map((trait, index) => (
            <span key={index} className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#D4AF37]/15 rounded-full text-[#F5F5DC]/90 text-xs sm:text-sm">
              {trait}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white/[0.03] rounded-2xl p-4 sm:p-5 border border-white/[0.08]">
          <h4 className="text-base sm:text-lg font-medium text-green-400/80 mb-2 sm:mb-3 flex items-center gap-2">
            <span>💪</span> 优势
          </h4>
          <ul className="space-y-1.5 sm:space-y-2">
            {data.advantages.map((adv, index) => (
              <li key={index} className="text-[#F5F5DC]/80 text-xs sm:text-sm flex items-start gap-2">
                <span className="text-green-400 mt-0.5">✓</span>
                {adv}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white/[0.03] rounded-2xl p-4 sm:p-5 border border-white/[0.08]">
          <h4 className="text-base sm:text-lg font-medium text-amber-400/80 mb-2 sm:mb-3 flex items-center gap-2">
            <span>⚠️</span> 局限
          </h4>
          <ul className="space-y-1.5 sm:space-y-2">
            {data.limitations.map((lim, index) => (
              <li key={index} className="text-[#F5F5DC]/80 text-xs sm:text-sm flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">!</span>
                {lim}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white/[0.03] rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
        <h4 className="text-base sm:text-lg font-medium text-[#F5E6C8] mb-2 sm:mb-3 flex items-center gap-2">
          <span className="text-[#D4AF37]">💝</span> 人际关系
        </h4>
        <p className="text-[#F5F5DC]/80 leading-relaxed text-sm">{data.relationships}</p>
      </div>
    </div>
  )
}

function LoveContent({ data }: { data: typeof personalityData[1] }) {
  return (
    <div className="space-y-5 sm:space-y-6">
      <h3 className="text-xl sm:text-2xl font-medium text-[#D4AF37] flex items-center gap-3">
        <span className="w-2 h-2 bg-[#D4AF37] rounded-full" />
        桃花运解析
      </h3>

      <div className="bg-gradient-to-br from-[#D4AF37]/15 to-pink-500/10 rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/20">
        <p className="text-[#F5F5DC]/90 leading-relaxed text-base sm:text-lg mb-4 sm:mb-6">
          {data.loveDesc}
        </p>
        <div className="bg-white/[0.05] rounded-xl p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[#D4AF37] mb-2 sm:mb-3">
            <span className="text-lg sm:text-xl">💡</span>
            <span className="font-medium text-sm sm:text-base">奶奶建议</span>
          </div>
          <p className="text-[#F5F5DC]/80 leading-relaxed text-sm sm:text-base">
            {data.loveAdvice}
          </p>
        </div>
      </div>

      <div className="bg-white/[0.03] rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
        <h4 className="text-base sm:text-lg font-medium text-[#F5E6C8] mb-3 sm:mb-4">幸运配对建议</h4>
        <p className="text-[#F5F5DC]/80 text-sm leading-relaxed">
          {data.name.includes('协调') ? '与开创型(1号)或掌控型(8号)互补，适合找能带领你的伴侣。' :
           data.name.includes('开创') ? '与协调型(2号)或理想型(6号)互补，适合找温柔体贴的伴侣。' :
           data.name.includes('表达') ? '与务实型(4号)或智慧型(9号)互补，适合找稳重的伴侣。' :
           '缘分天定，保持开放的心态，真诚对待每一位有缘人。'}
        </p>
      </div>
    </div>
  )
}

function CareerContent({ data }: { data: typeof personalityData[1] }) {
  return (
    <div className="space-y-5 sm:space-y-6">
      <h3 className="text-xl sm:text-2xl font-medium text-[#D4AF37] flex items-center gap-3">
        <span className="w-2 h-2 bg-[#D4AF37] rounded-full" />
        职场天赋
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-green-500/10 rounded-2xl p-4 sm:p-5 border border-green-500/20">
          <h4 className="text-base sm:text-lg font-medium text-green-400/90 mb-2 sm:mb-3 flex items-center gap-2">
            <span>💪</span> 优势
          </h4>
          <p className="text-[#F5F5DC]/80 text-xs sm:text-sm">{data.careerStrengths}</p>
        </div>
        <div className="bg-amber-500/10 rounded-2xl p-4 sm:p-5 border border-amber-500/20">
          <h4 className="text-base sm:text-lg font-medium text-amber-400/90 mb-2 sm:mb-3 flex items-center gap-2">
            <span>⚠️</span> 注意
          </h4>
          <p className="text-[#F5F5DC]/80 text-xs sm:text-sm">{data.careercautions}</p>
        </div>
      </div>

      <div className="bg-white/[0.03] rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
        <h4 className="text-base sm:text-lg font-medium text-[#F5E6C8] mb-3 sm:mb-4 flex items-center gap-2">
          <span className="text-[#D4AF37]">🎯</span> 适合职业
        </h4>
        <div className="flex flex-wrap gap-2">
          {data.careers.map((career, index) => (
            <span key={index} className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#D4AF37]/15 rounded-full text-[#F5F5DC]/90 text-xs sm:text-sm">
              {career}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-[#D4AF37]/10 rounded-2xl p-5 sm:p-6 border border-[#D4AF37]/20">
        <div className="flex items-center gap-2 text-[#D4AF37] mb-2 sm:mb-3">
          <span className="text-lg sm:text-xl">💡</span>
          <span className="font-medium text-sm sm:text-base">职业发展建议</span>
        </div>
        <p className="text-[#F5F5DC]/80 leading-relaxed text-sm sm:text-base">
          发挥你的核心优势，在擅长的领域深耕。同时注意弥补短板，提升综合能力。职场中要学会与不同类型的人合作。
        </p>
      </div>
    </div>
  )
}

function HealthContent({ data }: { data: typeof personalityData[1] }) {
  return (
    <div className="space-y-5 sm:space-y-6">
      <h3 className="text-xl sm:text-2xl font-medium text-[#D4AF37] flex items-center gap-3">
        <span className="w-2 h-2 bg-[#D4AF37] rounded-full" />
        健康建议
      </h3>

      <div className="bg-emerald-500/10 rounded-2xl p-6 sm:p-8 border border-emerald-500/20">
        <p className="text-[#F5F5DC]/90 leading-relaxed text-base sm:text-lg">
          {data.healthTips}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white/[0.03] rounded-2xl p-4 sm:p-5 border border-white/[0.08]">
          <h4 className="text-base sm:text-lg font-medium text-emerald-400/80 mb-2 sm:mb-3 flex items-center gap-2">
            <span>🌙</span> 作息建议
          </h4>
          <ul className="space-y-1.5 sm:space-y-2 text-[#F5F5DC]/80 text-xs sm:text-sm">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400">•</span>
              {data.name.includes('开创') || data.name.includes('掌控') ? '避免熬夜，保证7-8小时睡眠' : '保持规律作息，早睡早起'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400">•</span>
              养成午休习惯
            </li>
          </ul>
        </div>
        <div className="bg-white/[0.03] rounded-2xl p-4 sm:p-5 border border-white/[0.08]">
          <h4 className="text-base sm:text-lg font-medium text-emerald-400/80 mb-2 sm:mb-3 flex items-center gap-2">
            <span>🏃</span> 运动建议
          </h4>
          <ul className="space-y-1.5 sm:space-y-2 text-[#F5F5DC]/80 text-xs sm:text-sm">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400">•</span>
              {data.name.includes('分析') || data.name.includes('智慧') ? '多进行户外运动' : '每周保持3-5次运动'}
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400">•</span>
              {data.name.includes('理想') || data.name.includes('协调') ? '瑜伽、太极等舒缓运动' : '有氧运动为主'}
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white/[0.03] rounded-2xl p-5 sm:p-6 border border-white/[0.08]">
        <h4 className="text-base sm:text-lg font-medium text-[#F5E6C8] mb-2 sm:mb-3 flex items-center gap-2">
          <span className="text-[#D4AF37]">🍵</span> 养生重点
        </h4>
        <p className="text-[#F5F5DC]/80 leading-relaxed text-sm sm:text-base">
          注意调理脾胃，饮食清淡。多喝温开水，避免过度辛辣和冰冷食物。保持心情愉快，情志养生同样重要。
        </p>
      </div>
    </div>
  )
}
