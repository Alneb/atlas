// The one shape every agent's conversation comes in to the rendered view (chat.ts): each agent's plugin reads its own
// transcript (Claude Code's `<id>.jsonl`, Codex's rollouts) into these entries in its helper, so the view knows no
// agent. A turn: the person's entry, then the agent's entries (text, thinking, tool calls) and the tools' answers.

export type Block =
  | { kind: "text"; text: string }
  | { kind: "thinking"; text: string }
  /** a tool asked for: its name, one line of what (a command, a file), its input as the agent gave it; `id` pairs it
   *  with its answer */
  | { kind: "tool"; name: string; what: string; input?: Record<string, unknown>; id?: string }
  | { kind: "result"; text: string; error: boolean; for?: string };

export type Role = "user" | "assistant" | "tool" | "summary";
export interface Entry { role: Role; time: string; id: string; blocks: Block[] }

/** One read of a conversation, from byte `from` of its file: whole lines only. */
export interface Piece {
  id: string;
  /** where the next read starts */
  size: number;
  /** the file's length now */
  length: number;
  /** a first read of a long file started this many bytes in (the earlier part a click away) */
  skipped: number;
  /** the file was replaced or cut: drop what was drawn and draw these */
  restart: boolean;
  /** more is ready to read now */
  more: boolean;
  entries: Entry[];
  /** what the agent says of itself, when its transcript has it: the model, the context used (0–1) */
  model?: string;
  context?: number;
  /** when the file was last written (ms since 1970), when the helper says */
  modified?: number;
  /** whether the agent's turn is going, when this piece says (a turn's start or end line in the transcript) */
  turn?: "working" | "idle";
  /** what the agent may do unasked, when this piece says (Claude Code's permission mode, Codex's approval policy) */
  mode?: string;
}

/** What the view is told by the plugin that mounts it. */
export interface ChatSource {
  /** The agent's name as shown ("Claude", "Codex"). */
  name: string;
  /** Reads the conversation from byte `from`; `tail`: on a first read, start that many bytes before the end; `wait`:
   *  ms the helper may wait for the file to grow before it answers (a long poll: a new line shows within ~50 ms). */
  read(from: number, tail: number, wait: number): Promise<Piece>;
  /** Commands the prompt completes after `/` (the agent's own, passed through to it). */
  commands?: { name: string; hint?: string }[];
  /** The keys that stop the agent's turn in its terminal (Escape for Claude Code and Codex). */
  stopKeys?: string;
  /** The keys that move the agent to its next permission mode (Claude Code's Shift+Tab); none: the mode is only shown. */
  modeKeys?: string;
}
