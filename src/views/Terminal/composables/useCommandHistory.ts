// 实现更新历史记录索引
import { ref, watch } from 'vue'
import { useTerminalStore } from '@/stores'

/**
 * @param forceScrollToBottom 强制滑到底部的方法
 */
const useCommandHistory = (forceScrollToBottom: (() => void) | undefined) => {
  // 输入的表单命令值
  const cmd = ref('')
  // pinia仓库
  const terminalStore = useTerminalStore()
  // 当前历史记录的索引
  const currentHistoryIndex = ref(terminalStore.currentHistoryIndex)
  /**
   * 更新历史记录的索引，保证索引不会越界，最大到数组长度-1，最小到0
   * @param delta -1时向下检索（index--），+1时向上检索（index++）
   *
   */
  const updateHistoryIndex = (delta: number) => {
    // 滑到底部
    forceScrollToBottom?.()
    const len = terminalStore.cmdHistory.length
    // 没历史记录，滚
    if (len === 0) return
    // 外层 min 保证不大于 len - 1
    currentHistoryIndex.value = Math.min(
      // 如果 +1，肯定选到前者，如果 -1，也不会取到负数 --> 保证取不到负数
      Math.max(currentHistoryIndex.value + delta, 0),
      len - 1
    )
    // 更新cmd
    cmd.value = terminalStore.cmdHistory[currentHistoryIndex.value].cmd
  }

  // 每次输入后，即历史记录变化时，自动更新当前历史记录的索引
  watch(terminalStore.cmdHistory, () => {
    currentHistoryIndex.value = terminalStore.cmdHistory.length
  })

  return { updateHistoryIndex, cmd }
}

export { useCommandHistory }
