import { onMounted, onUnmounted, ref, type Ref } from 'vue'

// 用户滚动时会停止自动滚动，但当用户回到底部，会恢复自动滚动功能。
const useScrollControl = (elRef: Ref<HTMLElement | null>) => {
  // 回到底部停留时间，超时就恢复自动滑动，单位：毫秒
  const waitTime = 500
  // 恢复自动滚动的定时器
  let scrollTimeout: number | null = null
  // 是否自动滑动
  const autoScroll = ref(true)
  // 检查是否接近底部的阈值
  const bottomThreshold = 50 // 阈值越高越容易触发自动滚动

  // 检查是否接近底部
  const isNearBottom = (el: HTMLElement) => {
    const { scrollTop, scrollHeight, clientHeight } = el
    return scrollHeight - scrollTop - clientHeight <= bottomThreshold
  }

  // 滑动到底部
  const scrollToBottom = () => {
    const el = elRef.value
    if (el && autoScroll.value) {
      el.scrollTop = el.scrollHeight
    }
  }

  // 强制滑到底部
  function forceScrollToBottom() {
    const el = elRef.value
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  }
  // 处理用户滑动行为
  function handlerUserScroll() {
    const el = elRef.value
    if (!el) return

    // 如果回到底部，稍等片刻如果没有再次滑动，恢复自动滚动
    if (isNearBottom(el)) {
      if (scrollTimeout) {
        clearTimeout(scrollTimeout)
        scrollTimeout = null
      }
      scrollTimeout = setTimeout(() => {
        // 再次确认
        if (el && isNearBottom(el)) {
          // 恢复自动滑动
          autoScroll.value = true
        }
      }, waitTime)
      return
    }

    // 能执行到这肯定没到底部
    if (scrollTimeout) {
      clearTimeout(scrollTimeout)
      scrollTimeout = null
    }

    // 其他情况默认停止自动滚动
    autoScroll.value = false
  }

  onMounted(() => {
    const el = elRef.value
    if (el) {
      // 监听滚动事件
      el.addEventListener('scroll', handlerUserScroll, { passive: true })

      // 监听鼠标滚轮事件
      el.addEventListener(
        'wheel',
        () => {
          // 这时应该马上停止自动滚动，具体逻辑在 scroll 事件处理里面已经有了
          if (scrollTimeout) {
            clearTimeout(scrollTimeout)
            scrollTimeout = null
          }
        },
        { passive: true }
      )

      // 监听触摸事件
      el.addEventListener(
        'touchstart',
        () => {
          if (scrollTimeout) {
            clearTimeout(scrollTimeout)
            scrollTimeout = null
          }
        },
        { passive: true }
      )
    }
  })

  onUnmounted(() => {
    const el = elRef.value
    if (el) {
      el.removeEventListener('scroll', handlerUserScroll)
      el.removeEventListener('wheel', handlerUserScroll)
      el.removeEventListener('touchstart', handlerUserScroll)
    }
    if (scrollTimeout) {
      clearTimeout(scrollTimeout)
      scrollTimeout = null
    }
  })

  return { scrollToBottom, forceScrollToBottom, autoScroll }
}

export default useScrollControl
