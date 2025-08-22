import request from '@/utils/request'
import type { AiRequest, Response, AiData } from '@/api/command/types'
import { API_URL } from '@/api/command/index.ts'

// 非流式请求
export async function requestAI(data: AiRequest) {
  return request.post<Response<AiData>>(
    // '/ai/non-stream',
    API_URL.NON_STREAM_AI,
    data,
    {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 120000,
    }
  )
}
