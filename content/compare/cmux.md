---
# cmux.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs cmux"
seoTitle: "Shellac vs cmux: two native Mac apps for coding agents"
short: "cmux"
competitor: "cmux"
competitorURL: "https://cmux.com/"
category: "Mac app for agents"
description: "Shellac vs cmux: two native Mac apps for running coding agents. One has a browser and cloud machines. One is free, with worktrees and Git built in."
weight: 30
checked: 2026-12-13
verdict: "cmux and Shellac are both native Mac apps for people who run agents. cmux puts more in one window: a browser, chat tabs and cloud machines. Shellac does less, costs nothing, and adds projects across machines, worktrees and Git."
pickUs:
  - "You want it free, with no plans to compare."
  - "You want worktrees, files and Git changes built in."
  - "You want a chat view made for Claude Code, on the Mac and the phone."
  - "You want one project to hold work on several machines."
  - "You like that the part that keeps terminals alive is a separate, open project."
pickThem:
  - "You want a built-in browser beside your terminals."
  - "You want terminals drawn by Ghostty's engine."
  - "You want chat tabs for agents that speak ACP."
  - "You want to rent cloud machines from inside the app."
  - "You want a CLI and MCP tools to drive the app itself."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A native Mac app with terminals, agent chats and browsers in one window"
  - what: "Price"
    shellac: "Free"
    them: "Their pricing page says “Coming soon”. An older page lists a free plan and paid plans from $15 a month. Check their site."
  - what: "Source"
    shellac: "Open source"
    them: "Open source (GPL-3.0-or-later). Its server and relay parts use the Business Source License."
  - what: "Mac"
    shellac: "macOS 14 or later"
    them: "macOS 14 or later, Apple silicon"
  - what: "iPhone"
    shellac: "iPhone and iPad. In App Store review, out shortly."
    them: "iPhone app in beta on TestFlight"
  - what: "Terminal engine"
    shellac: "SwiftTerm"
    them: "libghostty"
  - what: "Other machines"
    shellac: "Any machine you reach over SSH, with your own keys"
    them: "SSH and Tailscale machines, plus paid cloud machines"
  - what: "Keeps terminals running"
    shellac: "Yes. They live in Herdr Core on each machine."
    them: "Their pages don't agree on this. Check their site."
  - what: "Knowing who needs you"
    shellac: "Working, needs you, done. Mac notifications."
    them: "Notification rings and a Dock badge"
  - what: "Chat"
    shellac: "A chat view for Claude Code"
    them: "Chat tabs for agents that support ACP"
  - what: "Browser"
    shellac: "No"
    them: "Built in"
  - what: "Worktrees"
    shellac: "One step, from the sidebar"
    them: "Not mentioned on their site"
faq:
  - q: "Is cmux free?"
    a: "As of December 2026 its pricing page says “Coming soon”, and an older page lists a free plan beside paid ones. Check their site for the current answer. Shellac is free, with no plans."
  - q: "What is the difference between cmux and tmux?"
    a: "tmux is a multiplexer that runs inside any terminal, on nearly any Unix. cmux is a Mac app built for agents, with chats and a browser. We compare Shellac with tmux [on its own page](/compare/tmux/)."
  - q: "Is Shellac a cmux alternative?"
    a: "If you want a native Mac app that shows your agents and tells you which one is waiting, yes. If you need the built-in browser or cloud machines, cmux is the one that has them."
  - q: "Do both work with remote machines?"
    a: "Yes. cmux lists SSH and Tailscale machines. Shellac connects to any machine you can reach over SSH, and installs Herdr Core there if it is missing."
---

## What each one is

cmux is a Mac app built for agent work. Its site calls it an open-source multiplexer: terminals drawn with Ghostty's engine, chat tabs for agents, and browsers, all in one window. It's written in Swift, like Shellac.

Shellac is a Mac, iPhone and iPad app for [Herdr Core](/herdr-core/). Core runs on each of your machines and keeps the terminals alive. Shellac is the window you look through.

Two native Mac apps, then, aimed at the same person. They made different bets.

## What cmux does well

It keeps more of your day in one place. An agent can change a page and you can look at that page in the tab beside it, without leaving the app. It has chat tabs for agents that support ACP. It offers cloud machines if you'd rather not run your own. And it has a CLI and MCP tools, so agents can drive the app.

Ghostty's terminal engine is also very good. If you care a lot about how a terminal draws, that counts.

## Where Shellac differs

Shellac is smaller on purpose. There's no browser in it and no cloud to rent. It runs on your machines and nobody else's.

What it adds is order. Work goes into [projects and spaces](/features/projects-panes/), and one project can hold spaces on your laptop, a Mac in the closet and a server abroad. A [worktree](/features/worktrees/) is one step. [Files, Git changes and history](/features/files-git/) open in a side panel, and you can commit and push from there.

The [chat view](/features/chat-view/) is made for Claude Code. It reads Claude Code's own record of the conversation, so you get tool calls, diffs, tables and pictures, and ⌘/ flips the pane back to the terminal. It reads Claude Code only, for now.

## The part underneath

With Shellac, the thing that keeps your terminals running is not ours. It's Herdr Core, a separate open project. That's a real trade. We depend on another team. In return, your terminals don't depend on our app. Quit it, update it, delete it. They keep going, and [Herdr's own apps](/compare/herdr/) can see them too.

## Price

Shellac is free. No trial, no license key, nothing to buy. That includes the iPhone and iPad app.

cmux's pricing was changing when we checked, so we won't guess. Read their page.
