<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import Prism from 'prismjs'
import { Marked } from 'marked'
import { markedHighlight } from 'marked-highlight'

const props = defineProps<{
  mdContent: string
}>()

const containerRef = ref<HTMLDivElement | null>(null)

const marked = new Marked(
  {
    breaks: true, // 允许 GFM 换行
    gfm: true, // GitHub flavored markdown
  },
  markedHighlight({
    highlight(code: string, lang: string, info: string) {
      if (lang && Prism.languages[lang]) {
        try {
          return Prism.highlight(code, Prism.languages[lang], lang)
        } catch (err) {
          console.error(err)
          console.log(info)
          return code
        }
      }
      return code
    },
  })
)
const renderedHtml = ref('')

watch(
  () => props.mdContent,
  async newVal => {
    // 每次完整解析
    renderedHtml.value = await marked.parse(newVal)

    // 等 DOM 更新后再异步高亮，避免卡顿
    await nextTick()
    if (!containerRef.value) return
    Prism.highlightAllUnder(containerRef.value)
  },
  {
    immediate: true,
    flush: 'post', // 确保再dom更新后执行
  }
)
// const renderedHtml = computed(() => md.render(props.mdContent))
</script>

<template>
  <div ref="containerRef" class="markdown-output" v-html="renderedHtml" />
</template>

<style lang="scss" scoped>
.markdown-output {
  background-color: #282c34;
  color: #f8f8f2;
  //font-family: 'Fira Mono', 'Source Code Pro', monospace;
  padding: 1rem;
  border-radius: 8px;
  line-height: 1.5;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  overflow-x: auto;
  max-width: 100%;

  // 标题样式
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: #50fa7b;
    margin: 1em 0 0.5em 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding-bottom: 0.2em;

    &::before {
      content: '# ';
      color: #f1fa8c;
    }
  }

  h1 {
    font-size: 1.6em;

    &::before {
      content: '# ';
    }
  }

  h2 {
    font-size: 1.4em;

    &::before {
      content: '## ';
    }
  }

  h3 {
    font-size: 1.2em;

    &::before {
      content: '### ';
    }
  }

  // 段落
  p {
    margin: 0.5em 0;
    color: #f8f8f2;

    &::before {
      content: '> ';
      color: #f1fa8c;
      opacity: 0.7;
    }
  }

  // 列表
  ul,
  ol {
    padding-left: 1.5em;
    margin: 0.5em 0;

    li {
      margin: 0.3em 0;
      position: relative;

      &::marker {
        color: #8be9fd;
      }
    }
  }

  ul {
    list-style-type: none;

    li::before {
      content: '•';
      color: #50fa7b;
      position: absolute;
      left: -1.2em;
      font-size: 1em;
    }
  }

  // 代码块
  pre {
    background: rgba(0, 0, 0, 0.25) !important;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    padding: 0.8em;
    margin: 1em 0;
    overflow-x: auto;
    position: relative;

    &::before {
      content: '$';
      position: absolute;
      top: 0.5em;
      left: 0.5em;
      color: #50fa7b;
      font-weight: bold;
    }

    code {
      padding-left: 1.2em !important;
      background: transparent !important;
      font-family: inherit;
    }
  }

  // 行内代码
  code:not(pre code) {
    background: rgba(0, 0, 0, 0.25);
    color: #8be9fd;
    padding: 0.15em 0.3em;
    border-radius: 3px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  // 链接
  a {
    color: #8be9fd;
    text-decoration: underline dotted;

    &:hover {
      color: #50fa7b;
      text-decoration: underline;
    }

    &::before {
      content: '[';
      color: #f1fa8c;
    }

    &::after {
      content: ']';
      color: #f1fa8c;
    }
  }

  // 引用
  blockquote {
    border-left: 3px solid #50fa7b;
    padding: 0.4em 0.8em;
    margin: 0.8em 0;
    background: rgba(0, 0, 0, 0.15);
    color: #f1fa8c;

    p::before {
      content: '| ';
      color: #50fa7b;
    }
  }

  // 表格
  table {
    width: 100%;
    border-collapse: collapse;
    margin: 1em 0;
    border: 1px solid rgba(255, 255, 255, 0.1);

    th,
    td {
      padding: 0.5em;
      border: 1px solid rgba(255, 255, 255, 0.1);
    }

    th {
      background-color: rgba(0, 0, 0, 0.25);
      color: #50fa7b;
      text-align: left;
    }

    tr:nth-child(even) {
      background-color: rgba(0, 0, 0, 0.1);
    }
  }

  // 水平线
  hr {
    border: none;
    height: 1px;
    background: linear-gradient(90deg, transparent, #50fa7b, transparent);
    margin: 1em 0;
  }

  // 键盘快捷键
  kbd {
    background-color: rgba(0, 0, 0, 0.25);
    color: #8be9fd;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 3px;
    padding: 0.1em 0.3em;
    font-family: inherit;
    box-shadow: 0 1px 0 rgba(0, 0, 0, 0.2);
  }
}
</style>
