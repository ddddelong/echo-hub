<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useTerminalStore } from '@/stores'
import executeCommand from '@/views/Terminal/core/executor.ts'
import { v4 as uuid } from 'uuid'

interface Emits {
  (event: string): void // 通知父组件滚动到底部
}

// 子传父
const emit = defineEmits<Emits>()
const terminalStore = useTerminalStore()

// 命令表单值
const cmd = ref('')
// 输入命令的表单
const cmdInputRef = ref<HTMLInputElement>()
// 命令前的提示符
// const cmdPrompt = ref(terminalStore.cmdPrompt);
const cmdPrompt = computed(() => terminalStore.cmdPrompt)
// 是否在请求中
const isLoading = ref(false)
// 请求提示文字
// const loadingText = ref("加载中")
// 加载的点点点
const loadingDots = ref('')

// 处理命令提交
const handlerCmdSubmit = () => {
  // 开始加载
  isLoading.value = true

  // 执行命令并获取结果
  // const result = executeCommand(cmd.value, cmdPrompt.value)
  executeCommand(cmd.value, cmdPrompt.value)
    .then(result => {
      // 加载成功
      isLoading.value = false

      // 只有需要显示输出的命令才添加记录
      if (result.type !== 'none') {
        terminalStore.addCmdRecord({
          id: uuid(),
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

watch(cmd, () => {
  // 让输入框自动调整高度
  const el = cmdInputRef.value
  if (el) {
    el.style.height = 'auto'
    el.style.height = el.scrollHeight + 'px'
    // console.log(el.scrollHeight);
  }
})

// 加载动画
let timer: number | null = null
watch(
  isLoading,
  val => {
    if (timer) clearTimeout(timer)
    if (val) {
      // 通知父组件下滑
      emit('scrollToBottom')
      let i = 0
      timer = window.setInterval(() => {
        loadingDots.value = '.'.repeat(i)
        i = (i + 1) % 5
      }, 500)
    } else {
      loadingDots.value = ''
    }

    // 清理定时器
    return () => {
      if (timer) {
        clearInterval(timer)
        timer = null
      }
    }
  },
  {
    immediate: true,
  }
)
const loadingText = computed(() => `加载中${loadingDots.value}`)

onMounted(() => {
  cmdInputRef.value?.focus()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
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
