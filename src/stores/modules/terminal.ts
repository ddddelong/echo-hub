import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import type { CmdRecord } from '@/views/Terminal/types'

export default defineStore(
  'terminal',
  () => {
    // 命令记录
    const cmdRecord = reactive<CmdRecord[]>([])
    // 命令提示符
    const cmdPrompt = ref("[local]$ /")

    // 添加记录
    const addCmdRecord = (record: CmdRecord) => {
      // @ts-ignore
      cmdRecord.push(record)
    }

    // 清空记录
    const clearCmdRecord = () => {
      cmdRecord.splice(0, cmdRecord.length)
    }

    return {
      cmdRecord,
      cmdPrompt,
      addCmdRecord,
      clearCmdRecord
    }
  },
  {
    // persist: true, // 启用持久化插件
  },
)
