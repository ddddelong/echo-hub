import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import type { CmdHistory, CmdRecord } from '@/views/Terminal/types'
import { parseCommand } from '@/views/Terminal/core/parse.ts'

export default defineStore(
  'terminal',
  () => {
    // 命令记录
    const cmdRecord = reactive<CmdRecord[]>([])
    // 命令提示符
    const cmdPrompt = ref('[local]$ /')
    // ai对话记录，clear时不被清理
    const aiRecord = ref<any>([])
    // 命令历史记录
    const cmdHistory = reactive<CmdHistory[]>([])
    // 查找历史命令--当前索引
    const currentHistoryIndex = ref(cmdHistory.length - 1)

    // 添加记录
    const addCmdRecord = (record: CmdRecord) => {
      // @ts-ignore
      cmdRecord.push(record)
      // console.log(record.cmd)
      // if (record.cmd.trim().startsWith('ai') || record.cmd.trim().startsWith('ai2')) {
      const { name } = parseCommand(record.cmd)
      // console.log(record.cmd)
      if (name === 'ai' || name === 'ai2') {
        // console.log('add ai')
        aiRecord.value.push(record)
      }
    }

    // 清空记录
    const clearCmdRecord = () => {
      cmdRecord.splice(0, cmdRecord.length)
    }

    // 添加命令历史记录
    const addCmdHistory = (history: CmdHistory) => {
      if (!history.cmd) return
      cmdHistory.push(history)
    }

    return {
      cmdRecord,
      cmdPrompt,
      addCmdRecord,
      clearCmdRecord,
      aiRecord,
      // 执行的命令历史记录相关
      cmdHistory,
      addCmdHistory,
      currentHistoryIndex,
    }
  },
  {
    persist: {
      pick: ['aiRecord'],
    },
  }
)
