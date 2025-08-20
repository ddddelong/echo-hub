import { requestAI, requestAIStream } from '@/api/command'
import type { CommandHandler, OutputType } from '@/views/Terminal/types'

const handlerAICommand: CommandHandler = async function handlerAICommand({ input, prompt }): Promise<OutputType> {
  const question = input.trim().slice(2)   // 去掉ai
  const res = await requestAI({
    question,
    username: 'admin',
    model: 'deepseek-chat',
    stream: false
  })
  // console.log(res)

  if (res.data.success) {
    return {
      type: 'text',
      content: res.data.data?.answer
    }
    // return res.data.data?.answer
  }

  return {
    type: 'text',
    content: '请求失败，请稍后尝试'
  }
}

const handlerAICommandStream = async function(input: string, prompt: string, onMessage: any, onError: any) {
  const question = input.trim().slice(2)   // 去掉ai
  return requestAIStream({
    stream: true,
    username: 'admin',
    model: 'deepseek-chat',
    question
  }, onMessage, onError)
}

export {
  handlerAICommand,
  handlerAICommandStream
}