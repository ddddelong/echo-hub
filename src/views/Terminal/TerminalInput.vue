<script setup lang="ts">
import { computed, inject, nextTick, onMounted, ref, watch } from 'vue'
import { useTerminalStore } from '@/stores'
import executeCommand from '@/views/Terminal/core/executor.ts'
import { v4 as uuid } from 'uuid'
import {
  KEY_NAMES,
  useKeyboardShortcuts,
} from '@/views/Terminal/composables/useKeyboardShortcuts.ts'
import { useLoading } from '@/composables/useLoading.ts'

// 来自父组件的方法：强行滑到底部
const forceScrollToBottom = inject<() => void>('forceScrollToBottom')
interface Emits {
  (event: string): void // 通知父组件滚动到底部
}

// 子传父
const emit = defineEmits<Emits>()
const terminalStore = useTerminalStore()

// region 变量定义
// 命令表单值
const cmd = ref('')
// 输入命令的表单
const cmdInputRef = ref<HTMLInputElement | null>(null)
// 命令前的提示符
// const cmdPrompt = ref(terminalStore.cmdPrompt);
const cmdPrompt = computed(() => terminalStore.cmdPrompt)
// 是否在请求中
const isLoading = ref(false)
// endregion

// 处理命令提交
const handlerCmdSubmit = () => {
  // 开始加载
  isLoading.value = true

  const id = uuid()
  // 每次提交都命令历史保存记录 -- 非空才保存
  terminalStore.addCmdHistory({ id, time: new Date(), cmd: cmd.value })

  // 执行命令并获取结果
  // const result = executeCommand(cmd.value, cmdPrompt.value)
  executeCommand(cmd.value, cmdPrompt.value)
    .then(result => {
      // 加载成功
      isLoading.value = false

      // 只有需要显示输出的命令才添加记录
      if (result.type !== 'none') {
        terminalStore.addCmdRecord({
          id,
          cmd: cmd.value,
          cmdPrompt: cmdPrompt.value,
          result,
        })
      }

      nextTick(() => {
        const input = cmdInputRef.value
        if (input) {
          input.focus()
          // 清空表单
          // input.value = ""
          cmd.value = ''
          // 恢复高度
          input.style.height = '24px'
        }
        // 通知父组件滚动到底部
        emit('scrollToBottom')
      })
    })
    .catch(() => {
      isLoading.value = false
      nextTick(() => {
        const input = cmdInputRef.value
        if (input) {
          input.focus()
        }
      })
    })
}

// 兼容中文输入法：候选上屏时的Enter不触发提交
const onCmdEnter = (e: KeyboardEvent) => {
  if (e.isComposing) return
  handlerCmdSubmit()
}

// region 输入框自动伸缩
watch(cmd, async () => {
  // 等 dom 渲染完成再调整
  await nextTick()
  // 让输入框自动调整高度
  const el = cmdInputRef.value
  if (el) {
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'
    // console.log(el.scrollHeight);
  }
})
// endregion

// region 加载动画
// 加载动画
const { start, stop, text } = useLoading('加载中')
watch(
  isLoading,
  val => {
    if (val) {
      // 通知父组件下滑
      emit('scrollToBottom')
      // 开始加载
      start()
    } else {
      // 停止加载
      stop()
    }
  },
  {
    immediate: true,
  }
)
const loadingText = computed(() => text.value)

onMounted(() => {
  cmdInputRef.value?.focus()
})
// endregion

//  region 上下键切换历史命令
let currentHistoryIndex = ref(terminalStore.currentHistoryIndex)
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

useKeyboardShortcuts(
  [
    {
      key: KEY_NAMES.UP,
      preventDefault: true,
      callback: () => updateHistoryIndex(-1),
    },
    {
      key: KEY_NAMES.DOWN,
      preventDefault: true,
      callback: () => updateHistoryIndex(+1),
    },
  ],
  cmdInputRef
)

watch(terminalStore.cmdHistory, () => {
  currentHistoryIndex.value = terminalStore.cmdHistory.length
})
// endregion
</script>

<template>
  <div>
    <form @submit.prevent="handlerCmdSubmit" class="cmd-line">
      <div class="cmd-prompt">{{ cmdPrompt }}</div>
      <textarea
        id="cmd"
        v-model="cmd"
        ref="cmdInputRef"
        @keydown.enter.exact.prevent="onCmdEnter"
        spellcheck="false"
      />
    </form>
    <div class="loading" v-if="isLoading">
      {{ loadingText }}
    </div>
  </div>
</template>

<style scoped lang="scss">
//@import "./style/variables.scss";
@use '@/views/Terminal/style/variables.scss' as *;

.cmd-line {
  //display: flex;
  //align-items: center;
  //gap: 10px;
  font-size: 16px;
  line-height: 1.5;
  white-space: pre-wrap;
}

.cmd-prompt {
  color: $terminal-prompt-color;
  font-weight: bold;
}

.cmd {
  color: $terminal-cmd-color;
}

#cmd {
  background: transparent;
  color: #8be9fd; // 输入中的命令色（比输出亮）
  font-size: 16px;
  border: none;
  outline: none;
  box-shadow: none;
  width: 90vw;
  resize: none; // 禁止用户拉伸
  overflow: hidden; // 自动高度，不显示滚动条
  line-height: 20px;
  font-family: 'Fira Code', 'Courier New', monospace;

  caret-color: #50fa7b; // 光标绿色
  &::placeholder {
    color: rgba(255, 255, 255, 0.3);
  }
}

// 让 textarea 输入时自动根据内容高度增长
#cmd {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
