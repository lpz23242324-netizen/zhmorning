import { NextRequest, NextResponse } from 'next/server'
import { buildSystemPrompt, calculateMainNumber, getPersonalityInfo } from '@/lib/knowledge'

const API_KEY = 'sk-cp-HRE7-jsOgyL-FzsjorpqlDdqQsR5iXzd0U98hj62JGU1TScC31a3ku1PuRH3PCOEMuASl5qc9P3Oy1UEKr9GhUuc5MpC4UBG8814G3q1QnPm-5e2GhQIvbs'
const API_URL = 'https://api.minimax.chat/v1/text/chatcompletion_v2'

export async function POST(request: NextRequest) {
  try {
    const { messages, userInfo } = await request.json()

    if (!userInfo?.birthdate) {
      return NextResponse.json({ error: '缺少用户信息' }, { status: 400 })
    }

    // 计算主命格
    const mainNumber = calculateMainNumber(userInfo.birthdate)

    // 构建系统提示
    const systemPrompt = buildSystemPrompt(mainNumber, userInfo.birthdate)

    // 转换消息格式
    const formattedMessages = messages.map((msg: any) => ({
      role: msg.role === 'ai' ? 'assistant' : 'user',
      content: msg.content
    }))

    // 调用MiniMax API
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: 'MiniMax-Text-01',
        messages: [
          { role: 'system', content: systemPrompt },
          ...formattedMessages
        ],
        max_tokens: 1024,
        temperature: 0.7
      })
    })

    const data = await response.json()

    // 提取AI回复
    let aiMessage = ''
    if (data.choices && data.choices[0]?.message?.content) {
      aiMessage = data.choices[0].message.content
    } else if (data.error?.message) {
      console.error('MiniMax API error:', data.error)
      aiMessage = '奶奶在想怎么回答你...'
    }

    if (!aiMessage) {
      aiMessage = '奶奶在想...'
    }

    return NextResponse.json({
      message: aiMessage,
      mainNumber,
      personality: getPersonalityInfo(mainNumber)
    })

  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json({
      error: '奶奶暂时没办法思考这个问题...',
      mainNumber: null,
      personality: null
    }, { status: 200 })
  }
}
