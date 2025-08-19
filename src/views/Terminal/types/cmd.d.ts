// 命令对应输出结果的类型
export interface OutputType {
  type: "none" | "text" | "component" | "error";
  content?: undefined | string;
  cmdPrompt?: string;
}


export type CommandHandler = (input: string, prompt: string)=> Promise<OutputType>
