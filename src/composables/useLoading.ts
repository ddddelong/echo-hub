import { ref, onUnmounted, watch, type Ref, readonly } from 'vue'

type UseLoadingOptions = {
  updateInterval?: number
  dotCount?: number
  onLoading?: () => void
  onUnLoading?: () => void
}

interface UseLoadingResult {
  loadingText: Ref<string>
  isLoading: Ref<boolean>
  startLoading: () => void
  stopLoading: () => void
}

type UseLoading = (text: string, option?: UseLoadingOptions) => UseLoadingResult

/**
 * 加载动画，isLoading 为 true 时 loadingText 动态变化，形如“加载中." --> "加载中..” --> "加载中..."
 * 调用 starLoading() 开始加载，stopLoading() 停止加载
 * 变化间隙默认是 500ms
 * @param text 加载时 ... 前面的文本
 * @param updateInterval 动画变化的间隙，单位为毫秒，默认为500ms
 * @param dotCount 点的个数，默认为3个
 * @param onLoading 正在加载时的逻辑，可选
 * @param onUnLoading 停止加载时的逻辑，可选
 *
 */
export const useLoading: UseLoading = (
  text,
  { updateInterval = 500, onLoading, onUnLoading, dotCount = 3 }: UseLoadingOptions = {}
) => {
  // 加载时展示的文本
  const loadingText = ref(text)
  const dots = ref('')
  // 是否正在加载，默认为false
  const isLoading = ref(false)
  let timer: number | null = null

  // 开始加载
  function startLoading() {
    isLoading.value = true
    if (timer) return // 避免重复启动
    let count = 0
    timer = window.setInterval(() => {
      count = (count % dotCount) + 1 // 1 → 2 → 3 → 1
      dots.value = '.'.repeat(count)
      loadingText.value = text + dots.value
    }, updateInterval)
    onLoading?.()
  }

  // 停止加载
  function stopLoading() {
    isLoading.value = false
    if (timer) {
      clearInterval(timer)
      timer = null
    }
    loadingText.value = text
    dots.value = ''
    onUnLoading?.()
  }

  // 开始监视加载状态
  watch(
    isLoading,
    val => {
      if (val) {
        // 正在加载
        startLoading()
        return
      }
      // 没有加载
      stopLoading()
    },
    { immediate: true }
  )

  onUnmounted(() => {
    stop()
  })

  return {
    loadingText,
    startLoading,
    stopLoading,
    isLoading: readonly(isLoading),
  }
}
