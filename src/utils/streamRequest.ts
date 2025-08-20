// utils/streamRequest.ts
import { ElMessage } from 'element-plus'

export interface StreamChunk {
  content: string
  full_response?: string
  completed?: boolean
  error?: string
}

export class StreamRequest {
  private controller: AbortController | null = null

  // 发送流式请求
  async requestStream(
    url: string,
    data: any,
    onMessage: (chunk: StreamChunk) => void,
    onError?: (error: any) => void
  ): Promise<void> {
    // 取消之前的请求（如果有）
    this.cancel()

    // 创建新的 AbortController 用于取消请求
    this.controller = new AbortController()

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // 如果需要认证，添加认证头
          // 'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(data),
        signal: this.controller.signal
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      // 创建读取器
      const reader = response.body?.getReader()
      if (!reader) {
        throw new Error('ReadableStream not supported')
      }

      const decoder = new TextDecoder()
      let buffer = ''

      // 读取流数据
      while (true) {
        const { value, done } = await reader.read()

        if (done) {
          break
        }

        // 解码数据
        buffer += decoder.decode(value, { stream: true })

        // 处理 SSE 格式 (data: {...}\n\n)
        const lines = buffer.split('\n')
        buffer = lines.pop() || '' // 保留未完成的行

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6) // 去掉 "data: " 前缀

            if (dataStr === '[DONE]') {
              // 流结束
              onMessage({ content: '', completed: true })
              break
            }

            try {
              const data = JSON.parse(dataStr)
              onMessage(data)
            } catch (e) {
              console.error('解析 JSON 错误:', e, '原始数据:', dataStr)
            }
          }
        }
      }
    } catch (error: any) {
      if (error.name === 'AbortError') {
        console.log('请求已被取消')
      } else {
        console.error('请求错误:', error)
        onError?.(error)
        ElMessage({
          type: 'error',
          message: `请求失败: ${error.message || '未知错误'}`,
        })
      }
    } finally {
      this.controller = null
    }
  }

  // 取消当前请求
  cancel() {
    if (this.controller) {
      this.controller.abort()
      this.controller = null
    }
  }
}

// 创建全局实例
export const streamRequest = new StreamRequest()