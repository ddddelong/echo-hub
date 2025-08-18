import { useTerminalStore } from '@/stores'

const handlerCdCommand = function(input: string, _: string) {
  const terminalStore = useTerminalStore()
  const len = terminalStore.cmdRecord.length
  const dir = input.trim().split(' ')[1]

  if (len > 0) {
    terminalStore.cmdRecord[len - 1].cmdPrompt += `${dir}/`
  }

  // 否则就是没有记录，直接改cmdPrompt
  terminalStore.cmdPrompt += `${dir}/`
  console.log(terminalStore.cmdPrompt)

  return {
    type: 'none',
    content: 'cd',
    cmdPrompt: terminalStore.cmdPrompt
  }
}

export default handlerCdCommand