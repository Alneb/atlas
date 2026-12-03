// The one shape every agent's conversation comes in to the rendered view (chat.ts): each agent's plugin reads its own
// transcript (Claude Code's `<id>.jsonl`, Codex's rollouts) into these entries in its helper, so the view knows no
// agent. A turn: the person's entry, then the agent's entries (text, thinking, tool calls) and the tools' answers.

export type Block =
  | { kind: "text"; text: string }
  | { kind: "thinking"; text: string }
  /** a tool asked for: its name, one line of what (a command, a file), its input as the agent gave it; `id` pairs it
   *  with its answer; `note`: the agent's own one line on why (omp's tool intents: "Reading the build script") */
  | { kind: "tool"; name: string; what: string; input?: Record<string, unknown>; id?: string; note?: string }
  | { kind: "result"; text: string; error: boolean; for?: string }
  /** a picture the person gave (pasted, dragged in): `data` base64, left out when too big to carry */
  | { kind: "image"; media: string; data?: string };

export type Role = "user" | "assistant" | "tool" | "summary";
/** What one of the agent's requests cost, when its transcript says: USD and tokens (in: fresh input, cached: read from
 *  the provider's cache, out: written). Summed per turn and shown at the turn's end. */
export interface Usage { cost?: number; input?: number; cached?: number; output?: number }
/** `queued`: a message the person sent while a turn ran (its words may come again as a plain user line: drawn once). */
export interface Entry { role: Role; time: string; id: string; blocks: Block[]; usage?: Usage; queued?: boolean }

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
  /** the conversation's title, when the agent names it */
  title?: string;
  /** what the conversation has cost so far (USD), sub-agents included, when the agent counts it */
  cost?: number;
  /** the agent's own word on what it is doing now, when it reports it (a bridge inside the agent, not the screen):
   *  then the working bar follows this, not the terminal's status line */
  live?: Live;
}

/** The agent's live state as it reports it itself. */
export interface Live {
  working: boolean;
  /** what it is doing, in a few words ("Reading the build script", "Compacting…", "Retrying (2)…") */
  text?: string;
  /** when the turn began (ms since 1970) */
  since?: number;
}

/** A control in the view's header (a model picker, a thinking level, Compact): `choices` makes it a menu. */
export interface Control {
  id: string;
  /** shown on the button: the current value ("deepseek-v4.1-flash", "high") or the action ("Compact") */
  label: string;
  title?: string;
  /** the current choice's value (marked in the menu) */
  value?: string;
  choices?: { value: string; label: string; hint?: string }[];
  /** the choice picked (a menu) or nothing (a button); the view reads again after it */
  run(value?: string): Promise<void> | void;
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
  /** The keys that make the program take the clipboard's picture itself, as a paste in its own terminal does (Claude
   *  Code's Ctrl+V, `"\x16"`: its "[Image #1]"). None: a pasted picture is saved and its path typed in the prompt. */
  imageKeys?: string;
  /** The agent's own terminal keeps a message typed while a turn runs (Claude Code's queue, shown on its screen): then a
   *  prompt sent mid-turn is handed straight to the terminal, not held by the view, so it is queued when the agent
   *  would queue it and shows there at once. Without it (and without `send`) a mid-turn prompt waits in the view. */
  queues?: boolean;
  /** Sends a prompt through the agent itself rather than by typing into its terminal; `busy`: the agent is in a turn
   *  (the agent queues it its own way). Answers false when it cannot (no bridge running): the view then types it. */
  send?(text: string, busy: boolean): Promise<boolean>;
  /** The header's controls for this piece's state (asked again after each read that changed `model`, `live`…). */
  controls?(p: Piece): Control[];
}
