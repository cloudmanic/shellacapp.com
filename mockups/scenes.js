/*
  scenes.js
  shellacapp.com

  Created on 2026-12-13.
  Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.

  Draws each product picture. index.html?scene=NAME shows one scene; scripts/shots.mjs
  opens every scene and saves the element with id "shot" as an image.
*/

/* ---------- Icons ---------- */

// Small line icons, drawn to sit where the app's own symbols sit.
const ICONS = {
  stack: '<path d="M8 2 2 5l6 3 6-3-6-3Z"/><path d="m2 8 6 3 6-3"/><path d="m2 11 6 3 6-3"/>',
  chevron: '<path d="m6 4 4 4-4 4"/>',
  chevronUp: '<path d="m4 10 4-4 4 4"/>',
  updown: '<path d="m5 6 3-3 3 3"/><path d="m5 10 3 3 3-3"/>',
  gear: '<circle cx="8" cy="8" r="2.2"/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4"/>',
  tray: '<path d="M2 9.5 4 3h8l2 6.5V13H2V9.5Z"/><path d="M2 9.5h3.5a2.5 2.5 0 0 0 5 0H14"/>',
  sidebarRight: '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M10 2.5v11"/>',
  sidebarLeft: '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M6 2.5v11"/>',
  plus: '<path d="M8 3v10M3 8h10"/>',
  x: '<path d="m4.5 4.5 7 7M11.5 4.5l-7 7"/>',
  splitRight: '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M8 2.5v11"/>',
  splitDown: '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="M1.5 8h13"/>',
  bubble: '<path d="M2 4a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H6l-2.5 2V9A2 2 0 0 1 2 7V4Z"/><path d="M13 6.5a1.5 1.5 0 0 1 1.5 1.5v2.5A1.5 1.5 0 0 1 13 12v1.8L10.8 12H9"/>',
  terminal: '<rect x="1.5" y="2.5" width="13" height="11" rx="2"/><path d="m4.5 6 2 2-2 2M8.5 10h3"/>',
  hand: '<path d="M5 8V4a1 1 0 0 1 2 0v3M7 7V3a1 1 0 0 1 2 0v4M9 7V4a1 1 0 0 1 2 0v5.5c0 2.5-1.5 4.5-4 4.5-1.6 0-2.6-.8-3.4-2.2L2.3 9.5a1 1 0 0 1 1.7-1L5 10"/>',
  arrowUp: '<path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/>',
  doc: '<path d="M4 1.5h5l3 3v10H4v-13Z"/><path d="M9 1.5v3h3"/>',
  folder: '<path d="M1.5 4a1 1 0 0 1 1-1h3.2l1.5 1.5h6.3a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4Z"/>',
  pencil: '<path d="m10.5 2.5 3 3-8 8-3.5.5.5-3.5 8-8Z"/>',
  play: '<path d="M4.5 3v10l8-5-8-5Z"/>',
  search: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>',
  branch: '<circle cx="4.5" cy="3.5" r="1.6"/><circle cx="4.5" cy="12.5" r="1.6"/><circle cx="11.5" cy="5.5" r="1.6"/><path d="M4.5 5.1v5.8M11.5 7.1c0 2.4-3 2.2-7 3.2"/>',
  check: '<path d="m3.5 8.5 3 3 6-7"/>',
  checkCircle: '<circle cx="8" cy="8" r="6.5" fill="currentColor" stroke="none"/><path d="m5 8.3 2.1 2.1L11 6" stroke="#fff"/>',
  ellipsis: '<circle cx="8" cy="8" r="6.5"/><path d="M5 8h.01M8 8h.01M11 8h.01" stroke-width="2"/>',
  back: '<path d="M10 3 5 8l5 5"/>',
  keyboardDown: '<rect x="1.5" y="2.5" width="13" height="7.5" rx="1.5"/><path d="M4 5h.01M6.5 5h.01M9 5h.01M11.5 5h.01M5 7.5h6M6 12.5l2 1.5 2-1.5"/>',
  turn: '<path d="M3 3v5a2 2 0 0 0 2 2h8M10 7l3 3-3 3"/>',
  signal: '<path d="M2 12v1.5M5.5 9.5v4M9 7v6.5M12.5 4v9.5" stroke-width="2.2"/>',
  wifi: '<path d="M1.5 6.2a9.5 9.5 0 0 1 13 0M3.8 8.7a6.2 6.2 0 0 1 8.4 0M6.2 11.1a2.8 2.8 0 0 1 3.6 0" stroke-width="1.8"/>',
  mac: '<rect x="2" y="2.5" width="12" height="8.5" rx="1.5"/><path d="M6 14h4M8 11v3"/>',
};

// Returns one icon as SVG, at the size asked for.
function icon(name, size = 14, stroke = 1.4) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}

// A filled battery, for the phone's status bar.
function battery() {
  return '<svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.700-1.500-2Z" fill="currentColor" opacity="0.5"/></svg>';
}

/* ---------- The sidebar ---------- */

// The projects, spaces and worktrees every Mac picture shows. One made-up but believable
// day: three projects across three machines.
const TREE = [
  { project: 'Harbor', spaces: [
    { id: 'api', name: 'api', machine: 'Studio', branch: 'main', ahead: 2, state: 'working' },
    { id: 'web', name: 'web', machine: 'Studio', branch: 'main', state: 'blocked', worktrees: [
      { id: 'share', name: 'feature/share-links', state: 'working' },
      { id: 'search', name: 'fix/search-rank', state: 'done', ahead: 3 },
    ] },
    { id: 'ios', name: 'ios', machine: 'MacBook', branch: 'release/2.4', behind: 1, state: 'idle' },
  ] },
  { project: 'Shellac', spaces: [
    { id: 'app', name: 'app', machine: 'MacBook', branch: 'main', ahead: 1, state: 'done' },
    { id: 'site', name: 'site', machine: 'MacBook', branch: 'main', state: 'working' },
  ] },
  { project: 'Ops', spaces: [
    { id: 'backups', name: 'backups', machine: 'Frankfurt', branch: 'main', state: 'idle' },
    { id: 'deploy', name: 'deploy', machine: 'Frankfurt', branch: 'main' },
  ] },
];

// Draws the arrows that say how far a checkout is from its branch on the server.
function drift(s) {
  return (s.behind ? `<span class="down">↓${s.behind}</span>` : '') + (s.ahead ? `<span class="up">↑${s.ahead}</span>` : '');
}

// Draws the Mac sidebar with one space selected.
function sidebar(selected) {
  let rows = '';
  for (const p of TREE) {
    rows += `<div class="proj">${icon('chevron', 9, 2)}${p.project}</div>`;
    for (const s of p.spaces) {
      rows += `<div class="row${s.id === selected ? ' sel' : ''}"><span class="ico">${icon('stack', 13)}</span><div class="grow"><div class="nm">${s.name}</div><div class="sub">${s.machine} · <b>${s.branch}</b>${drift(s)}</div></div>${s.state ? `<i class="dot ${s.state}"></i>` : ''}</div>`;
      (s.worktrees || []).forEach((w, i, all) => {
        rows += `<div class="row wt${w.id === selected ? ' sel' : ''}"><span class="branchline${i === all.length - 1 ? ' last' : ''}"></span><div class="grow"><div class="nm">${w.name}</div></div><span class="sub">${drift(w)}</span>${w.state ? `<i class="dot ${w.state}"></i>` : ''}</div>`;
      });
    }
  }
  return `<div class="side"><div class="lights"><i></i><i></i><i></i></div><div class="tree">${rows}</div><div class="sidefoot"><span class="mach"><i></i>Machines ${icon('chevronUp', 10, 1.8)}</span>${icon('gear', 15)}</div></div>`;
}

/* ---------- Window parts ---------- */

// Draws the title bar: the space's name, where it is, and the two buttons.
function titlebar(title, subtitle, opts = {}) {
  const count = opts.count ?? 2;
  return `<div class="titlebar"><div><div class="t">${title}</div><div class="s">${subtitle}</div></div><span class="sp"></span><span class="tbtn${opts.inbox ? ' on' : ''}">${icon('tray', 16)}${count ? `<span class="badge">${count}</span>` : ''}</span><span class="tbtn${opts.panel ? ' on' : ''}">${icon('sidebarRight', 16)}</span></div>`;
}

// Draws the tab strip. `tabs` is a list of [name, state]; `chat` marks the chat switch.
function tabbar(tabs, selected, chat) {
  const items = tabs.map(([name, state], i) => `<span class="tab${i === selected ? ' sel' : ''}">${state ? `<i class="dot ${state}"></i>` : ''}${name}${i === selected ? `<span class="x">${icon('x', 9, 1.8)}</span>` : ''}</span>`).join('');
  return `<div class="tabbar">${items}<span class="sp"></span><span class="ibtn">${icon('plus', 14)}</span><span class="ibtn">${icon('splitRight', 15)}</span><span class="ibtn">${icon('splitDown', 15)}</span><span class="ibtn${chat ? ' on' : ''}">${icon(chat ? 'terminal' : 'bubble', 15)}</span></div>`;
}

// Wraps the parts of a Mac window. `extra` goes over everything, for pop-ups and sheets.
// `w` and `h` set the window's size; a smaller window makes its words larger in a picture.
let macWindow = function ({ selected, title, subtitle, tabs, tab = 0, chat = false, body, extra = '', top = {}, light = false, panel = '', w = 1320, h = 840 }) {
  return `<div class="win${light ? ' light' : ''}" id="shot" style="width:${w}px;height:${h}px">${sidebar(selected)}<div class="main">${titlebar(title, subtitle, top)}${tabbar(tabs, tab, chat)}<div class="stage">${body}</div>${extra}</div>${panel}</div>`;
};

// One pane. `flex` is its share of the room.
function pane(html, flex = 1, focus = false) {
  return `<div class="pane${focus ? ' focus' : ''}" style="flex:${flex}">${html}</div>`;
}

// A column of panes, one above the other.
function column(panes, flex = 1) {
  return `<div class="col" style="flex:${flex}">${panes.join('')}</div>`;
}

/* ---------- Terminal text ---------- */

// An agent at work in its terminal: the request, the steps, and the line that says it is busy.
const TERM_AGENT = `<div class="term low"><span class="o">✻</span> <span class="w">Claude Code</span>  <span class="d">~/code/harbor/api · main</span>

<span class="d">&gt;</span> Where do we create share links today?

<span class="g">⏺</span> <span class="w">Search</span>(pattern: "share.*link", path: "internal")
  <span class="d">⎿  Found 3 files</span>

<span class="g">⏺</span> In one place: internal/share/handler.go. The create
  handler makes the link and revoke removes it. Nothing
  limits how often an account can call create.

<span class="d">&gt;</span> Add rate limiting to the share-link endpoint.
  60 a minute for each account.

<span class="g">⏺</span> I'll add a token bucket to the share-link routes and
  cover it with tests.

<span class="g">⏺</span> <span class="w">Read</span>(internal/share/handler.go)
  <span class="d">⎿  Read 184 lines</span>

<span class="g">⏺</span> <span class="w">Update</span>(internal/share/handler.go)
  <span class="d">⎿  Updated with 6 additions and 1 removal</span>
<span class="del">     <span class="d">41</span> <span class="r">-</span>   r.Post("/links", h.create)</span>
<span class="add">     <span class="d">41</span> <span class="g">+</span>   r.With(limit.PerAccount(60, time.Minute)).</span>
<span class="add">     <span class="d">42</span> <span class="g">+</span>     Post("/links", h.create)</span>

<span class="g">⏺</span> <span class="w">Bash</span>(go test ./internal/share/...)
  <span class="d">⎿</span>  <span class="g">ok</span>   harbor/internal/share   0.412s

<span class="o">✻ Writing the limiter tests…</span> <span class="d">(2m 14s · esc to interrupt)</span>

<span class="box"><span class="d">&gt;</span> <span class="cur"></span></span>  <span class="d">⏵⏵ accept edits on · 41% context</span></div>`;

// A test run that passes.
const TERM_TESTS = `<div class="term"><span class="d">studio</span> <span class="b">~/code/harbor/api</span> <span class="m">main</span> <span class="d">$</span> go test ./...
<span class="g">ok</span>   harbor/internal/auth      0.218s
<span class="g">ok</span>   harbor/internal/notes     1.034s
<span class="g">ok</span>   harbor/internal/search    0.771s
<span class="g">ok</span>   harbor/internal/share     0.412s
<span class="g">ok</span>   harbor/internal/sync      2.306s
<span class="d">?    harbor/cmd/harbor         [no test files]</span>

<span class="g">PASS</span>  <span class="d">214 tests · 4.9s</span>
<span class="d">studio</span> <span class="b">~/code/harbor/api</span> <span class="m">main</span> <span class="d">$</span> <span class="cur"></span></div>`;

// A server that has been up for a while.
const TERM_SERVER = `<div class="term"><span class="d">studio</span> <span class="b">~/code/harbor/api</span> <span class="m">main</span> <span class="d">$</span> make dev
<span class="c">harbor</span> listening on :8080  <span class="d">env=dev</span>
<span class="d">14:02:11</span> <span class="g">200</span> GET  /api/v1/notes          <span class="d">3.1ms</span>
<span class="d">14:02:11</span> <span class="g">200</span> GET  /api/v1/notebooks      <span class="d">1.4ms</span>
<span class="d">14:02:14</span> <span class="g">201</span> POST /api/v1/share/links    <span class="d">8.7ms</span>
<span class="d">14:02:19</span> <span class="g">200</span> GET  /api/v1/search?q=tax   <span class="d">12.2ms</span>
<span class="d">14:02:26</span> <span class="y">429</span> POST /api/v1/share/links    <span class="d">0.3ms</span>
<span class="d">14:02:31</span> <span class="g">200</span> GET  /api/v1/sync/pull      <span class="d">5.0ms</span>
<span class="d">14:02:40</span> <span class="g">200</span> GET  /api/v1/notes/8c21     <span class="d">2.2ms</span></div>`;

// An agent that stopped to ask before it runs a command.
const TERM_ASK = `<div class="term"><span class="o">✻</span> <span class="w">Claude Code</span>  <span class="d">~/code/harbor/web · main</span>

<span class="d">&gt;</span> Move the share dialog to the new design.

<span class="g">⏺</span> The dialog is done. The new fields need one
  database migration before I can test it.

<span class="box"><span class="y w">Bash command</span>

  npm run migrate

<span class="d">Do you want to proceed?</span>
<span class="b">❯ 1. Yes</span>
  2. Yes, and don't ask again for npm run
  3. No, tell Claude what to do differently</span></div>`;

// A plain shell with a little Git in it.
const TERM_SHELL = `<div class="term"><span class="d">macbook</span> <span class="b">~/code/shellac/site</span> <span class="m">main</span> <span class="d">$</span> git status -sb
<span class="g">## main</span>...origin/main
 <span class="r">M</span> content/_index.md
 <span class="r">M</span> layouts/index.html
<span class="g">A </span> assets/images/hero.png
<span class="d">macbook</span> <span class="b">~/code/shellac/site</span> <span class="m">main</span> <span class="d">$</span> hugo --minify
<span class="d">Start building sites …</span>
Total in 412 ms
<span class="d">macbook</span> <span class="b">~/code/shellac/site</span> <span class="m">main</span> <span class="d">$</span> <span class="cur"></span></div>`;

/* ---------- The chat view ---------- */

// The same piece of work as TERM_AGENT, read as a conversation.
function chatStream(mobile) {
  const group = `<div class="tool"><span class="rail">${icon('stack', mobile ? 14 : 13)}</span><span>Read 2 files, edited 1 file, ran 1 command</span><span class="chev">${icon('chevron', 9, 1.8)}</span></div>`;
  const diff = `<div class="panel"><div class="ph"><span>Changes · internal/share/handler.go</span><span>+6 −1</span></div><pre><span class="del"><i>−</i>r.Post("/links", h.create)</span><span class="add"><i>+</i>r.With(limit.PerAccount(60, time.Minute)).</span><span class="add"><i>+</i>  Post("/links", h.create)</span></pre></div>`;
  const earlier = mobile ? '' : `<div class="you">Where do we create share links today?</div>
  <div class="tool"><span class="rail">${icon('search', 13)}</span><span>Searched the code, read 3 files</span><span class="chev">${icon('chevron', 9, 1.8)}</span></div>
  <div class="ans"><span class="rail"><i class="bead"></i></span><div><p>In one place: <code>internal/share/handler.go</code>. The <code>create</code> handler makes the link and <code>revoke</code> removes it. Nothing limits how often an account can call <code>create</code>.</p></div></div>
  <div class="worked">Worked for 41s · 1:58 PM</div>`;
  return `${earlier}<div class="you">Add rate limiting to the share-link endpoint. 60 a minute for each account.</div>
  <div class="ans"><span class="rail"><i class="bead"></i></span><div><p>I'll add a token bucket to the share-link routes and cover it with tests.</p></div></div>
  ${group}
  ${mobile ? '' : diff}
  <div class="ans"><span class="rail"><i class="bead"></i></span><div><p>Done. Each account now gets <strong>60 new share links a minute</strong>. After that the endpoint answers <code>429</code> with a <code>Retry-After</code> header.</p><ul><li>The limit lives in <code>internal/limit</code>, so other routes can use it.</li><li>Four new tests cover the edges. All 214 pass.</li></ul></div></div>
  <div class="worked">Worked for 3m 12s · 2:04 PM</div>`;
}

// The message box and the line under it.
function composer(text, placeholder) {
  return `<div class="composer"><span class="plus">${icon('plus', 14, 1.7)}</span><span class="txt${text ? '' : ' ph'}">${text || placeholder}</span><span class="send${text ? '' : ' off'}">${icon('arrowUp', 14, 2)}</span></div>
  <div class="statusline"><span>Fable 5.2 ${icon('updown', 9, 1.6)}</span><span>High ${icon('updown', 9, 1.6)}</span><span class="sp"></span><span>${icon('branch', 11, 1.5)} main</span><span><i class="ring"></i>41%</span></div>`;
}

/* ---------- The agents list ---------- */

// Every agent the pictures know about, most urgent first.
const AGENTS = [
  { need: true, state: 'blocked', name: 'Claude Code', where: 'Harbor › web · Studio', msg: 'Wants to run: npm run migrate' },
  { need: true, state: 'blocked', name: 'Codex', where: 'Ops › deploy · Frankfurt', msg: 'Asks which region to roll out first' },
  { state: 'working', name: 'Claude Code', where: 'Harbor › api · Studio', msg: 'Writing the limiter tests' },
  { state: 'working', name: 'Claude Code', where: 'Harbor › feature/share-links · Studio', msg: 'Building the share dialog' },
  { state: 'working', name: 'Claude Code', where: 'Shellac › site · MacBook', msg: 'Drafting the release notes' },
  { state: 'done', name: 'Claude Code', where: 'Harbor › fix/search-rank · Studio', msg: 'Search ranking fixed. 3 commits ready to push.' },
];

// The words the app shows for each state.
const STATE_TITLE = { blocked: 'Needs you', working: 'Working', done: 'Done', idle: 'Idle', error: 'Error' };

// Draws the agents list the way the Mac shows it: a pop-up under the tray button.
function inboxPop() {
  const row = (a) => `<div class="it${a.need ? ' need' : ''}"><i class="dot ${a.state}"></i><div><div class="l1">${a.name}<span style="color:var(--${a.state})">${STATE_TITLE[a.state]}</span></div><div class="l2">${a.where}</div><div class="l3">${a.msg}</div></div></div>`;
  return `<div class="pop inbox"><h4>Agents</h4><div class="list"><div class="hd">NEEDS YOU</div>${AGENTS.filter((a) => a.need).map(row).join('')}<div class="hd" style="padding-top:10px">OTHERS</div>${AGENTS.filter((a) => !a.need).map(row).join('')}</div></div>`;
}

/* ---------- The right panel ---------- */

// The Git panel: what changed, one file's changes, and the commit box.
function gitPanel() {
  const file = (on, path, st, checked) => `<div class="chg${on ? ' on' : ''}"><span class="ck${checked ? ' y' : ''}">${checked ? icon('check', 10, 2.2) : ''}</span><span class="p"><i>${path[0]}</i>${path[1]}</span><span class="st ${st}">${st}</span></div>`;
  return `<div class="rpanel"><div class="seg"><span>Files</span><span class="on">Changes</span><span>History</span></div>
  <div class="rhd"><span>4 CHANGED FILES</span><span>main ↑2</span></div>
  ${file(true, ['internal/share/', 'handler.go'], 'M', true)}
  ${file(false, ['internal/limit/', 'bucket.go'], 'A', true)}
  ${file(false, ['internal/limit/', 'bucket_test.go'], 'A', true)}
  ${file(false, ['docs/', 'api.md'], 'M', false)}
  <div class="diff"><div class="fh"><span>handler.go</span><span><span class="up" style="display:inline;padding:0">+6</span> <span class="down" style="display:inline;padding:0;color:var(--error)">−1</span></span></div><span class="hk">@@ -38,7 +38,12 @@ func (h *Handler) Routes(r chi.Router) {</span><span><i class="ln">38</i>  r.Route("/share", func(r chi.Router) {</span><span><i class="ln">39</i>    r.Use(h.auth.Required)</span><span><i class="ln">40</i></span><span class="del"><i class="ln">41</i>−   r.Post("/links", h.create)</span><span class="add"><i class="ln">41</i>+   r.With(limit.PerAccount(60, time.Minute)).</span><span class="add"><i class="ln">42</i>+     Post("/links", h.create)</span><span><i class="ln">43</i>    r.Get("/links", h.list)</span><span><i class="ln">44</i>    r.Delete("/links/{id}", h.revoke)</span><span><i class="ln">45</i>  })</span><span><i class="ln">46</i>}</span></div>
  <div class="commit"><div class="msg">Limit new share links to 60 a minute per account</div><div class="acts"><span class="bt">Commit 3 Files</span><span class="bt q">Push</span></div></div></div>`;
}

// The file panel: a folder, a search box, and one file shown read-only.
function filePanel() {
  const f = (cls, ic, name, pad = 0) => `<div class="${cls}" style="padding-left:${8 + pad}px">${icon(ic, 13)}${name}</div>`;
  return `<div class="rpanel"><div class="seg"><span class="on">Files</span><span>Changes</span><span>History</span></div>
  <div class="find">${icon('search', 12)}Find a file  ⌘P</div>
  <div class="files">${f('fold', 'folder', 'cmd')}${f('fold', 'folder', 'internal')}${f('fold', 'folder', 'limit', 16)}${f('on', 'doc', 'bucket.go', 32)}${f('', 'doc', 'bucket_test.go', 32)}${f('fold', 'folder', 'share', 16)}${f('', 'doc', 'go.mod')}${f('', 'doc', 'Makefile')}</div>
  <div class="code"><span class="l"><i class="n">1</i><span class="k">package</span> limit</span><span class="l"><i class="n">2</i></span><span class="l"><i class="n">3</i><span class="cm">// PerAccount lets each account make n calls</span></span><span class="l"><i class="n">4</i><span class="cm">// in every window, and no more.</span></span><span class="l"><i class="n">5</i><span class="k">func</span> <span class="f">PerAccount</span>(n <span class="t">int</span>, window time.<span class="t">Duration</span>) Middleware {</span><span class="l"><i class="n">6</i>  buckets := <span class="f">newStore</span>(n, window)</span><span class="l"><i class="n">7</i>  <span class="k">return func</span>(next http.<span class="t">Handler</span>) http.<span class="t">Handler</span> {</span><span class="l"><i class="n">8</i>    <span class="k">return</span> http.<span class="f">HandlerFunc</span>(<span class="k">func</span>(w, r) {</span><span class="l"><i class="n">9</i>      id := auth.<span class="f">AccountID</span>(r.<span class="f">Context</span>())</span><span class="l"><i class="n">10</i>      <span class="k">if</span> !buckets.<span class="f">Take</span>(id) {</span><span class="l"><i class="n">11</i>        w.<span class="f">Header</span>().<span class="f">Set</span>(<span class="s">"Retry-After"</span>, <span class="s">"60"</span>)</span><span class="l"><i class="n">12</i>        http.<span class="f">Error</span>(w, <span class="s">"slow down"</span>, <span class="t">429</span>)</span><span class="l"><i class="n">13</i>        <span class="k">return</span></span><span class="l"><i class="n">14</i>      }</span><span class="l"><i class="n">15</i>      next.<span class="f">ServeHTTP</span>(w, r)</span></div></div>`;
}

/* ---------- Phone and tablet parts ---------- */

// The phone's status bar.
function statusBar() {
  return `<div class="sbar"><span>9:41</span><span class="r">${icon('signal', 17)}${icon('wifi', 17)}${battery()}</span></div>`;
}

// Wraps a screen in the iPhone's body.
function phone(inner, light) {
  return `<div class="phone${light ? ' light' : ''}" id="shot"><div class="island"></div><div class="scr">${statusBar()}${inner}<div class="homebar"></div></div></div>`;
}

// The spaces list rows, shared by the phone and the tablet.
function mobileSpaces(selected) {
  let out = '';
  for (const p of TREE) {
    out += `<div class="msec"><span>${p.project}</span>${icon('plus', 15, 1.8)}</div><div class="mlist">`;
    for (const s of p.spaces) {
      out += `<div class="mrow${s.id === selected ? ' sel' : ''}"><span class="ico">${icon('stack', 16)}</span><div class="grow"><div class="nm">${s.name}</div><div class="sub">${s.machine} · ${icon('branch', 10, 1.5)} ${s.branch} ${drift(s)}</div></div>${s.state ? `<i class="dot ${s.state}"></i>` : ''}<span class="chev">${icon('chevron', 12, 1.8)}</span></div>`;
      for (const w of s.worktrees || []) {
        out += `<div class="mrow wt${w.id === selected ? ' sel' : ''}"><span class="ico">${icon('turn', 14)}</span><div class="grow"><div class="nm">${w.name}</div></div>${w.state ? `<i class="dot ${w.state}"></i>` : ''}<span class="chev">${icon('chevron', 12, 1.8)}</span></div>`;
      }
    }
    out += '</div>';
  }
  return out;
}

// The bar at the top of the spaces list: settings, the agents tray with its count, and New Space.
function spacesNav() {
  return `<div class="nav"><span class="grp">${icon('gear', 21, 1.5)}</span><span class="grp"><span class="traybtn">${icon('tray', 22, 1.5)}<b>2</b></span>${icon('plus', 21, 1.8)}</span></div>`;
}

// The bar at the top of a space on the phone.
function phoneNav(title, sub, chat) {
  return `<div class="nav"><span class="grp">${icon('back', 20, 2)}</span><span class="ttl">${title}<small>${sub}</small></span><span class="grp">${icon('folder', 19, 1.5)}${icon('branch', 19, 1.5)}${icon(chat ? 'terminal' : 'bubble', 19, 1.5)}</span></div>`;
}

// The phone's tab strip.
function phoneTabs(tabs, selected) {
  return `<div class="mtabs">${tabs.map(([name, state], i) => `<span class="tab${i === selected ? ' sel' : ''}">${state ? `<i class="dot ${state}"></i>` : ''}${name}</span>`).join('')}<span class="sp" style="flex:1"></span><span class="ibtn">${icon('plus', 16)}</span></div>`;
}

// The keys the phone adds above its keyboard, for what a terminal needs.
function keybar() {
  return `<div class="keybar"><span>esc</span><span>tab</span><span>ctrl</span><span>↑</span><span>↓</span><span>←</span><span>→</span><span class="sp"></span><span>${icon('keyboardDown', 17)}</span></div>`;
}

// The phone's own keyboard, drawn plainly.
function keyboard() {
  const line = (keys) => keys.split('').map((k) => `<span>${k}</span>`).join('');
  return `<div class="kbd"><div class="kr">${line('qwertyuiop')}</div><div class="kr">${line('asdfghjkl')}</div><div class="kr"><span class="fn">⇧</span>${line('zxcvbnm')}<span class="fn">⌫</span></div><div class="kr"><span class="fn">123</span><span class="space">space</span><span class="ret">return</span></div></div>`;
}

/* ---------- The scenes ---------- */

const API_TABS = [['claude', 'working'], ['server', null], ['psql', null]];

const SCENES = {
  // The hero: an agent at work, tests beside it, the server under them.
  'mac-main': () => macWindow({
    selected: 'api', title: 'api', subtitle: 'Harbor · Studio · ~/code/harbor/api', tabs: API_TABS,
    body: pane(TERM_AGENT, 1.25, true) + column([pane(TERM_TESTS, 1), pane(TERM_SERVER, 1)], 1),
  }),

  // The same window with the agents list open.
  'mac-agents': () => macWindow({
    selected: 'api', title: 'api', subtitle: 'Harbor · Studio · ~/code/harbor/api', tabs: API_TABS, top: { inbox: true },
    body: pane(TERM_AGENT, 1.25, true) + column([pane(TERM_TESTS, 1), pane(TERM_SERVER, 1)], 1),
    extra: inboxPop(),
  }),

  // One pane flipped to the chat view.
  'mac-chat': () => macWindow({
    selected: 'api', title: 'api', subtitle: 'Harbor · Studio · ~/code/harbor/api', tabs: [['claude', 'done'], ['server', null], ['psql', null]], chat: true, top: { count: 2 },
    body: pane(`<div class="chat"><div class="stream"><div class="chatcol">${chatStream(false)}</div></div>${composer('', 'Message Claude Code')}</div>`, 1, false),
  }),

  // The chat with the slash command list open.
  'mac-slash': () => macWindow({
    selected: 'api', title: 'api', subtitle: 'Harbor · Studio · ~/code/harbor/api', tabs: [['claude', 'done'], ['server', null], ['psql', null]], chat: true,
    body: pane(`<div class="chat"><div class="stream"><div class="chatcol">${chatStream(false)}</div></div><div class="slash"><div class="on"><b>/review</b><span>Review the changes on this branch</span></div><div><b>/release-notes</b><span>Write the notes for the next release</span></div><div><b>/resume</b><span>Pick up an earlier conversation</span></div><div><b>/rewind</b><span>Go back to an earlier point</span></div></div>${composer('/re', '')}</div>`, 1, false),
  }),

  // An agent that waits for a yes, with the Mac's notification over it.
  'mac-needs-you': () => macWindow({
    selected: 'web', title: 'web', subtitle: 'Harbor · Studio · ~/code/harbor/web', tabs: [['claude', 'blocked'], ['vite', null]],
    body: pane(TERM_ASK, 1.2, true) + pane(`<div class="term"><span class="d">studio</span> <span class="b">~/code/harbor/web</span> <span class="m">main</span> <span class="d">$</span> npm run dev

  <span class="g w">VITE</span> <span class="g">v7.1.4</span>  <span class="d">ready in</span> 318 ms

  <span class="g">➜</span>  <span class="w">Local:</span>   <span class="c">http://localhost:5173/</span>
  <span class="g">➜</span>  <span class="w">Network:</span> <span class="c">http://studio.local:5173/</span>

<span class="d">2:01:07 PM</span> <span class="c">[vite]</span> <span class="g">hmr update</span> <span class="d">/src/share/Dialog.vue</span>
<span class="d">2:01:44 PM</span> <span class="c">[vite]</span> <span class="g">hmr update</span> <span class="d">/src/share/Dialog.vue</span></div>`, 1),
  }),

  // Files and Git changes beside the terminals.
  'mac-git': () => macWindow({
    selected: 'api', title: 'api', subtitle: 'Harbor · Studio · ~/code/harbor/api', tabs: API_TABS, top: { panel: true },
    body: column([pane(TERM_AGENT, 1.7, true), pane(TERM_TESTS, 1)], 1), panel: gitPanel(),
  }),

  // The file panel, in the light theme.
  'mac-files': () => macWindow({
    selected: 'api', title: 'api', subtitle: 'Harbor · Studio · ~/code/harbor/api', tabs: API_TABS, top: { panel: true }, light: true,
    body: column([pane(TERM_AGENT, 1.7, true), pane(TERM_TESTS, 1)], 1), panel: filePanel(),
  }),

  // The sheet that makes a worktree.
  'mac-worktree': () => macWindow({
    selected: 'web', title: 'web', subtitle: 'Harbor · Studio · ~/code/harbor/web', tabs: [['claude', 'blocked'], ['vite', null]],
    body: pane(TERM_ASK, 1.2) + pane(TERM_SHELL, 1),
    extra: `<div class="dim"></div><div class="pop sheet"><h4>New Worktree</h4><p>A worktree is a second checkout of the same repository on its own branch. It is created in ~/.shellac/worktrees on the machine.</p><div class="frm"><label>Branch</label><div class="inp fc">feature/share-links</div><label>Start From</label><div class="inp ui">Current commit ${icon('updown', 11, 1.6)}</div></div><div class="acts"><span class="bt">Cancel</span><span class="bt pri">Create</span></div></div>`,
  }),

  // The sheet that adds a machine, after the work is done.
  'mac-machine': () => macWindow({
    selected: 'backups', title: 'backups', subtitle: 'Ops · Frankfurt · ~/ops/backups', tabs: [['shell', null]],
    body: pane(`<div class="term"><span class="d">frankfurt</span> <span class="b">~/ops/backups</span> <span class="m">main</span> <span class="d">$</span> <span class="cur"></span></div>`, 1),
    extra: `<div class="dim"></div><div class="pop sheet"><h4>Frankfurt Is Ready</h4><p>Shellac connects to this machine with SSH and talks to Herdr Core there. Your terminals keep running on the machine when the app is closed.</p><div class="steps"><div>${icon('checkCircle', 16)}Signed in with this Mac's SSH key</div><div>${icon('checkCircle', 16)}Added the Shellac key for your other devices</div><div>${icon('checkCircle', 16)}Installed Herdr Core</div><div>${icon('checkCircle', 16)}Connected</div></div><div class="acts"><span class="bt pri">Done</span></div></div>`,
  }),

  // The command palette.
  'mac-palette': () => macWindow({
    selected: 'api', title: 'api', subtitle: 'Harbor · Studio · ~/code/harbor/api', tabs: API_TABS,
    body: pane(TERM_AGENT, 1.25, true) + column([pane(TERM_TESTS, 1), pane(TERM_SERVER, 1)], 1),
    extra: `<div class="dim"></div><div class="pop palette"><div class="q">${icon('search', 16)}<span>share</span></div><div class="res"><div class="on">${icon('stack', 14)}Harbor › feature/share-links<span>Studio</span></div><div>${icon('stack', 14)}Harbor › web<span>Studio</span></div><div>${icon('branch', 14)}New Worktree…<span>⇧⌘N</span></div><div>${icon('splitRight', 14)}Split Right<span>⌘D</span></div><div>${icon('bubble', 14)}Show Chat<span>⌘/</span></div></div></div>`,
  }),

  // The light theme, with four panes.
  'mac-light': () => macWindow({
    selected: 'site', title: 'site', subtitle: 'Shellac · MacBook · ~/code/shellac/site', tabs: [['claude', 'working'], ['hugo', null]], light: true, top: { count: 2 },
    body: pane(TERM_AGENT.replace('~/code/harbor/api · main', '~/code/shellac/site · main'), 1.25, true) + column([pane(TERM_SHELL, 1), pane(TERM_TESTS.replaceAll('studio', 'macbook'), 1)], 1),
  }),

  // The Mac's notification by itself.
  'note': () => `<div class="note" id="shot"><img src="../assets/images/icon.png" alt=""><div><div class="a">Claude Code needs you<span>now</span></div><div class="b">Harbor › web</div><div class="c">Wants to run: npm run migrate</div></div></div>`,

  // The phone: every space on every machine.
  'iphone-spaces': () => phone(`${spacesNav()}<div class="big">Spaces</div><div style="flex:1;overflow:hidden">${mobileSpaces()}</div>`),

  // The phone: the chat view, answering an agent.
  'iphone-chat': () => phone(`${phoneNav('api', 'Harbor · Studio', true)}${phoneTabs([['claude', 'done'], ['server', null], ['psql', null]], 0)}<div class="mchat">${chatStream(true)}</div>${composer('Nice. Now add it to the docs.', '')}`),

  // The phone: an agent that waits for a yes.
  'iphone-ask': () => phone(`${phoneNav('web', 'Harbor · Studio', true)}${phoneTabs([['claude', 'blocked'], ['vite', null]], 0)}<div class="mchat"><div class="you">Move the share dialog to the new design.</div><div class="tool"><span class="rail">${icon('stack', 14)}</span><span>Read 6 files, edited 3 files</span><span class="chev">${icon('chevron', 9, 1.8)}</span></div><div class="ans"><span class="rail"><i class="bead"></i></span><div><p>The dialog is done. The new fields need one database migration before I can test it.</p></div></div></div><div class="ask">${icon('hand', 18, 1.5)}<span>Claude Code asks to run <code style="font-family:var(--mono);font-size:13px">npm run migrate</code></span><span class="sp"></span><span class="abtn">Answer</span></div>${composer('', 'Message Claude Code')}`),

  // The phone: a real terminal, with the extra keys.
  'iphone-terminal': () => phone(`${phoneNav('api', 'Harbor · Studio', false)}${phoneTabs([['claude', 'working'], ['server', null], ['psql', null]], 1)}<div class="mterm">${TERM_SERVER.replace('<div class="term">', '<div class="term">').replace(/  <span class="d">([\d.]+ms)<\/span>/g, '')}</div>${keybar()}${keyboard()}`),

  // The phone: who needs you.
  'iphone-agents': () => phone(`${spacesNav()}<div class="big">Spaces</div><div style="flex:1;overflow:hidden;opacity:.35">${mobileSpaces()}</div><div class="msheet"><div class="grab"></div><div class="nav" style="margin-top:4px"><span></span><span class="ttl">Agents</span><span style="font-weight:600">Done</span></div><div class="msec" style="padding-top:8px"><span>Needs You</span></div><div class="mlist">${AGENTS.filter((a) => a.need).map((a) => `<div class="arow"><i class="dot ${a.state}"></i><div><div class="l1">${a.name}<span style="color:var(--${a.state})">${STATE_TITLE[a.state]}</span></div><div class="l2">${a.where}</div><div class="l3">${a.msg}</div></div></div>`).join('')}</div><div class="msec"><span>Others</span></div><div class="mlist">${AGENTS.filter((a) => !a.need).map((a) => `<div class="arow"><i class="dot ${a.state}"></i><div><div class="l1">${a.name}<span style="color:var(--${a.state})">${STATE_TITLE[a.state]}</span></div><div class="l2">${a.where}</div><div class="l3">${a.msg}</div></div></div>`).join('')}</div></div>`),

  // The tablet: the list at the left, two panes at the right.
  'ipad-space': () => `<div class="pad" id="shot"><div class="scr"><div class="side" style="background:var(--sidebar)">${spacesNav()}<div class="big">Spaces</div><div style="flex:1;overflow:hidden">${mobileSpaces('api')}</div></div><div class="main"><div class="padtop"><span style="color:var(--accent)">${icon('sidebarLeft', 19, 1.5)}</span><span class="t" style="margin-left:10px">api</span>${[['claude', 'done'], ['server', null], ['psql', null]].map(([n, s], i) => `<span class="tab${i === 0 ? ' sel' : ''}" style="height:30px;font-size:14px">${s ? `<i class="dot ${s}"></i>` : ''}${n}</span>`).join('')}<span class="sp"></span><span class="ic">${icon('folder', 19, 1.5)}</span><span class="ic">${icon('branch', 19, 1.5)}</span><span class="ic">${icon('terminal', 19, 1.5)}</span><span class="ic">${icon('ellipsis', 19, 1.5)}</span></div><div class="stage">${pane(`<div class="chat"><div class="stream"><div class="chatcol" style="padding:0 18px">${chatStream(false)}</div></div>${composer('', 'Message Claude Code')}</div>`, 1.15)}${pane(TERM_SERVER, 1)}</div></div></div></div>`,
};

// Smaller windows of the same scenes, for places where the picture is shown small.
const COMPACT = { 'mac-machine': [960, 620], 'mac-agents': [1040, 690], 'mac-chat': [1040, 720], 'mac-slash': [1040, 720], 'mac-light': [1060, 680], 'mac-worktree': [900, 560], 'mac-git': [1040, 660], 'mac-files': [1040, 660], 'mac-needs-you': [1000, 640], 'mac-palette': [1040, 680] };
for (const [name, [w, h]] of Object.entries(COMPACT)) {
  const full = SCENES[name];
  SCENES[`${name}-s`] = () => {
    // The scene is drawn again with the window size swapped in.
    const original = macWindow;
    macWindow = (opts) => original({ ...opts, w, h });
    try { return full(); } finally { macWindow = original; }
  };
}

// The cards that social sites show when someone shares a link. They follow the site's
// flat look: white, near-black type, one accent, and the app on a light gray stage.
const OG_INK = '#1d1d1f';
const OG_SOFT = '#6e6e73';
const OG_ACCENT = '#b5460f';
const OG_MIST = '#f5f5f7';

// The brand mark in the top left corner of every card.
const ogBrand = () => `<div style="position:absolute;left:64px;top:60px;display:flex;align-items:center;gap:14px"><img src="../assets/images/icon.png" alt="" style="width:56px;height:56px;border-radius:13px;box-shadow:0 1px 2px rgba(0,0,0,.12),0 6px 16px -6px rgba(0,0,0,.25)"><span style="font-size:30px;font-weight:600;letter-spacing:-.02em;color:${OG_INK}">Shellac</span></div>`;

// The gray stage on the right half of every card.
const ogStage = (inner = '') => `<div style="position:absolute;left:600px;top:32px;width:568px;height:566px;border-radius:32px;background:${OG_MIST};overflow:hidden">${inner}</div>`;

// The main card: the line, and the app on the stage.
SCENES['og'] = () => `<div id="shot" style="position:relative;width:1200px;height:630px;overflow:hidden;background:#fff;font-family:var(--ui)">
  ${ogBrand()}
  <div style="position:absolute;left:64px;top:196px;width:500px">
    <div style="font-size:66px;line-height:1.04;font-weight:600;letter-spacing:-.03em;color:${OG_INK}">The finish coat for your shells.</div>
    <div style="margin-top:24px;font-size:25px;line-height:1.4;color:${OG_SOFT};letter-spacing:-.01em">Every terminal and coding agent, on every machine, in one calm window.</div>
    <div style="margin-top:30px;font-size:21px;font-weight:600;color:${OG_ACCENT}">Free for Mac, iPhone and iPad</div>
  </div>
  ${ogStage(`<div style="position:absolute;left:44px;top:92px;transform:scale(.62);transform-origin:top left;filter:drop-shadow(0 18px 30px rgba(0,0,0,.22))">${SCENES['mac-agents-s']().replace('id="shot"', '')}</div>`)}
</div>`;

// The blank card the site build fills in for each page: a label and a title on the left,
// a picture on the stage. The address sits at the bottom left.
SCENES['og-base'] = () => `<div id="shot" style="position:relative;width:1200px;height:630px;overflow:hidden;background:#fff;font-family:var(--ui)">
  ${ogBrand()}
  <div style="position:absolute;left:64px;bottom:56px;font-size:22px;color:${OG_SOFT};letter-spacing:-.01em">shellacapp.com</div>
  ${ogStage()}
</div>`;

// The shape of the stage, white on black, so the build can cut a photo to its rounded corners.
SCENES['og-mask'] = () => `<div id="shot" style="width:568px;height:566px;background:#000"><div style="width:100%;height:100%;border-radius:32px;background:#fff"></div></div>`;

// Shows the scene named in the address, or a list of every scene.
const wanted = new URLSearchParams(location.search).get('scene');
if (wanted && SCENES[wanted]) {
  document.body.innerHTML = SCENES[wanted]();
} else {
  document.body.innerHTML = Object.keys(SCENES).map((name) => `<p style="font-size:16px;padding:4px"><a style="color:#3b93ff" href="?scene=${name}">${name}</a></p>`).join('');
}
window.SCENE_NAMES = Object.keys(SCENES);
