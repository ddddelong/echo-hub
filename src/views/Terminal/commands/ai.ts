import { requestAI } from '@/api/command'

export default async function handlerAICommand(input: string, prompt: string){
  const question = input.trim().slice(2)   // 去掉ai
  const res = await requestAI({
    question,
    username: 'admin',
    model: "deepseek-chat",
    stream: false
  })
  console.log(res)

  if (res.data.success){
    return res.data.data?.answer
  }

  return "请求失败，请稍后尝试"

    // .then(result => result.data)
    // .then(data =>{
    //   if(data.success) {
    //     return data.data?.answer
    //   }
    // })

}