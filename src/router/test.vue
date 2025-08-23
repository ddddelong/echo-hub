<script setup lang="ts">
import { computed, ref } from 'vue'
import { Marked } from 'marked'
import { markedHighlight } from 'marked-highlight'
import Prism from 'prismjs'

const marked = new Marked(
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
const md = ref('')
const mdContent = computed(() => marked.parse(md.value))
// const mdContent = ref('')
const submit = () => {
  // md.value = marked.parser(md.value)
  // mdContent.value = marked.parse(md.value)
}
</script>

<template>
  <el-form @submit.prevent="submit">
    <textarea
      v-model="md"
      rows="20"
      cols="100"
      spellcheck="false"
      style="color: #50fa7b"
    ></textarea>
    <button type="submit">提交</button>
  </el-form>
  <el-card style="background-color: #2c3e50; width: 100vw; height: 1500px">
    <div v-html="mdContent"></div>
  </el-card>
</template>

<style scoped lang="scss"></style>
