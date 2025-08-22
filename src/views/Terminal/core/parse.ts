import stringArgv from 'string-argv'

interface Command {
  name: string
  flags: Record<string, string | boolean>
  args: string[]
  rawInput: string
}

type ParseCommand = (command: string) => Command

/**
 * 返回解析过的命令
 * @param command
 * @example:
 * parseCommand('ai -model=deepseek-chat -stream=true  哈哈哈哈 哈哈哈哈 666')
 * {
 *   "name": "ai",
 *   "flags": {
 *     "model": "deepseek-chat",
 *     "stream": "true"
 *   },
 *   "args": [
 *     "哈哈哈哈",
 *     "哈哈哈哈",
 *     "666"
 *   ],
 *   "rawInput": "哈哈哈哈 哈哈哈哈 666"
 * }
 * parseCommand('rm -f -x')
 * {
 *   "name": "rm",
 *   "flags": {
 *     "f": true,
 *     "x": true
 *   },
 *   "args": [],
 *   "rawInput": ""
 * }
 */
const parseCommand: ParseCommand = (command: string) => {
  const parts = stringArgv(command)
  const [name, ...rest] = parts

  if (!name)
    return {
      name: '',
      flags: {},
      rawInput: '',
      args: [],
    }

  const flags: Record<string, string | boolean> = {}
  const args: string[] = []

  for (let i = 0; i < rest.length; i++) {
    const item = rest[i]

    // 处理 flag / 选项
    if (item.startsWith('-')) {
      if (item.includes('=')) {
        // -k=v / --key=value
        const [key, value] = item.replace(/^-+/, '').split('=')
        if (key) flags[key] = value ?? true
      } else if (i + 1 < rest.length && !rest[i + 1].startsWith('-')) {
        // -k value / --key value
        const key = item.replace(/^-+/, '')
        flags[key] = rest[i + 1]
        i++ // 跳过 value
      } else {
        // 纯 flag，如 -rf
        const key = item.replace(/^-+/, '')
        flags[key] = true
      }
    } else {
      // 普通参数
      args.push(item)
    }
  }

  return {
    name,
    flags,
    args,
    rawInput: args.join(' '),
  }
}

export { parseCommand }
