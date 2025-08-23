import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import type { CmdRecord } from '@/views/Terminal/types'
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

    return {
      cmdRecord,
      cmdPrompt,
      addCmdRecord,
      clearCmdRecord,
      aiRecord,
    }
  },
  {
    persist: {
      pick: ['aiRecord'],
    },
  }
)
