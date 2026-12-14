---
# herdr-vs-tmux-vs-cmux.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Herdr vs tmux vs cmux: what's the difference?"
seoTitle: "Herdr vs tmux vs cmux: what's the difference?"
description: "Herdr vs tmux vs cmux, explained plainly. What each one is, what it knows about coding agents, where it runs, what it costs, and who should pick which."
date: 2026-11-10
lastmod: 2026-12-13
cover: "bench"
coverAlt: "A tidy woodshop with a maple workbench and a wall of neatly hung hand tools in morning light"
faq:
  - q: "Is Herdr a replacement for tmux?"
    a: "For agent work, it can be. Both keep terminals running after you close the window. Herdr also knows which agent is working, done or waiting. tmux is smaller, older and runs almost anywhere."
  - q: "What is the difference between Herdr and Herdr Core?"
    a: "Herdr Core is a headless runtime that keeps terminals alive on a machine. Herdr is the desktop app built on it. Other apps, such as Shellac, can be clients for Herdr Core too."
  - q: "Is cmux free?"
    a: "cmux is open source and has had a free plan. Its older pricing page lists paid plans from $15 a month, and its newer pricing page says pricing is coming soon, as of December 2026. Check its site for the current answer."
  - q: "Do any of these work on Windows?"
    a: "Herdr does: its desktop app and Herdr Core both run on Windows. tmux runs on Linux, macOS and the BSDs. cmux is a Mac app."
---

Three names keep coming up when people talk about running coding agents in a terminal. They sound alike. They are not alike.

Here is what each one is, in plain words.

## The short version

- **tmux** keeps terminals running. That is all it does, and it does it very well.
- **Herdr** keeps terminals running and knows what the agents in them are doing.
- **cmux** is a Mac app that puts terminals, agent chats and a browser in one window.

If you only read one line: tmux is a tool, Herdr is a runtime with apps on top, cmux is a workspace.

## tmux

tmux is a terminal multiplexer. You start a session, run things in it, detach, and the session keeps running. Later you attach again from anywhere.

```sh
tmux new -s work      # start a session
# Ctrl-b then d       # detach; everything keeps running
tmux attach -t work   # come back
```

It is free, under the ISC license, and it runs on Linux, macOS and the BSDs. It has been around a long time and it will be around a long time more.

What tmux does not do is know anything about agents. A pane where Claude Code is working looks the same as a pane where Claude Code has waited an hour for you. There is no app, and no phone app. To check in from a phone you use an SSH app and attach.

People who love tmux really love it. People who don't usually mean the key chords.

## Herdr

"Herdr" is three things, and it helps to pull them apart.

**Herdr Core** is the part underneath. Its own page calls it a terminal runtime for coding agents. It is headless: it keeps terminals alive on a machine and draws nothing. It runs on macOS, Linux and Windows. Clients connect to it, including over SSH, and the way they talk to it is published, with a section on building your own client.

**Herdr, the app,** is a native desktop app built on Core, for macOS on Apple silicon, Linux and Windows. Its idea is that you shape it by asking: an agent edits plain config files, and there is a gallery of layouts and mods.

**Herdr, the terminal app,** is the original, which runs inside a terminal. It has its own server and does not share agents with the app or with Core.

What they add over tmux:

- **Agent status.** Working, done, needs you. Agents report it through an open protocol. An agent that does not speak it simply runs with no status.
- **Phone apps.** Free, for iPhone, iPad and Android. They connect straight to Herdr Core over SSH, with no Herdr account and no server of theirs in between.
- **Remote machines.** Any machine you can reach over SSH.

Agents survive the app quitting, updating or crashing. After the machine itself reboots, panes come back as fresh shells and the agents are not resumed.

All of it is free and open source, under Apache 2.0.

## cmux

cmux calls itself the open-source multiplexer for agentic work. It is a native Mac app for Apple silicon on macOS 14 or later, and it draws its terminals with libghostty, the engine from Ghostty.

It goes wider than the other two:

- Terminals for any agent that runs in one.
- Chat tabs for agents that support the Agent Client Protocol.
- Notification rings and a Dock badge when something wants you.
- A built-in browser.
- Machines over SSH and Tailscale, and paid cloud machines.
- A command line tool and MCP tools.

There is an iPhone app in beta on TestFlight.

On whether sessions outlive the app: cmux's homepage says terminals keep running through a quit, an update or a crash. Its README describes a relaunch that restores the layout but not live processes. Those may describe different builds, so check which one you have before you count on it.

cmux is GPL-3.0-or-later, with its server and relay parts under the Business Source License. On price, the older pricing page lists a free plan and paid plans from $15 a month, and the newer pricing page says "Coming soon," as of December 2026.

## Side by side

| | tmux | Herdr | cmux |
|---|---|---|---|
| What it is | A terminal multiplexer | A runtime, with a desktop app on top | A Mac workspace app |
| Runs on | Linux, macOS, BSDs | macOS, Linux, Windows | macOS on Apple silicon |
| Knows what agents are doing | No | Yes: working, done, needs you | Yes: rings and a Dock badge |
| Sessions outlive the window | Yes | Yes, until the machine reboots | Check your build |
| Remote machines | It runs where you SSH to | Over SSH | Over SSH and Tailscale |
| Phone | Any SSH app | Free iPhone, iPad and Android apps | iPhone app in beta |
| Built-in browser | No | No | Yes |
| License | ISC | Apache 2.0 | GPL-3.0-or-later, parts BSL |
| Price | Free | Free | Free plan, paid plans listed |

## Which should you pick?

**Pick tmux** if you want the smallest thing that works, on every machine you will ever touch, and you are happy to check on agents by looking. If you are comfortable with it today, you do not have to leave.

**Pick Herdr** if you run agents on more than one machine, on more than one kind of computer, and you want to know which agent needs you. It is also the pick if you enjoy shaping your own tool.

**Pick cmux** if you work on one Mac and want terminals, agent chats and a browser in a single window.

You can also mix. tmux inside any of them works fine, though once something else keeps your terminals alive, most people find they stop reaching for it. We wrote about that in [Shellac and tmux](/compare/tmux/).

## Where Shellac fits

We make Shellac, so here is where it sits, without the sales pitch.

Shellac is not a fourth thing in that table. It is a **client for Herdr Core**: a native Mac app, with an iPhone and iPad app in App Store review, that connects to Core on each of your machines over SSH. Core keeps the terminals running. Shellac is the window you look through. If a machine has no Core, Shellac installs it.

Herdr's own app and Shellac sit on the same runtime and make different choices. Herdr runs on Windows, Linux and Android, and is built to be reshaped. Shellac is Mac, iPhone and iPad only, and comes with opinions: projects and spaces in a sidebar, [a chat view for Claude Code](/features/chat-view/), [worktrees in one step](/features/worktrees/), files and Git changes in a side panel, and Mac notifications when an agent needs you.

It is free and open source, with no account. The longer, fair comparisons are at [Shellac and Herdr](/compare/herdr/) and [Shellac and cmux](/compare/cmux/), and there is a page on [what Herdr Core is](/herdr-core/).

None of these is wrong. They are different amounts of tool. Pick the smallest one that stops you from babysitting.
