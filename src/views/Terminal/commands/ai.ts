import { requestAI } from '@/api/command'
import type { CommandHandler, OutputType } from '@/views/Terminal/types'
import { useStreamAI } from '@/views/Terminal/composables/useStreamAI.ts'
import { parseCommand } from '@/views/Terminal/core/parse.ts'

const handlerAICommand: CommandHandler = async function handlerAICommand({
  input,
}): Promise<OutputType> {
  // const question = input.trim().slice(3) // 去掉ai2
  // 提取出问题
  const { rawInput } = parseCommand(input)

  // 问题为空不提交
  if (!rawInput) {
    return {
      type: 'error',
      content: '',
    }
  }

  const res = await requestAI({
    question: rawInput,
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

const handlerStreamAI: CommandHandler = async ({ input }) => {
  // const question = input.trim().slice(3)
  // 解析命令
  const { rawInput, flags } = parseCommand(input)
  const { startStream, content } = useStreamAI()
  let model: 'deepseek-chat' | 'deepseek-reasoner' = 'deepseek-chat'

  if (typeof flags.model === 'string') {
    if (flags.model === 'deepseek-chat' || flags.model === 'deepseek-reasoner') {
      model = flags.model
    }
  }

  // 没有问题不提交
  if (!rawInput) {
    return {
      type: 'error',
      content: '',
    }
  }

  startStream({
    question: rawInput,
    model: model,
    stream: true,
    username: 'admin',
  })
  return {
    type: 'stream',
    content: content,
  }
}

export { handlerAICommand, handlerStreamAI }
