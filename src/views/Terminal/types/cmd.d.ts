// 命令对应输出结果的类型
export interface OutputType {
  type: "none" | "text" | "component" | "error";
  content?: undefined | string;
  cmdPrompt?: string;
}


// export type CommandHandler = (input: string, prompt: string, onMessage?, onError?)=> Promise<OutputType>
export type CommandHandler = (ctx: {
  input: string,
  prompt?: string,
  onMessage?: (msg: string) => void,
  onError?: (err: any) => void,
}) => Promise<OutputType>