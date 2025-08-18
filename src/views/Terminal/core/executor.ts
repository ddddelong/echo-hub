import commandHandlers from '@/views/Terminal/commands'
import type { OutputType } from '@/views/Terminal/types'

export default function executeCommand(input: string, prompt: string): OutputType {
  const [cmd] = input.trim().split(' ')

  const handler = commandHandlers[cmd]

  if (!handler) {
    return {
      type: 'error',
      content: '未知命令'
    }
  }
  return handler(input, prompt)
}