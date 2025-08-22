import { useTerminalStore } from '@/stores'
import type { CommandHandler, OutputType } from '@/views/Terminal/types'
import { parseCommand } from '@/views/Terminal/core/parse.ts'

const handlerCdCommand: CommandHandler = async function ({ input }): Promise<OutputType> {
  const terminalStore = useTerminalStore()
  const { rawInput } = parseCommand(input)
  // const dir = input.trim().split(' ')[1]
  // 无论有没有记录都应该直接修改cmdPrompt！！！！
  // 否则就是没有记录，直接改cmdPrompt
  terminalStore.cmdPrompt += `${rawInput}/`
  // console.log(terminalStore.cmdPrompt)
  return {
    type: 'none',
    content: 'cd',
    cmdPrompt: terminalStore.cmdPrompt,
  }
}

export default handlerCdCommand
