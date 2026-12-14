---
# tmux.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs tmux"
seoTitle: "Shellac vs tmux: a calm tmux alternative for Mac and iPhone"
short: "tmux"
competitor: "tmux"
competitorURL: "https://github.com/tmux/tmux"
category: "Terminal multiplexer"
description: "Looking for a tmux alternative on the Mac? Shellac keeps terminals and coding agents running like tmux does, with no key chords and an iPhone app."
weight: 20
checked: 2026-12-13
verdict: "tmux is free, runs almost anywhere and will outlive us all. If you're happy in it, stay. Shellac is for people who want what tmux gives them, terminals that keep running, without the key chords, and with their agents and their phone in the picture."
pickUs:
  - "You want terminals that keep running, with nothing to memorize."
  - "You run coding agents and want to see which one is waiting on you."
  - "You work on more than one machine and want them all in one window."
  - "You want to check in from an iPhone or iPad with a real app."
pickThem:
  - "You work inside a terminal and want to stay there."
  - "You want one small tool that runs on nearly any Unix machine."
  - "You've spent years on your config and your fingers know it."
  - "You don't use a Mac."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad app"
    them: "A terminal multiplexer that runs inside your terminal"
  - what: "Price"
    shellac: "Free"
    them: "Free"
  - what: "Source"
    shellac: "Open source"
    them: "Open source (ISC)"
  - what: "Runs on"
    shellac: "Mac, iPhone and iPad. The machines you connect to can run macOS or Linux."
    them: "OpenBSD, FreeBSD, NetBSD, Linux, macOS and Solaris"
  - what: "Keeps terminals running"
    shellac: "Yes. They live in Herdr Core on each machine."
    them: "Yes. Detach, and reattach later."
  - what: "How you drive it"
    shellac: "Mouse, menus, ⌘ shortcuts and a command palette"
    them: "A prefix key and key chords"
  - what: "Several machines"
    shellac: "One window, sorted by project"
    them: "One tmux on each machine. You SSH to each."
  - what: "Agent status"
    shellac: "Working, needs you, done"
    them: "None of its own"
  - what: "Notifications"
    shellac: "On the Mac, when an agent needs you or finishes"
    them: "None of its own"
  - what: "On a phone"
    shellac: "A native iPhone and iPad app. In App Store review, out shortly."
    them: "A separate SSH app, plus a way to reach the machine"
  - what: "Chat view for Claude Code"
    shellac: "Yes"
    them: "No"
  - what: "What the machine needs"
    shellac: "Herdr Core. Shellac installs it."
    them: "Only tmux"
faq:
  - q: "Is Shellac a tmux alternative?"
    a: "For most people who use tmux to keep terminals and agents running, yes. Your terminals live on the machine and keep going when you close the app or the lid. It is an app, though, not a tool inside a terminal."
  - q: "Do I still need tmux for Claude Code?"
    a: "Not with Shellac. People wrap Claude Code in tmux so it survives a closed laptop or a dropped SSH line. Herdr Core does that job, and Shellac shows you the result."
  - q: "Can I run tmux inside Shellac?"
    a: "Yes. A Shellac pane is a real terminal, so tmux runs in it like any other program. Most people find they stop needing to."
  - q: "Does Shellac bring my tmux sessions over?"
    a: "No. Shellac shows terminals that run in Herdr Core. You can attach to an old tmux session from inside a Shellac pane while you move your work across."
---

## What each one is

tmux is a terminal multiplexer. You start it inside a terminal, split it into windows and panes, and detach. Your programs keep running. Later you reattach, from the same terminal or another one. It's free, open source, and it runs on nearly every Unix there is.

Shellac is an app for the Mac, the iPhone and the iPad. It shows the terminals that run in [Herdr Core](/herdr-core/), a small program on each of your machines. The terminals belong to the machine, not to the app. Quit Shellac, close the lid, and they keep going.

So both solve the same first problem: work that survives you leaving.

## What tmux does well

A lot. It's tiny. It's everywhere. It asks for nothing but itself, and it has done its job for a very long time. A person who knows tmux well is fast in a way no app with a sidebar will ever match.

If that's you, we have nothing to sell you. Which is handy, since Shellac is free.

## Where they differ

tmux lives in the keyboard. A prefix key, then another key, then sometimes a third. Shellac is tmux without the finger yoga: you click, you drag, you press ⌘D to split. Nothing to learn on a Monday.

tmux knows about one machine. If your work is on three, you run three of them and keep the map in your head. Shellac puts [every machine](/features/machines/) in one window and sorts the work into [projects](/features/projects-panes/).

tmux has no idea what an agent is. To see which Claude Code is stuck on a yes, you look at each pane in turn. Shellac shows [working, needs you or done](/features/agent-status/) beside every space, and your Mac tells you when one is waiting.

And tmux on a phone means an SSH app, a tiny keyboard and a prefix key. Shellac has [a real iPhone and iPad app](/features/iphone-ipad/) that shows the same projects.

## tmux and Claude Code

Many people meet tmux because of Claude Code. They start a long job over SSH, the line drops, the job dies, and someone says "use tmux". It works. Then there are six sessions, and the names stop meaning anything.

Shellac is built for that exact day. Each agent has a place, a status and, if you like, a [chat view](/features/chat-view/) that reads like a conversation.

## Moving over

There's no import, and you don't need one. Add a machine to Shellac, make a space for a piece of work, and start your agent there. Leave tmux installed. If you miss it, it's one command away, inside a Shellac pane.
