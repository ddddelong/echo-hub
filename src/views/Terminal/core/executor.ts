import { getHandler } from '@/views/Terminal/commands'
import type { OutputType } from '@/views/Terminal/types'

export default async function executeCommand(input: string, prompt: string): Promise<OutputType> {
  const [cmd] = input.trim().split(' ')

  const handler = getHandler(cmd)
  // const handler = commandHandlers[cmd]

  if (!handler) {
    return {
      type: 'error',
      content: '未知命令',
    }
  }
  return await handler({ input, prompt })
}
