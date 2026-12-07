// The rendered conversation's look (chat.ts): the app's own tokens, every size in em so a zoomed tab (Ctrl++,
// --ui-scale) grows the whole view with its text. A column as wide as reads well; the steps on a rail of dots.
export const STYLE = `
.ac { --ac-w: 62em; position: relative; display: flex; flex-direction: column; height: 100%; min-height: 0; background: var(--bg); color: var(--text);
  font-family: var(--font-ui); font-size: calc(14px * var(--ui-scale, 1)); line-height: 1.6; outline: none; }
.ac-head { display: flex; align-items: center; gap: .8em; padding: .5em 1.1em; padding-right: 9em; /* the tab's switch sits at the top centre */
  border-bottom: 1px solid var(--border); min-height: 2.6em; box-sizing: border-box; }
.ac-title { flex: 1; min-width: 0; display: flex; align-items: baseline; gap: .6em; }
.ac-title b { font-weight: 600; }
.ac-title small { color: var(--text-faint); font-size: .82em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ac-title small.error { color: var(--red); }
.ac-mode { font: inherit; font-size: .78em; padding: .05em .6em; border-radius: 1em; border: 1px solid var(--border); background: none; color: var(--text-muted); cursor: pointer; white-space: nowrap; }
.ac-mode:hover:not(:disabled) { color: var(--text); border-color: var(--text-faint); }
.ac-mode:disabled { cursor: default; }
.ac-mode.danger { color: var(--red); border-color: color-mix(in srgb, var(--red) 45%, transparent); }
.ac-meter { display: flex; align-items: center; gap: .45em; font-size: .78em; color: var(--text-muted); font-variant-numeric: tabular-nums; }
.ac-meter i { width: 4.5em; height: .42em; border-radius: 1em; background: var(--border); overflow: hidden; position: relative; }
.ac-meter i::after { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--w); background: var(--accent); border-radius: inherit; }
.ac-meter.high i::after { background: var(--orange, #d97757); }
.ac-scroll { flex: 1; min-height: 0; overflow: auto; }
.ac-list { max-width: var(--ac-w); margin: 0 auto; padding: 1.4em clamp(1em, 5%, 3em) 2em; display: flex; flex-direction: column; gap: 1.6em; }
.ac-turn { display: flex; flex-direction: column; gap: .7em; min-width: 0; content-visibility: auto; contain-intrinsic-size: auto 200px; }
.ac-empty { color: var(--text-faint); text-align: center; padding: 3em 0; }
.ac-earlier { align-self: center; }

/* you */
.ac-you { align-self: flex-end; max-width: 85%; background: var(--bg-elev, var(--bg-alt)); border: 1px solid var(--border); border-radius: .9em .9em .25em .9em;
  padding: .45em .85em; }
.ac-sending-box { max-width: var(--ac-w); margin: -1em auto 0; padding: 0 clamp(1em, 5%, 3em) 2em; display: flex; flex-direction: column; gap: .6em; }
.ac-sending-box:empty { display: none; }
.ac-sending { opacity: .7; border-style: dashed; }
.ac-sending-note { margin-top: .3em; font-size: .8em; color: var(--text-faint); display: flex; flex-wrap: wrap; align-items: center; gap: .3em .6em; }
.ac-sending.unseen { opacity: 1; border-color: var(--warning, var(--accent)); }
.ac-sending.unseen .ac-sending-note { color: var(--text-muted); }
.ac-sending-note button { border: 1px solid var(--border); background: var(--bg-hover); color: var(--text); border-radius: .4em; padding: .1em .5em; font: inherit; cursor: pointer; }
.ac-you .ac-text > :first-child { margin-top: 0; } .ac-you .ac-text > :last-child { margin-bottom: 0; }
.ac-pics { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: .4em; }
.ac-pic { max-width: 160px; max-height: 120px; border-radius: 6px; border: 1px solid var(--border); cursor: zoom-in; object-fit: cover; }
.ac-pic.big { max-width: 100%; max-height: none; cursor: zoom-out; }
.ac-pic-gone { font-size: .85em; color: var(--text-muted); font-style: italic; }

/* the agent's text */
.ac-text { min-width: 0; overflow-wrap: anywhere; }
.ac-text p { margin: .45em 0; }
.ac-text h1, .ac-text h2, .ac-text h3 { font-size: 1.05em; margin: .9em 0 .3em; }
.ac-text ul, .ac-text ol { margin: .35em 0; padding-left: 1.4em; }
.ac-text code { font-family: var(--font-mono); font-size: .88em; background: var(--code-bg, var(--bg-alt)); padding: .05em .3em; border-radius: .3em; }
.ac-text code.ac-path { cursor: pointer; text-decoration: underline dotted; }
.ac-text table { border-collapse: collapse; font-size: .92em; }
.ac-text th, .ac-text td { border: 1px solid var(--border); padding: .2em .55em; }
.ac-text a { color: var(--accent); } .ac-text a.is-unresolved { color: var(--red); opacity: .85; }
.ac-text blockquote { margin: .4em 0; padding-left: .8em; border-left: 3px solid var(--border); color: var(--text-muted); }
.ac-code { border: 1px solid var(--border); border-radius: .5em; overflow: hidden; margin: .5em 0; }
.ac-code-head { display: flex; justify-content: space-between; align-items: center; padding: .15em .7em; font-size: .78em; color: var(--text-faint); background: var(--bg-alt, var(--bg)); }
.ac-code pre { margin: 0; padding: .6em .8em; overflow: auto; font-size: .85em; background: var(--code-bg, var(--bg)); }
.ac-code pre code { background: none; padding: 0; }
.ac-copy { border: 0; background: none; color: var(--text-muted); font: inherit; cursor: pointer; }
.ac-cmd-out { margin: .2em 0 0; font-family: var(--font-mono); font-size: .85em; color: var(--text-muted); white-space: pre-wrap; overflow-wrap: anywhere; }
.ac.term .ac-cmd-out { font-size: 1em; position: relative; padding-left: 4ch; }
.ac.term .ac-cmd-out::before { content: "⎿"; position: absolute; left: .5ch; color: var(--text-faint); }
.ac-display { display: block; text-align: center; margin: .5em 0; overflow-x: auto; }

/* thinking, compaction */
.ac-think, .ac-compact { color: var(--text-muted); font-size: .92em; }
.ac-think summary, .ac-compact summary { cursor: pointer; font-style: italic; color: var(--text-faint); list-style: none; }
.ac-think summary::before, .ac-compact summary::before { content: "› "; }
.ac-think[open] summary::before, .ac-compact[open] summary::before { content: "⌄ "; }
.ac-think-text { border-left: 2px solid var(--border); padding-left: .8em; margin-top: .3em; }

/* the steps: a rail of dots */
.ac-rail { display: flex; flex-direction: column; position: relative; margin-left: .3em; }
.ac-rail::before { content: ""; position: absolute; left: .32em; top: .9em; bottom: .9em; width: 1px; background: var(--border); }
.ac-step { position: relative; min-width: 0; }
.ac-step-line { display: flex; align-items: baseline; gap: .5em; width: 100%; border: 0; background: none; color: var(--text-muted); font: inherit; font-size: .92em;
  text-align: left; padding: .18em 0; cursor: pointer; min-width: 0; }
.ac-step-line:hover { color: var(--text); }
.ac-step-line b { font-weight: 600; color: var(--text); white-space: nowrap; }
.ac-obj { font-family: var(--font-mono); font-size: .9em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.ac-obj-plain { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ac-dot { flex: none; width: .66em; height: .66em; border-radius: 50%; background: var(--text-faint); position: relative; top: .05em; box-shadow: 0 0 0 .22em var(--bg); }
.ac-step.failed > .ac-step-line .ac-dot { background: var(--red); }
.ac-step.running > .ac-step-line .ac-dot { background: var(--accent); animation: ac-pulse 1.2s ease-in-out infinite; }
.ac-step.edit > .ac-step-line .ac-dot, .ac-step.patch > .ac-step-line .ac-dot, .ac-step.write > .ac-step-line .ac-dot { background: var(--green, #4a9); }
@keyframes ac-pulse { 50% { opacity: .35; } }
.ac-step-body { display: none; margin: .2em 0 .5em 1.2em; }
/* an opened step (an edit's diff, a tool's in/out) scrolls within itself past this height, so a very long one does not
   bury the conversation — click the step line again to hide it */
.ac-step.open > .ac-step-body { display: block; max-height: 22em; overflow: auto; overscroll-behavior: contain; }
.ac-group-body .ac-step-line { font-size: .95em; }
.ac-group-body .ac-dot { width: .5em; height: .5em; }
.ac-input, .ac-out { margin: .25em 0; }
/* a harness notice (a background task or monitor reporting back): one muted line, its detail a click away */
.ac-event { font-size: .86em; color: var(--text-muted); border-left: .18em solid var(--border); padding: .1em .6em; }
.ac-event > summary { cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; list-style: none; }
.ac-event > summary::before { content: "⚙ "; color: var(--text-faint); }
.ac-event.bare > summary { cursor: default; }
.ac-event.failed { border-left-color: var(--red); }
.ac-event > :not(summary) { margin-top: .3em; }
.ac-note { color: var(--text-muted); font-size: .9em; margin-bottom: .2em; }
.ac-field { display: flex; gap: .6em; font-size: .88em; } .ac-key { color: var(--text-faint); min-width: 3.5em; } .ac-key-block { margin-top: .3em; }
.ac-val { font-family: var(--font-mono); overflow-wrap: anywhere; }
.ac-file { font-family: var(--font-mono); font-size: .85em; color: var(--text-muted); margin-top: .4em; }
.ac-io { border: 1px solid var(--border); border-radius: .45em; background: var(--code-bg, var(--bg-alt)); overflow: hidden; }
.ac-io pre { margin: 0; padding: .5em .75em; font-family: var(--font-mono); font-size: .82em; line-height: 1.45; overflow: auto; max-height: 32em; white-space: pre-wrap; overflow-wrap: anywhere; }
.ac-io.failed { border-color: color-mix(in srgb, var(--red) 50%, var(--border)); }
.ac-io.failed pre { color: var(--red); }
.ac-io.folded pre { mask-image: linear-gradient(to bottom, #000 70%, transparent); }
.ac-diff .add { background: color-mix(in srgb, var(--green, #4a9) 16%, transparent); color: var(--text); display: block; }
.ac-diff .del { background: color-mix(in srgb, var(--red) 14%, transparent); color: var(--text); display: block; }
.ac-diff .hunk { color: var(--text-faint); display: block; } .ac-diff .ctx { color: var(--text-muted); display: block; }
.ac-more { display: block; width: 100%; border: 0; border-top: 1px solid var(--border); background: none; color: var(--accent); font: inherit; font-size: .82em; padding: .25em; cursor: pointer; }
.ac-plan { list-style: none; margin: .2em 0; padding: 0; font-size: .92em; }
.ac-plan li { display: flex; gap: .55em; align-items: baseline; padding: .08em 0; }
.ac-plan li.completed { color: var(--text-faint); text-decoration: line-through; }
.ac-plan li.in_progress { font-weight: 600; }
.ac-box { flex: none; width: 1em; height: 1em; border: 1px solid var(--border-strong, var(--border)); border-radius: .25em; font-size: .8em; display: inline-grid; place-items: center; }

/* the turn's changes */
.ac-changes { display: flex; flex-wrap: wrap; align-items: center; gap: .4em .5em; font-size: .85em; padding: .45em .7em; border: 1px solid var(--border); border-radius: .6em; background: var(--bg-alt, var(--bg)); }
.ac-changes-sum { font-weight: 600; }
.ac-changes .add { color: var(--green, #4a9); font-variant-numeric: tabular-nums; } .ac-changes .del { color: var(--red); font-variant-numeric: tabular-nums; }
.ac-chip { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: 1em; padding: 0 .6em; font: inherit; font-size: .95em; font-family: var(--font-mono); cursor: pointer; }
.ac-chip:hover { border-color: var(--accent); }

/* the foot: a question, the plan, the working bar, waiting messages, the prompt */
.ac-foot { flex: none; max-width: var(--ac-w); width: 100%; margin: 0 auto; padding: 0 clamp(1em, 5%, 3em) .8em; box-sizing: border-box; display: flex; flex-direction: column; gap: .45em; }
.ac-jump { position: absolute; left: 50%; transform: translateX(-50%); bottom: 7.5em; border: 1px solid var(--border); background: var(--bg-elev, var(--bg)); color: var(--text); border-radius: 1em;
  padding: .15em .9em; font: inherit; font-size: .85em; cursor: pointer; box-shadow: var(--shadow-sm, none); display: none; z-index: 2; }
.ac-jump.on { display: block; }
/* an author display rule beats the hidden attribute: hidden always hides inside the chat */
.ac [hidden] { display: none !important; }
.ac-status { display: flex; align-items: center; gap: .6em; font-size: .88em; color: var(--text-muted); }
.ac-status-text { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ac-status-time { font-variant-numeric: tabular-nums; color: var(--text-faint); }
.ac-spin { width: .8em; height: .8em; border: .16em solid var(--border); border-top-color: var(--accent); border-radius: 50%; animation: ac-turn 0.9s linear infinite; flex: none; }
@keyframes ac-turn { to { transform: rotate(360deg); } }
.ac-stop, .ac-btn { border: 1px solid var(--border); background: var(--bg); color: var(--text); border-radius: .45em; padding: .1em .75em; font: inherit; font-size: .9em; cursor: pointer; white-space: nowrap; }
.ac-stop:hover, .ac-btn:hover { background: var(--bg-hover, var(--bg-alt)); }
.ac-ask { display: flex; flex-wrap: wrap; align-items: center; gap: .4em .55em; padding: .45em .7em; border: 1px solid color-mix(in srgb, var(--orange, #d97757) 55%, var(--border)); border-radius: .6em;
  background: color-mix(in srgb, var(--orange, #d97757) 9%, var(--bg)); font-size: .9em; }
/* the question takes the first line and truncates; its buttons wrap below it when the pane is too narrow for one row */
.ac-ask-q { flex: 1 1 60%; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ac-ask .ac-btn { max-width: 100%; overflow: hidden; text-overflow: ellipsis; }
.ac-ask-dot { width: .6em; height: .6em; border-radius: 50%; background: var(--orange, #d97757); flex: none; animation: ac-pulse 1.2s ease-in-out infinite; }
.ac-plan-card { border: 1px solid var(--border); border-radius: .6em; padding: .4em .75em; background: var(--bg-alt, var(--bg)); max-height: 10em; overflow: auto; }
.ac-plan-head { font-size: .8em; color: var(--text-faint); margin-bottom: .15em; }
.ac-queue { display: flex; flex-direction: column; gap: .3em; }
.ac-given { display: flex; flex-wrap: wrap; gap: .3em; }
.ac-given-pic { display: inline-flex; align-items: center; height: 3em; padding: 0 .4em; border: 1px dashed var(--border-strong, var(--border)); border-radius: .4em; font-size: .85em; color: var(--text-faint); }
.ac-given-pic img { height: 2.6em; max-width: 6em; object-fit: cover; border-radius: .25em; }
.ac-queue:empty { display: none; }
.ac-queued { display: flex; align-items: center; gap: .5em; font-size: .88em; border: 1px dashed var(--border-strong, var(--border)); border-radius: .5em; padding: .2em .3em .2em .6em; }
.ac-queued-label { color: var(--text-faint); font-size: .85em; white-space: nowrap; }
.ac-queued-text { flex: 1; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ac-queued button { border: 0; background: none; color: var(--text-muted); cursor: pointer; font: inherit; padding: 0 .3em; }
.ac-hints { border: 1px solid var(--border); border-radius: .5em; background: var(--bg-elev, var(--bg)); overflow: hidden; }
.ac-hints button { display: flex; gap: .8em; width: 100%; border: 0; background: none; color: var(--text); font: inherit; font-size: .9em; padding: .25em .7em; text-align: left; cursor: pointer; }
.ac-hints button.on, .ac-hints button:hover { background: var(--accent-soft, var(--bg-hover)); }
.ac-hints span { color: var(--text-faint); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ac-prompt { display: flex; align-items: flex-end; gap: .4em; border: 1px solid var(--border-strong, var(--border)); border-radius: .8em; padding: .35em .4em .35em .8em; background: var(--bg-elev, var(--bg)); }
.ac-prompt:focus-within { border-color: var(--accent); box-shadow: 0 0 0 .2em color-mix(in srgb, var(--accent) 14%, transparent); }
.ac.working .ac-prompt { border-style: dashed; }
/* border-box: the height grow() sets is the scroll height, padding included (else a line stood 7 px too tall) */
.ac-input-box { box-sizing: border-box; flex: 1; border: 0; outline: none; resize: none; background: none; color: var(--text); font: inherit; line-height: 1.45; max-height: 15em; padding: .25em 0; }
.ac-send { flex: none; width: 2em; height: 2em; border: 0; border-radius: .55em; background: var(--accent); color: var(--accent-text, #fff); font-weight: 700; cursor: pointer; }
.ac-controls { display: flex; align-items: center; gap: .35em; flex-wrap: wrap; justify-content: flex-end; }
.ac-ctl { font: inherit; font-size: .78em; padding: .1em .65em; border-radius: 1em; border: 1px solid var(--border); background: none; color: var(--text-muted); cursor: pointer; white-space: nowrap; max-width: 16em; overflow: hidden; text-overflow: ellipsis; }
.ac-ctl.menu::after { content: " ▾"; color: var(--text-faint); }
.ac-ctl:hover:not(:disabled) { color: var(--text); border-color: var(--text-faint); }
.ac-ctl:disabled { opacity: .55; cursor: progress; }
.ac-menu { position: absolute; z-index: 20; min-width: 15em; max-width: 26em; max-height: 22em; overflow: auto; display: flex; flex-direction: column; padding: .3em; border: 1px solid var(--border); border-radius: .6em; background: var(--bg); box-shadow: 0 .5em 1.6em rgb(0 0 0 / .22); }
.ac-menu button { display: flex; flex-direction: column; align-items: flex-start; gap: .05em; text-align: left; font: inherit; font-size: .86em; padding: .35em .6em; border: 0; border-radius: .4em; background: none; color: var(--text); cursor: pointer; }
.ac-menu button span { color: var(--text-faint); font-size: .88em; }
.ac-menu button.on b::before { content: "✓ "; color: var(--accent); }
.ac-menu button:hover, .ac-menu button.on { background: color-mix(in srgb, var(--accent) 14%, transparent); }
.ac-spend { font-size: .78em; color: var(--text-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.ac-note { color: var(--text-faint); font-size: .9em; margin-left: .5em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.ac-turn-cost { align-self: flex-end; font-size: .76em; color: var(--text-faint); font-variant-numeric: tabular-nums; }
.ac-ask.menu { flex-direction: column; align-items: stretch; gap: .5em; }
.ac-ask-head { display: flex; align-items: baseline; gap: .55em; flex-wrap: wrap; }
.ac-ask.menu .ac-ask-q { white-space: normal; font-weight: 600; flex: 1 1 20em; }
.ac-ask-tabs { font-size: .8em; color: var(--text-faint); }
.ac-ask-opts { display: flex; flex-direction: column; gap: .3em; }
.ac-ask-opt { display: flex; flex-direction: column; align-items: flex-start; gap: .1em; text-align: left; font: inherit; padding: .4em .7em; border: 1px solid var(--border); border-radius: .5em; background: var(--bg); color: var(--text); cursor: pointer; }
.ac-ask-opt span { color: var(--text-muted); font-size: .88em; }
.ac-ask-opt:hover:not(:disabled), .ac-ask-opt.on { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, var(--bg)); }
.ac-ask.menu > .ac-btn { align-self: flex-end; }
.ac-asked { display: flex; flex-direction: column; gap: .6em; }
.ac-q { border: 1px solid var(--border); border-radius: .6em; padding: .55em .75em; display: flex; flex-direction: column; gap: .35em; }
.ac-q-head { font-size: .78em; color: var(--text-faint); text-transform: uppercase; letter-spacing: .04em; }
.ac-q-text p { margin: 0; }
.ac-q-opts { display: flex; flex-direction: column; gap: .3em; }
.ac-q-opt { padding: .3em .6em; border-radius: .45em; border: 1px solid transparent; }
.ac-q-opt .ac-q-desc { color: var(--text-muted); font-size: .9em; }
.ac-q-opt .ac-q-desc p { margin: .1em 0 0; }
.ac-q.answered .ac-q-opt:not(.chosen) { opacity: .55; }
.ac-q-opt.chosen { border-color: var(--accent); background: color-mix(in srgb, var(--accent) 10%, transparent); }
.ac-q-opt.chosen > b::before { content: "✓ "; color: var(--accent); }
.ac-q-rec { margin-left: .5em; font-size: .75em; color: var(--accent-strong, var(--accent)); text-transform: uppercase; letter-spacing: .04em; }
.ac-q-bar { display: flex; gap: .5em; flex-wrap: wrap; align-items: center; margin-top: .45em; }
.ac-q-own { border-left: 3px solid var(--accent); padding: .2em 0 .2em .7em; }
.ac-report { border-left: 2px solid var(--border); padding-left: .8em; }
.ac { container: ac / inline-size; }
.ac-head { display: grid; grid-template-columns: minmax(0, 1fr) 15em minmax(0, 1fr); padding-right: 1.1em; }
.ac-head > .ac-title { grid-column: 1; }
.ac-right { grid-column: 3; display: flex; align-items: center; justify-content: flex-end; gap: .6em; flex-wrap: wrap; min-width: 0; }
.ac-head > .ac-title b { flex: 0 1 auto; min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ac-head > .ac-title small { flex: 1 1 0; min-width: 3em; }
@container ac (max-width: 46em) {
  /* too narrow to keep the middle free: below the switch, the title on a row of its own and the controls under it */
  .ac-head { grid-template-columns: minmax(0, 1fr); padding-top: 2.4em; row-gap: .35em; }
  .ac-right { grid-column: 1; justify-content: flex-start; }
}
.ac .ac-input-box:focus, .ac .ac-input-box:focus-visible { outline: none; box-shadow: none; }

/* ---- the terminal look (.ac.term): as the agent's own terminal draws its conversation — one monospace column, no
   bubbles; \`>\` before what you said, \`⏺\` before what the agent says and before each tool (green done, red failed,
   blinking while it runs), \`Tool(what)\` lines and their \`⎿\` result — with Markdown, formulas and tables drawn ---- */
.ac.term { --ac-w: 100ch; font-family: var(--font-mono); font-size: calc(13px * var(--ui-scale, 1)); line-height: 1.5; }
.ac.term .ac-list { gap: 1.1em; padding-left: clamp(.8em, 3%, 2em); padding-right: clamp(.8em, 3%, 2em); }
.ac.term .ac-turn { gap: .55em; }
.ac.term .ac-you { align-self: stretch; max-width: none; border: 0; border-radius: .25em; padding: .3em .7em .3em 2.6ch; position: relative;
  background: color-mix(in srgb, var(--text) 7%, transparent); color: var(--text); }
.ac.term .ac-you .ac-text > :first-child { margin-top: 0; } .ac.term .ac-you .ac-text > :last-child { margin-bottom: 0; }
.ac.term .ac-you::before { content: ">"; position: absolute; left: .7em; top: .3em; color: var(--text-faint); }
.ac.term .ac-sending { opacity: .6; border: 0; }
.ac.term .ac-sending.unseen { opacity: 1; box-shadow: inset .2em 0 0 var(--warning, var(--orange, #d97757)); }
.ac.term .ac-said { position: relative; padding-left: 2ch; }
.ac.term .ac-said::before { content: "⏺"; position: absolute; left: 0; top: .45em; line-height: 1.5; color: var(--text); }
/* prose (what the agent says, what you said, its thinking, the prompt) in the app's reading font; the terminal's
   structure (the ⏺ tool lines, the ⎿ results, code) stays monospace */
.ac.term .ac-text, .ac.term .ac-input-box, .ac.term .ac-sending-note, .ac.term .ac-status-text { font-family: var(--font-ui); font-size: calc(14px * var(--ui-scale, 1)); line-height: 1.6; }
.ac.term .ac-text code, .ac.term .ac-text pre, .ac.term .ac-text .ac-cmd-out { font-family: var(--font-mono); font-size: .9em; }
.ac.term .ac-said::before { font-family: var(--font-mono); font-size: calc(13px * var(--ui-scale, 1)); top: .15em; }
.ac.term .ac-you::before { top: .3em; font-size: calc(14px * var(--ui-scale, 1)); line-height: 1.6; }
.ac.term .ac-said > :first-child { margin-top: 0; }
.ac.term .ac-text p { margin: .3em 0; }
.ac.term .ac-text h1, .ac.term .ac-text h2, .ac.term .ac-text h3 { font-size: 1em; margin: .8em 0 .2em; }
.ac.term .ac-text h1 { text-decoration: underline; text-underline-offset: .25em; }
.ac.term .ac-text code { background: none; padding: 0; color: var(--accent-strong, var(--accent)); }
.ac.term .ac-text code.ac-path { text-decoration: underline dotted; }
.ac.term .ac-text table { font-size: .95em; margin: .3em 0; }
.ac.term .ac-text th { text-align: left; }
.ac.term .ac-text blockquote { border-left-width: 1px; }
.ac.term .ac-code { border: 0; border-left: 1px solid var(--border); border-radius: 0; }
.ac.term .ac-code-head { background: none; padding: 0 .7em; }
.ac.term .ac-code pre { background: none; padding: .2em .7em .4em; }
/* thinking: Claude Code's ✻ */
.ac.term .ac-think, .ac.term .ac-compact { font-size: 1em; }
.ac.term .ac-think summary::before, .ac.term .ac-compact summary::before { content: "✻ "; font-style: normal; }
.ac.term .ac-think-text { border-left: 0; padding-left: 2ch; font-style: italic; }
/* the steps: no rail; each a ⏺ line */
.ac.term .ac-rail { margin-left: 0; gap: .35em; }
.ac.term .ac-rail::before { display: none; }
.ac.term .ac-step-line { font-size: 1em; padding: 0; color: var(--text); align-items: baseline; gap: 0; }
.ac.term .ac-step-line b { font-weight: 700; }
.ac.term .ac-obj { font-size: 1em; color: var(--text); }
.ac.term .ac-obj::before { content: "("; } .ac.term .ac-obj::after { content: ")"; }
.ac.term .ac-note { margin-left: 1ch; }
.ac.term .ac-dot { width: 2ch; height: auto; background: none !important; box-shadow: none; top: 0; border-radius: 0; animation: none; }
.ac.term .ac-dot::before { content: "⏺"; color: var(--text-faint); }
/* one ⏺ everywhere: the dot is an <i>, and an italic ⏺ fell back to another font's, smaller glyph; same size as a reply's */
.ac.term .ac-dot, .ac.term .ac-said::before { font-style: normal; font-family: var(--font-mono); font-size: calc(13px * var(--ui-scale, 1)); }
/* a diff as the terminal shows one: lines never wrap (they scroll sideways), a few rows high, the tint light and the
   +/- lines told apart by colour */
.ac.term .ac-diff { border: 0; border-left: 1px solid var(--border); border-radius: 0; background: none; }
.ac.term .ac-diff pre { white-space: pre; overflow-wrap: normal; max-height: 14em; padding: .2em .7em; font-size: .92em; }
.ac.term .ac-diff .del { background: color-mix(in srgb, var(--red) 9%, transparent); color: color-mix(in srgb, var(--red) 70%, var(--text)); }
.ac.term .ac-diff .add { background: color-mix(in srgb, var(--green, #4a9) 10%, transparent); color: color-mix(in srgb, var(--green, #4a9) 70%, var(--text)); }
.ac.term .ac-diff .del, .ac.term .ac-diff .add, .ac.term .ac-diff .ctx, .ac.term .ac-diff .hunk { min-width: max-content; }
.ac.term .ac-step.done > .ac-step-line .ac-dot::before, .ac.term .ac-group:not(.running) > .ac-step-line .ac-dot::before { color: var(--green, #4a9); }
.ac.term .ac-step.failed > .ac-step-line .ac-dot::before, .ac.term .ac-group.failed > .ac-step-line .ac-dot::before { color: var(--red); }
.ac.term .ac-step.running > .ac-step-line .ac-dot::before, .ac.term .ac-group.running > .ac-step-line .ac-dot::before { animation: ac-pulse 1s steps(2, jump-none) infinite; }
.ac.term .ac-group-body { margin-left: 2ch; }
.ac.term .ac-group-body .ac-step-line { font-size: 1em; color: var(--text-muted); }
.ac.term .ac-group-body .ac-dot::before { content: "⎿"; color: var(--text-faint) !important; animation: none !important; }
.ac.term .ac-peek { position: relative; margin-left: 2ch; padding-left: 4ch; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--text-muted); cursor: pointer; }
.ac.term .ac-peek::before { content: "⎿"; position: absolute; left: .5ch; color: var(--text-faint); }
.ac.term .ac-peek.failed { color: var(--red); }
.ac.term .ac-peek-more { color: var(--text-faint); }
.ac.term .ac-peek:hover { color: var(--text); }
.ac.term .ac-step-body { margin: .25em 0 .4em 4ch; }
.ac.term .ac-io { border-radius: .2em; }
.ac.term .ac-io pre { font-size: .95em; }
.ac.term .ac-plan { font-size: 1em; }
.ac.term .ac-plan li { color: var(--text-muted); }
.ac.term .ac-plan li.in_progress { color: var(--text); }
.ac.term .ac-event { font-size: 1em; }
.ac.term .ac-event > summary::before { content: "⏺ "; color: var(--text-faint); }
.ac.term .ac-changes { border-radius: .25em; font-size: 1em; background: none; }
.ac.term .ac-chip { font-size: 1em; border-radius: .25em; }
/* the foot: Claude Code's spinner and prompt box */
.ac.term .ac-status { font-size: 1em; }
.ac.term .ac-spin { border: 0; width: auto; height: auto; animation: ac-pulse 1.2s ease-in-out infinite; }
.ac.term .ac-spin::before { content: "✻"; color: var(--orange, #d97757); }
.ac.term .ac-prompt { border-radius: .35em; border-color: var(--border-strong, var(--border)); padding-left: .7em; align-items: center; }
/* the > on the first line of the text: the same size and line height as the box's text, its top padding too */
.ac.term .ac-prompt::before { content: ">"; color: var(--text-muted); align-self: flex-start; padding: .25em 1ch .25em 0; font-size: calc(14px * var(--ui-scale, 1)); line-height: 1.6; }
.ac.term .ac-send { align-self: flex-end; margin-bottom: .1em; }
.ac.term .ac-prompt:focus-within { box-shadow: none; }
.ac.term .ac-send { width: 1.8em; height: 1.8em; border-radius: .3em; }
.ac.term .ac-plan-card, .ac.term .ac-ask, .ac.term .ac-q, .ac.term .ac-ask-opt, .ac.term .ac-hints, .ac.term .ac-queued { border-radius: .25em; }
`;
