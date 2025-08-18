import handlerCdCommand from '@/views/Terminal/commands/cd.ts'
import type { OutputType, CommandHandler } from '@/views/Terminal/types'

const commandHandlers: Record<string, CommandHandler> = {
  cd: (input, prompt): OutputType => {
    handlerCdCommand(input, prompt)
    return {
      type: 'none'
    }
  }
}
export default commandHandlers