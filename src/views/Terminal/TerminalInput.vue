<script setup lang="ts">
import { nextTick, onMounted, ref, toRaw, watch } from "vue";
import { v4 as uuid } from "uuid";
import { useTerminalStore } from "@/stores";

interface Emits {
  (event: string): void; // 通知父组件滚动到底部
}

// 子传父
const emit = defineEmits<Emits>();
const terminalStore = useTerminalStore();

// 命令表单值
const cmd = ref("");
// 输入命令的表单
const cmdInputRef = ref<HTMLInputElement>();
// 命令前的提示符
const cmdPrompt = ref<string>("[local]$ ");
// 处理命令提交
const handlerCmdSubmit = () => {
  if (cmd.value.trim() === "clear") {
    terminalStore.cmdRecord.length = 0;
  } else if (cmd.value.trim() === "hello") {
    terminalStore.addCmdRecord({
      id: uuid(),
      cmd: cmd.value,
      output: "hello ~",
      cmdPrompt: toRaw(cmdPrompt).value,
    });
  } else if (cmd.value.trim().split(" ")[0] === "cd") {
    cmdPrompt.value += "/" + cmd.value.trim().split(" ")[1];
  } else {
    terminalStore.addCmdRecord({
      id: uuid(),
      cmd: cmd.value,
      output: "哈哈哈",
      cmdPrompt: toRaw(cmdPrompt).value,
    });
  }

  nextTick(() => {
    const input = cmdInputRef.value;
    if (input) {
      input.focus();
      // 清空表单
      // input.value = ""
      cmd.value = "";
      // 恢复高度
      input.style.height = "24px";
    }
    // 通知父组件滚动到底部
    emit("scrollToBottom");
  });
};

// 兼容中文输入法：候选上屏时的Enter不触发提交
const onCmdEnter = (e: KeyboardEvent) => {
  if (e.isComposing) return;
  handlerCmdSubmit();
};

watch(cmd, () => {
  // 让输入框自动调整高度
  const el = cmdInputRef.value;
  if (el) {
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
    console.log(el.scrollHeight);
  }
});

onMounted(() => {
  cmdInputRef.value?.focus();
});
</script>

<template>
  <form @submit.prevent="handlerCmdSubmit" class="cmd-line">
    <div class="cmd-prompt">{{ cmdPrompt }}</div>
    <textarea
      id="cmd"
      v-model="cmd"
      ref="cmdInputRef"
      @keydown.enter.exact.prevent="onCmdEnter"
    />
  </form>
</template>

<style scoped lang="scss">
//@import "./style/variables.scss";
@use "@/views/Terminal/style/variables.scss" as *;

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
  font-family: "Fira Code", "Courier New", monospace;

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
