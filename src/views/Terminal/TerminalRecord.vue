<script setup lang="ts">
import { useTerminalStore } from "@/stores";
import TerminalOutput from '@/views/Terminal/TerminalOutput.vue'

const terminalStore = useTerminalStore();
</script>
<template>
  <div class="cmd-record">
    <div
      class="record"
      v-for="(record, index) in terminalStore.cmdRecord"
      :key="record.id"
    >
      <div class="cmd-line">
        <div class="cmd-prompt">{{ record.cmdPrompt }}</div>
        <span class="cmd">{{ record.cmd }}</span>
      </div>
      <div class="result">
        <terminal-output  :index="index"/>
<!--        {{ record.output }}-->
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use "@/views/Terminal/style/variables.scss" as *;

//@import "@/views/Terminal/style/variables.scss";
.cmd-record {
  margin-bottom: 12px;
}

.record {
  margin-bottom: 10px;
  animation: fadeIn 0.3s ease-in;
}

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

.result {
  color: $terminal-output-color;
  white-space: pre-wrap;
  word-break: break-word;
}

// 输出渐入
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
