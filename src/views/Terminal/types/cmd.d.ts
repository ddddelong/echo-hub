// 命令对应输出结果的类型
import type { StreamChunk } from '@/views/Terminal/types/ai'
import type { Ref } from 'vue'

export interface OutputType {
  type: "none" | "text" | "component" | "error" | "stream";
  content?: undefined | string | Ref<string>;
  cmdPrompt?: string;
}


// export type CommandHandler = (input: string, prompt: string, onMessage?, onError?)=> Promise<OutputType>
export type CommandHandler = (ctx: {
  input: string,
  prompt?: string,
  onMessage?: (chunk: StreamChunk) => void,
  onError?: (err: any) => void,
}) => Promise<OutputType>