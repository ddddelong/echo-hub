import { requestAI } from '@/api/command'
import type { CommandHandler, OutputType } from '@/views/Terminal/types'
import { useStreamAI } from '@/views/Terminal/composables/useStreamAI.ts'

const handlerAICommand: CommandHandler = async function handlerAICommand({
  input,
  prompt,
}): Promise<OutputType> {
  const question = input.trim().slice(3) // 去掉ai2
  const res = await requestAI({
    question,
    username: 'admin',
    model: 'deepseek-chat',
    stream: false,
  })
  // console.log(res)

  if (res.data.success) {
    return {
      type: 'text',
      content: res.data.data?.answer,
    }
    // return res.data.data?.answer
  }

  return {
    type: 'text',
    content: '请求失败，请稍后尝试',
  }
}

const handlerStreamAI: CommandHandler = async ({ input, prompt }) => {
  const question = input.trim().slice(3)
  const { startStream, content } = useStreamAI()
  startStream({
    question,
    model: 'deepseek-chat',
    stream: true,
    username: 'admin',
  })
  return {
    type: 'stream',
    content: content,
  }
}

export { handlerAICommand, handlerStreamAI }
