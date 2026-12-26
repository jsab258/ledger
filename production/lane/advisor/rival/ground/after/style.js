// The look: a cash book lying open on Sheila's counter. Every length is counted in --u, one part in 1920 of the width or
// one in 1080 of the height, whichever is smaller, so that the page is the same page on a desk and across a room.
export const css = (fonts) => `
@font-face { font-family: 'after hand'; src: url('${fonts.hand}') format('woff'); font-display: block; }
@font-face { font-family: 'after type'; src: url('${fonts.type}') format('woff'); font-display: block; }
.after { --u: min(calc(100cqw / 1920), calc(100cqh / 1080)); --pitch: calc(var(--u) * 44); --paper: #ece3cd; --ink: #1d3472; --pencil: #4d4d52; --red: #b01f1a; --feint: #a3b6c6; --rule: #c4736b; --wood: #2a221a;
  position: absolute; inset: 0; container-type: size; overflow: hidden; font-style: normal; color: var(--ink); -webkit-font-smoothing: antialiased; user-select: none; }
.after *, .after *::before, .after *::after { box-sizing: border-box; margin: 0; padding: 0; font-style: normal; }
.after-room { position: absolute; inset: 0; background: linear-gradient(200deg, #57483a 0%, #3b3026 34%, #231c16 100%); display: flex; flex-direction: column; align-items: center; justify-content: flex-start; padding-top: calc(var(--u) * 18); font: calc(var(--u) * 33)/var(--pitch) 'after hand', 'Segoe Print', 'Bradley Hand', cursive; }
.after-book { position: relative; width: calc(var(--u) * 1860); height: calc(var(--u) * 990); flex: none; }
.after-book::before { content: ''; position: absolute; inset: calc(var(--u) * -5) calc(var(--u) * -9) calc(var(--u) * -11); background: #3d1518; box-shadow: 0 calc(var(--u) * 14) calc(var(--u) * 34) rgba(0, 0, 0, .55); }
.after-book::after { content: ''; position: absolute; inset: 0 calc(var(--u) * -4) calc(var(--u) * -5); background: repeating-linear-gradient(90deg, #cfc4aa 0 1px, #e3d9c1 1px 3px); z-index: 0; }
.after-leaf { position: absolute; inset: 0; z-index: 1; background-color: var(--paper); overflow: hidden; }
.after-leaf[hidden] { display: none; }
/* the fold, and the paper falling away towards it */
.after-leaf::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(70, 50, 25, .10) 0, rgba(70, 50, 25, 0) 3%, rgba(70, 50, 25, 0) 44%, rgba(60, 42, 20, .20) 49.6%, rgba(40, 28, 14, .42) 50%, rgba(60, 42, 20, .16) 50.5%, rgba(70, 50, 25, 0) 55%, rgba(70, 50, 25, 0) 97%, rgba(70, 50, 25, .10) 100%); }
/* the stationer's lines: feint across, red down */
.after-lines { position: absolute; inset: calc(var(--u) * 66) 0 calc(var(--u) * 22); background-position: 0 calc(var(--u) * -8); background-size: 100% var(--pitch); background-image: linear-gradient(180deg, transparent 0 calc(var(--pitch) - 1.5px), var(--feint) calc(var(--pitch) - 1.5px) var(--pitch)); background-repeat: repeat-y; }
.after-lines::before { content: ''; position: absolute; left: 0; right: 0; top: 0; height: calc(var(--u) * 5); border-top: calc(var(--u) * 1.5) solid var(--rule); border-bottom: calc(var(--u) * 1.5) solid var(--rule); transform: translateY(-100%); }
.after-down { position: absolute; top: calc(var(--u) * 62); bottom: calc(var(--u) * 22); width: calc(var(--u) * 1.5); background: var(--rule); opacity: .8; }
.after-folio { position: absolute; bottom: calc(var(--u) * 5); font: calc(var(--u) * 17)/1 'after type', 'Courier New', monospace; color: #8d4a45; }
.after-page { position: absolute; top: 0; bottom: 0; width: 50%; }
.after-page.left { left: 0; } .after-page.right { right: 0; }
.after-body { position: absolute; top: calc(var(--u) * 66); bottom: calc(var(--u) * 22); left: calc(var(--u) * 54); right: calc(var(--u) * 46); }
.after-page.right .after-body { left: calc(var(--u) * 62); right: calc(var(--u) * 48); }
.after-head { position: absolute; top: calc(var(--u) * 10); left: calc(var(--u) * 54); right: calc(var(--u) * 100); height: calc(var(--u) * 52); font-size: calc(var(--u) * 36); line-height: calc(var(--u) * 52); white-space: nowrap; }
.after-page.right .after-head { left: calc(var(--u) * 62); }
.after-line { position: relative; line-height: var(--pitch); }
.after-line b, .after-head b { font-weight: normal; }
.pencil { color: var(--pencil); } .red { color: var(--red); } .ink { color: var(--ink); }
.after-sub { line-height: var(--pitch); height: var(--pitch); }
.after-sub span { border-bottom: calc(var(--u) * 2.5) solid currentColor; }
.after-gap { height: var(--pitch); }
/* the day book: hour, what, in, out */
.after-day { display: grid; grid-template-columns: calc(var(--u) * 100) 1fr calc(var(--u) * 104) calc(var(--u) * 94); }
.after-dayname { border-bottom: calc(var(--u) * 2.5) solid currentColor; justify-self: start; }
.after-day > :nth-child(n+3) { text-align: right; padding-right: calc(var(--u) * 12); }
.after-day .t { white-space: nowrap; }
.after-sumline::before { content: ''; position: absolute; left: calc(var(--u) * 624); right: 0; top: calc(var(--u) * -9); height: calc(var(--u) * 2.5); background: currentColor; }
.after-small, .after-head.after-small { font-size: calc(var(--u) * 27); }
/* the account, across the fold */
.after-row { position: absolute; left: 0; right: 0; display: grid; }
.after-row > * { white-space: nowrap; }
.after-row.on::before { content: ''; position: absolute; left: 0; right: 0; bottom: calc(var(--u) * -1); height: calc(var(--u) * 4); background: currentColor; opacity: .85; }
.after-row s { text-decoration-thickness: calc(var(--u) * 3); }
.after-key { font-size: calc(var(--u) * 25); display: flex; gap: calc(var(--u) * 40); }
.after-arcs { position: absolute; left: 0; top: 0; overflow: visible; }
.after-arcs path { fill: none; stroke-width: calc(var(--u) * 2.4); stroke-linecap: round; }
/* where two evenings go apart: ruled off across both, and down between them */
.after-fork { position: absolute; height: calc(var(--u) * 5); border-top: calc(var(--u) * 2.4) solid var(--red); border-bottom: calc(var(--u) * 1.2) solid var(--red); opacity: .85; }
.after-parts { position: absolute; bottom: calc(var(--u) * 22); width: calc(var(--u) * 6); border-left: calc(var(--u) * 2.4) solid var(--red); border-right: calc(var(--u) * 1.2) solid var(--red); opacity: .85; }
.after-line:has(> .after-through) { display: flex; align-items: center; white-space: nowrap; gap: calc(var(--u) * 18); }
.after-through { flex: 1; height: calc(var(--u) * 2.2); margin-top: calc(var(--u) * 6); background: currentColor; opacity: .75; transform: rotate(-.12deg); }
.after-name.on { text-decoration: underline; text-decoration-thickness: calc(var(--u) * 3); text-underline-offset: calc(var(--u) * 5); }
/* what is written while one looks on */
.after-wet { clip-path: inset(-20% 100% -30% 0); }
.after-dry { clip-path: none; }
@keyframes after-write { from { clip-path: inset(-20% 100% -30% 0); } to { clip-path: inset(-20% 0 -30% 0); } }
.after-writing { animation: after-write var(--t) linear both; }
@media (prefers-reduced-motion: reduce) { .after-wet, .after-writing { clip-path: none; animation: none; } }
/* the slip under the book: what the buttons do */
.after-slip { position: absolute; bottom: calc(var(--u) * 14); left: 50%; transform: translateX(-50%); font: calc(var(--u) * 24)/calc(var(--u) * 36) 'after type', 'Courier New', monospace; color: #d9ccb2; white-space: nowrap; display: flex; gap: calc(var(--u) * 44); }
.after-writes { font: calc(var(--u) * 34)/calc(var(--u) * 36) 'after hand', cursive; color: #fff6e0; min-width: calc(var(--u) * 120); }
.after-letters b { font-weight: normal; padding: 0 calc(var(--u) * 5); }
.after-letters b.on { color: #2a221a; background: #e9dcc0; }
.after-slip button { all: unset; white-space: pre; cursor: pointer; color: inherit; }
.after-slip button:hover, .after-slip button:focus-visible { color: #fff6e0; text-decoration: underline; text-underline-offset: calc(var(--u) * 6); }
`;
