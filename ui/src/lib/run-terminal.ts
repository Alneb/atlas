// Terminals opened or typed into from elsewhere: a shell, an agent, a command in a tab of its own.
import { nextTerminalN } from "./dock-panels";
import { focusOrOpen, open } from "./nav";
import { terminals } from "./registry";
import { toast } from "./state.svelte";

export const shellTerminal = () => focusOrOpen("terminal", () => ({ kind: "terminal", preset: "shell", n: nextTerminalN() }), (id) => id.startsWith("terminal:shell:"));
export const claudeTerminal = () => focusOrOpen("terminal", () => ({ kind: "terminal", preset: "claude", n: nextTerminalN() }), (id) => id.startsWith("terminal:claude:"));

/** Runs a command in the shell terminal (opened when there is none; shown, not focused away from on purpose):
 *  typed and entered there, so the user sees it, its output, and can press ↑ to run it again. */
export async function runInTerminal(command: string): Promise<boolean> {
  shellTerminal();
  return typeInto(() => [...terminals.values()].find((x) => x.preset === "shell" && x.ready()), command);
}

/** Opens a terminal tab (named `title`) running the command itself — no interactive shell, so no
 *  rc files or login banner — that closes when the command ends; e.g. an ssh connection. */
export async function runInNewTerminal(command: string, title?: string): Promise<boolean> {
  const n = nextTerminalN();
  open({ kind: "terminal", preset: "shell", n, title, command });
  for (let i = 0; i < 80; i++) {
    const t = terminals.get(`terminal:shell:${n}`);
    if (t) { t.focus(); return true; }
    await new Promise((r) => setTimeout(r, 100));
  }
  return false;
}

/** Waits (up to 8 s) for the terminal `find` returns, then types and enters the command. */
async function typeInto(find: () => { run(c: string): void } | undefined, command: string): Promise<boolean> {
  for (let i = 0; i < 80; i++) {
    const t = find();
    if (t) { t.run(command); return true; }
    await new Promise((r) => setTimeout(r, 100));
  }
  toast("The terminal is not ready", `Run it yourself: ${command}`, "info", 8000);
  return false;
}
