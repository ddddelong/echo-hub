// api/ai.ts
import request from '@/utils/request'
import { streamRequest, type StreamChunk } from '@/utils/streamRequest'
import type { AiRequest, Response, AiData } from '@/api/command/types'

// 非流式请求
export async function requestAI(data: AiRequest) {
  return request.post<Response<AiData>>(
    // '/ai/non-stream',
    "/ai",
    data,
    {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 120000,
    }
  )
}

// 流式请求
export async function requestAIStream(
  data: AiRequest,
  onMessage: (chunk: StreamChunk) => void,
  onError?: (error: any) => void
) {
  return streamRequest.requestStream(
    `${import.meta.env.VITE_APP_BASE_API}/ai/structured-stream`,
    data,
    onMessage,
    onError
  )
}

// 取消流式请求
export function cancelAIStream() {
  streamRequest.cancel()
}