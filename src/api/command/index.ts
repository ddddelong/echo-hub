import { requestAI } from '@/api/command/ai.ts'

export enum API_URL {
  STREAM_AI = "/ai/stream",
  NON_STREAM_AI = "/ai/non-stream",
}

export {
  requestAI,
}