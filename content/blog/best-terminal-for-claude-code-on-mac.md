---
# best-terminal-for-claude-code-on-mac.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "The best terminal for Claude Code on a Mac"
seoTitle: "The best terminal for Claude Code on a Mac: 8 honest picks"
description: "The best terminal for Claude Code on a Mac depends on how many agents you run. An honest look at eight options, and which one fits which kind of person."
date: 2026-10-27
lastmod: 2026-12-13
cover: "maple"
coverAlt: "A wide panel of honey-colored maple with a glossy coat of shellac and a soft streak of window light"
faq:
  - q: "What is the best terminal for Claude Code on a Mac?"
    a: "For one agent on one Mac, any good terminal works: Ghostty and iTerm2 are both solid picks. Once you run several agents, or agents on other machines, pick a tool that keeps sessions alive and shows which agent needs you."
  - q: "Does Claude Code work in the Mac's built-in Terminal?"
    a: "Yes. Claude Code runs in any terminal. If Shift+Enter does not make a new line in yours, run `/terminal-setup` inside Claude Code."
  - q: "Do I need a special terminal to run more than one Claude Code?"
    a: "No. Tabs and tmux will do it. A tool made for agents saves you the part where you click through every tab to find the one that is waiting."
  - q: "Is Shellac a terminal?"
    a: "It shows real terminals, but it is better described as a window onto terminals that live on your machines in Herdr Core. That is why they keep running when Shellac is closed."
---

There is no one best terminal for Claude Code. There is a best one for how you work.

If you run one agent on one Mac, almost anything will do, and you can stop reading after the next section. If you run six across three machines, the list gets short fast.

## What matters when an agent lives in your terminal

Four things. The first is table stakes. The other three are where the tools differ.

**It draws and types correctly.** Claude Code paints a full-screen interface. The terminal needs good color and correct key handling. Every terminal on this list passes. One tip: if Shift+Enter does not give you a new line, run this inside Claude Code:

```
/terminal-setup
```

**Sessions outlive the window.** An agent can work for an hour. If closing a window, or the lid, kills it, you will learn to be scared of your own laptop.

**You can tell who needs you.** An agent that is waiting for a yes looks exactly like one that is busy, unless the tool tells you.

**It reaches your other machines.** A lot of real work runs on a second Mac or a Linux box.

## The terminals

### Terminal

The one that comes with macOS. It is there, it is stable, and Claude Code runs in it. It has tabs and windows and not much else. Add tmux and it will keep sessions alive.

Good for: trying Claude Code today without installing anything.

### iTerm2

The Mac terminal a lot of us used for a decade. Free and open source. Split panes, profiles, search, and a deep settings window. It also has a tmux mode that shows tmux windows as native tabs, which is the nicest way I know to use tmux on a Mac.

Good for: people who want one well-worn terminal with every option.

### Ghostty

A fast, native, open source terminal. It feels like a Mac app, it stays out of the way, and its defaults are good. Its engine, libghostty, is what a few of the newer tools below use to draw their terminals.

Good for: people who want a clean, quick terminal and nothing on top.

### Warp

Warp describes itself as an agentic development environment, born out of the terminal. It brings its own agent features, and its site now leads with cloud products beside the terminal. The client is open source. There is a free plan, and paid plans start at $20 a month, as of December 2026.

Good for: people who want AI built into the terminal itself, not only running inside it.

### cmux

A native Mac app, for Apple silicon, that puts terminals, agent chats and a built-in browser in one window. It draws terminals with libghostty. It shows notification rings and a Dock badge when something wants you, and it can reach machines over SSH and Tailscale. It is open source. Its pricing is in motion: the newer pricing page says "Coming soon," as of December 2026.

Good for: people who want the terminal, the chat and the browser in one place on one Mac.

### Rex

A new terminal from Superlogical, whose page says the team built Ghostty. Native apps for Mac, iPhone and iPad, with a Rex Server that holds your sessions. Sessions persist on the server and can be restored after an update, a crash or a reboot. Tabs show whether an agent is working, waiting or done. It is free, with no account and no telemetry. Devices you pair connect through Rex's relays, encrypted end to end, and switch to a direct line when they can.

Good for: people who want a full terminal replacement that follows them across devices.

### Herdr

An app for running coding agents, built on Herdr Core, a runtime that keeps terminals alive on each machine. The desktop app runs on macOS, Linux and Windows, and you shape it by asking an agent to change it. It shows which agents are working, done or waiting. There are free phone apps. All of it is free and open source.

Good for: people who run agents on several kinds of machines and like to build their own setup.

### Shellac

Ours. It is a native Mac app, and a client for Herdr Core, so the terminals live on your machines and keep running when the app is closed. It groups them into projects and spaces, shows each agent as working, waiting or done, and sends a Mac notification when one needs you. It can flip a Claude Code pane into [a clean chat](/features/chat-view/). It reaches any machine over SSH. Free and open source, no account.

The limits, plainly: it needs Herdr Core on each machine, though it installs it for you. The chat view reads Claude Code only, for now. The iPhone and iPad app is in App Store review. It is Mac only on the desktop. And it is not a general terminal replacement: you would not open Shellac to run one quick command.

Good for: people with several agents on several machines who want one calm window and don't want to build it themselves.

## Side by side

| | Sessions outlive the window | Shows who needs you | Other machines | Price |
|---|---|---|---|---|
| Terminal | With tmux | No | With `ssh` | Comes with macOS |
| iTerm2 | With tmux | No | With `ssh` | Free |
| Ghostty | With tmux | No | With `ssh` | Free |
| Warp | See its docs | See its docs | See its docs | Free plan, paid from $20 a month |
| cmux | Check your build | Yes | SSH and Tailscale | In motion |
| Rex | Yes, even after a reboot | Yes | SSH and Tailscale | Free |
| Herdr | Yes, until a reboot | Yes | SSH | Free |
| Shellac | Yes, until a reboot | Yes | SSH | Free |

## Which one should you pick?

**You run one Claude Code on one Mac.** Ghostty or iTerm2. Truly. Don't install a workshop to hang one picture. Shellac is more than you need.

**You want sessions that survive, and you like the keyboard.** Any terminal above with tmux. It is free and it works everywhere. See [Shellac and tmux](/compare/tmux/) for where the two differ.

**You want one terminal for everything, on every device.** Look at [Rex](/compare/rex/). It is a full terminal, and its sessions come back after a reboot, which ours do not.

**You work on Windows or Linux too, or you want to shape the tool yourself.** [Herdr](/compare/herdr/).

**You want AI inside the terminal itself.** Warp.

**You want a browser and agent chats beside the terminals.** [cmux](/compare/cmux/).

**You run several agents on several machines, mostly from a Mac, and you are tired of asking "which one was that?"** That is what we made Shellac for. [It's a free download.](/download/)

## My own setup

I'll say what I use, since I've said what I'd tell you to use.

For a quick command, I open a plain terminal. For the day's real work, which is a handful of Claude Codes across my laptop, other Macs and servers, I use Shellac. I made it because nothing else gave me [one list of who needs me](/features/agent-status/) across all three.

That is the honest shape of it. A terminal for small things. A workshop for the long ones.
