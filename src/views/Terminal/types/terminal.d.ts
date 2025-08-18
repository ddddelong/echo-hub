import type { OutputType } from './cmd'

export interface CmdRecord {
  id: string;
  cmd: string;
  output?: string;
  cmdPrompt: string;
  result?: OutputType;
}
