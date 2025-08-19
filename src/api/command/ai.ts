import request from '@/utils/request.ts'
import type { AiRequest, Response, AiData } from '@/api/command/types'

export async function requestAI(data: AiRequest) {
  return request.post<Response<AiData>>(
    '/ai',
    data, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 120000,
    })
}