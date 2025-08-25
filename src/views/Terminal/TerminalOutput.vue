<script setup lang="ts">
import { useTerminalStore } from '@/stores'
import { computed, inject, watch } from 'vue'
import MarkdownDisplay from '@/components/MarkdownDisplay.vue'
import { useLoading } from '@/composables/useLoading.ts'

// 注入通知Terminal组件向下滑动的方法
const notifyScroll = inject('scrollToBottom')

// 传入cmd，返回一个输出组件
const props = defineProps<{
  index: number // 命令记录的索引 cmdRecord
}>()

const terminalStore = useTerminalStore()
const cmdRecord = terminalStore.cmdRecord

// 直接从保存的结果中获取输出内容
const cmdResult = computed(() => cmdRecord[props.index]?.result)

// 加载中...
const { loadingText, stopLoading, startLoading } = useLoading('等会哦，马上就好了')
// 开始加载
startLoading()
// 根据结果类型设置显示内容
const displayContent = computed(() => {
  const result = cmdResult.value
  if (!result) return ''

  switch (result.type) {
    case 'text':
      return result.content || ''
    case 'error':
      return '胡闹！'
    case 'stream':
      if (result.content) {
        stopLoading()
        return result.content
      } else {
        return loadingText.value
      }
    case 'none':
    case 'component':
    default:
      return ''
  }
})

watch(displayContent, () => {
  if (typeof notifyScroll === 'function') {
    notifyScroll()
  }
})
</script>

<template>
  <div class="result">
    <markdown-display :md-content="displayContent" />
  </div>
</template>

<style scoped lang="scss"></style>
