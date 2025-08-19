export interface AiRequest {
  username: string;
  question: string;
  model: 'deepseek-chat' | 'deepseek-reasoner';
  stream: boolean;
}

export interface Response<T> {
  code: number;
  message: string;
  data: T | null
  success: boolean;
  stream: boolean;
}

export interface AiData {
  answer: string;
  username: string;
}