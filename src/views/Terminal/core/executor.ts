import { getHandler } from '@/views/Terminal/commands'
import type { OutputType } from '@/views/Terminal/types'
import { parseCommand } from '@/views/Terminal/core/parse.ts'

export default async function executeCommand(input: string, prompt: string): Promise<OutputType> {
  // const [cmd] = input.trim().split(' ')
  const { name } = parseCommand(input)

  const handler = getHandler(name)
  // const handler = commandHandlers[cmd]

  if (!handler) {
    return {
      type: 'error',
      content: '未知命令',
    }
  }
  return await handler({ input, prompt })
}
