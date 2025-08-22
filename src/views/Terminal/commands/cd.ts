import { useTerminalStore } from '@/stores'
import type { CommandHandler, OutputType } from '@/views/Terminal/types'

const handlerCdCommand: CommandHandler = async function ({ input }): Promise<OutputType> {
  const terminalStore = useTerminalStore()
  const len = terminalStore.cmdRecord.length
  const dir = input.trim().split(' ')[1]
  // 无论有没有记录都应该直接修改cmdPrompt！！！！
  // 否则就是没有记录，直接改cmdPrompt
  terminalStore.cmdPrompt += `${dir}/`
  // console.log(terminalStore.cmdPrompt)
  return {
    type: 'none',
    content: 'cd',
    cmdPrompt: terminalStore.cmdPrompt,
  }
}

export default handlerCdCommand
