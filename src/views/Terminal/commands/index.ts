import handlerCdCommand from '@/views/Terminal/commands/cd.ts'
import { handlerAICommand, handlerStreamAI } from '@/views/Terminal/commands/ai.ts'
import handlerClearCommand from '@/views/Terminal/commands/clear.ts'
import type { CommandHandler } from '@/views/Terminal/types'

// 用对象收集处理函数
const handlers: Record<string, CommandHandler> = {
  cd: handlerCdCommand,
  ai2: handlerAICommand,
  ai: handlerStreamAI,
  // clear和cls都匹配清空
  clear: handlerClearCommand,
  cls: handlerClearCommand,
}

// 转成 Map
const commandHandlerMap = new Map<string, CommandHandler>(Object.entries(handlers))

const getHandler = (command: string) => commandHandlerMap.get(command)

export { getHandler, commandHandlerMap }
