import { defineStore } from 'pinia'
import { reactive } from 'vue'
import type { CmdRecord } from '@/views/Terminal/types'

export default defineStore(
  'terminal',
  () => {
    // 命令记录
    const cmdRecord = reactive<CmdRecord[]>([])

    // 添加记录
    const addCmdRecord = (record: CmdRecord) => {
      cmdRecord.push(record)
    }

    return {
      cmdRecord,
      addCmdRecord,
    }
  },
  {
    // persist: true, // 启用持久化插件
  },
)
