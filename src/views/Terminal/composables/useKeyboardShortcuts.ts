import { onMounted, onUnmounted, type Ref } from 'vue'

interface ShortcutConfig {
  key: string
  ctrl?: boolean
  shift?: boolean
  alt?: boolean
  meta?: boolean // Cmd on Mac
  callback: (event: KeyboardEvent) => void
  description?: string
  preventDefault?: boolean
}

const useKeyboardShortcuts = (shortcuts: ShortcutConfig[], bindEl: Ref<HTMLElement | null>) => {
  // 检测所注册的快捷键是否按下
  function checkShortcut(event: KeyboardEvent, shortcut: ShortcutConfig) {
    const keyMatches = shortcut.key.toLowerCase() === event.key.toLowerCase()
    // 两个感叹号的作用是将 shortcuts.ctrl 转换为布尔类型，否则 undefined === false 返回的是 false！！！
    const ctrlKeyMatches = !!shortcut.ctrl === event.ctrlKey
    const shiftKeyMatches = !!shortcut.shift === event.shiftKey
    const altKeyMatches = !!shortcut.alt === event.altKey

    return keyMatches && ctrlKeyMatches && shiftKeyMatches && altKeyMatches
  }

  function handleKeyDown(event: KeyboardEvent) {
    // 遍历传入的配置注册快捷键
    shortcuts.forEach((config: ShortcutConfig) => {
      if (checkShortcut(event, config)) {
        if (config.preventDefault) {
          event.preventDefault()
        }
        config.callback(event)
      }
    })
  }

  onMounted(() => {
    const el = bindEl.value
    if (!el) return
    el.addEventListener('keydown', handleKeyDown)
  })

  onUnmounted(() => {
    const el = bindEl.value
    if (!el) return
    document.removeEventListener('keydown', handleKeyDown)
  })
}

// 常用的键值对照表
const KEY_NAMES = {
  // 方向键
  UP: 'ArrowUp',
  DOWN: 'ArrowDown',
  LEFT: 'ArrowLeft',
  RIGHT: 'ArrowRight',

  // 导航键
  HOME: 'Home',
  END: 'End',
  PAGE_UP: 'PageUp',
  PAGE_DOWN: 'PageDown',

  // 功能键
  ENTER: 'Enter',
  ESCAPE: 'Escape',
  TAB: 'Tab',
  SPACE: ' ',
  BACKSPACE: 'Backspace',
  DELETE: 'Delete',

  // 字母和数字直接用字符串
  // 'a', 'b', 'c', '1', '2', '3' 等
} as const

export { useKeyboardShortcuts, KEY_NAMES }
