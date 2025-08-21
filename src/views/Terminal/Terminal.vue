<script setup lang="ts">
import TerminalRecord from "@/views/Terminal/TerminalRecord.vue";
import TerminalInput from "@/views/Terminal/TerminalInput.vue";
import { provide, ref } from 'vue'

const containerRef = ref<HTMLDivElement | null>(null);

const scrollToBottom = () => {
  const el = containerRef.value;
  if (el) {
    el.scrollTop = el.scrollHeight;
  }
};

// 向子组件提供向下滑动的方法
provide("scrollToBottom", () => scrollToBottom())
</script>

<template>
  <div class="terminal" ref="containerRef">
    <terminal-record />
    <terminal-input @scrollToBottom="scrollToBottom" />
  </div>
</template>

<style scoped lang="scss">
//@import "@/views/Terminal/style/variables.scss";
@use "@/views/Terminal/style/variables.scss" as *;

.terminal {
  width: 100vw;
  height: 100vh;
  background: $terminal-bg-color;
  color: $terminal-text-color;
  padding: 24px;
  overflow-y: auto;
  font-family: "Fira Code", "Courier New", monospace;
  box-sizing: border-box; /* 防止 padding 把高度撑爆 */

  border-radius: 8px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.6);

  // 顶部标题栏
  position: relative;

  &::before {
    content: "";
    display: block;
    position: absolute;
    top: 8px;
    left: 16px;
    height: 12px;
    width: 12px;
    border-radius: 50%;
    background: #ff5f56; // 红
    box-shadow:
      20px 0 #ffbd2e,
      40px 0 #27c93f; // 黄 绿
  }
}

// 滚动条美化
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: $terminal-bg-color;
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 4px;

  &:hover {
    background: rgba(255, 255, 255, 0.4);
  }
}
</style>
