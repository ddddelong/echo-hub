import { ref, onUnmounted } from 'vue'

export function useLoading(loadingText: string) {
  const text = ref(loadingText)
  const dots = ref('')
  let timer: number | null = null

  function start() {
    if (timer) return // 避免重复启动
    let count = 0
    timer = window.setInterval(() => {
      count = (count % 3) + 1 // 1 → 2 → 3 → 1
      dots.value = '.'.repeat(count)
      text.value = loadingText + dots.value
    }, 500)
  }

  function stop() {
    if (timer) {
      clearInterval(timer)
      timer = null
    }
    text.value = loadingText
    dots.value = ''
  }

  onUnmounted(() => {
    stop()
  })

  return {
    text,
    start,
    stop,
  }
}
