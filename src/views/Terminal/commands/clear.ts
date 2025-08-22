import { useTerminalStore } from '@/stores'
import type { CommandHandler, OutputType } from '@/views/Terminal/types'

// 清理记录
const handlerClearCommand: CommandHandler = async function (): Promise<OutputType> {
  const terminalStore = useTerminalStore()

  terminalStore.clearCmdRecord()

  return {
    type: 'none',
    content: '成功清理记录',
  }
}

export default handlerClearCommand
