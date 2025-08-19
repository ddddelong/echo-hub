<script setup lang="ts">
import { useTerminalStore } from '@/stores'
import { computed } from 'vue'
import MarkdownDisplay from '@/components/MarkdownDisplay.vue'

// 传入cmd，返回一个输出组件
const props = defineProps<{
  index: number   // 命令记录的索引 cmdRecord
}>()

const terminalStore = useTerminalStore()
const cmdRecord = terminalStore.cmdRecord

// 直接从保存的结果中获取输出内容
const cmdResult = computed(() => cmdRecord[props.index]?.result)

// 根据结果类型设置显示内容
const displayContent = computed(() => {
  const result = cmdResult.value
  if (!result) return ''
  
  switch (result.type) {
    case 'error':
    case 'text':
      return result.content || ''
    case 'none':
    case 'component':
    default:
      return ''
  }
})

</script>

<template>
  <div class="result">
    <markdown-display :md-content="displayContent" />
  </div>
</template>

<style scoped lang="scss">

</style>