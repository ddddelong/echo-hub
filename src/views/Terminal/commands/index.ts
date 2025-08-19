import handlerCdCommand from '@/views/Terminal/commands/cd.ts'
import type { OutputType, CommandHandler } from '@/views/Terminal/types'
import handlerAICommand from '@/views/Terminal/commands/ai.ts'

const commandHandlers: Record<string, CommandHandler> = {
  cd: async (input, prompt): Promise<OutputType> => {
    handlerCdCommand(input, prompt)
    return {
      type: 'none'
    }
  },
  async ai(input: string, prompt: string): Promise<OutputType>  {
    const content = await handlerAICommand(input, prompt)
    return {
      type: "text",
      content
    }
  }
}
export default commandHandlers