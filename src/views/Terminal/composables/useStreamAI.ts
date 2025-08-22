import { ref } from 'vue'
import type { AiRequest } from '@/api/command/types'
import { API_URL } from '@/api/command'

export function useStreamAI() {
  const isLoading = ref(false)
  const content = ref('')
  const error = ref<string | null>(null)

  async function startStream(options: AiRequest) {
    const url = import.meta.env.VITE_APP_BASE_API + API_URL.STREAM_AI
    isLoading.value = true
    content.value = ''
    error.value = null

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(options),
      })

      const reader = response.body!.getReader()
      const decoder = new TextDecoder('utf-8')

      let buffer = '' // 用来存放不完整的片段

      while (true) {
        const { value, done } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })

        // 按 SSE 的换行分割
        let parts = buffer.split('\n\n')

        // 最后一段可能是不完整的，留到下次
        buffer = parts.pop() || ''

        for (const part of parts) {
          if (part.startsWith('data: ')) {
            const data = part.slice(6)
            if (data === '[DONE]') {
              isLoading.value = false
              return
            }
            try {
              const json = JSON.parse(data)
              // ✅ 这里逐步拼接，每个 token 都会触发 UI 更新
              content.value += json.content
            } catch (e) {
              console.warn('解析失败:', part)
            }
          }
        }
      }
    } catch (err: any) {
      error.value = err.message || '请求出错'
      console.error('❌ 流式错误:', err)
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    content,
    error,
    startStream,
  }
}
