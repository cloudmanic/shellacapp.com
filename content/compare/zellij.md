---
# zellij.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Zellij"
seoTitle: "Shellac vs Zellij: a multiplexer or a native Mac app"
short: "Zellij"
competitor: "Zellij"
competitorURL: "https://zellij.dev/"
category: "Terminal multiplexer"
description: "Shellac vs Zellij: Zellij is a friendly, free multiplexer that runs in your terminal. Shellac is a native Mac and iPhone app for agents on many machines."
weight: 110
checked: 2026-12-13
verdict: "Zellij is the friendly multiplexer: free, open, easy to learn, and it now shows which agents are waiting. It lives in a terminal and runs on Linux, macOS and Windows, while Shellac is a native app for Apple devices that puts every machine in one window. If you like living in the terminal, pick Zellij; if you want an app, pick Shellac."
pickUs:
  - "You want a native Mac app with a sidebar, not a tool inside a terminal."
  - "Your work is on several machines and you want one window for all of them."
  - "You want a native iPhone and iPad app."
  - "You want to read Claude Code as a chat."
  - "You want worktrees, files and Git changes beside the terminals."
pickThem:
  - "You want to stay inside the terminal you already use."
  - "You use Linux or Windows."
  - "You want floating panes and layouts you can shape."
  - "You want one small tool with nothing else to install."
  - "You're happy to reach it from a phone through a web browser."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A terminal and multiplexer that runs inside your terminal"
  - what: "Price"
    shellac: "Free"
    them: "Free"
  - what: "Source"
    shellac: "Open source"
    them: "Open source (MIT)"
  - what: "Runs on"
    shellac: "Mac, iPhone and iPad"
    them: "Linux, macOS and Windows"
  - what: "Keeps terminals running"
    shellac: "Yes. They live in Herdr Core on each machine."
    them: "Yes. Sessions you detach from and come back to."
  - what: "Layout"
    shellac: "Projects, spaces, tabs and split panes"
    them: "Sessions, tabs, panes and floating panes"
  - what: "Several machines"
    shellac: "One window, sorted by project"
    them: "One Zellij on each machine"
  - what: "Agent status"
    shellac: "Working, needs you, done"
    them: "An inbox that shows working, done, failed or waiting"
  - what: "Notifications"
    shellac: "Mac notifications"
    them: "Desktop notifications"
  - what: "On a phone"
    shellac: "A native iPhone and iPad app. In App Store review, out shortly."
    them: "A web client you open in a browser"
  - what: "Chat view for Claude Code"
    shellac: "Yes"
    them: "No"
  - what: "Account and tracking"
    shellac: "No account. No tracking."
    them: "No accounts. No telemetry."
faq:
  - q: "Is Zellij better than tmux?"
    a: "It is easier to learn. Zellij shows its keys on screen and has floating panes and an inbox for agents. tmux is smaller and runs on more systems. We compare Shellac with tmux [on its own page](/compare/tmux/)."
  - q: "Does Zellij work with Claude Code?"
    a: "Yes. Claude Code runs in a Zellij pane like any program, and Zellij's inbox shows which agents and commands are working, done, failed or waiting."
  - q: "Is Shellac a Zellij alternative?"
    a: "If you want what a multiplexer gives you, in a native Mac and iPhone app, across several machines, yes. If you want to stay in the terminal, or you use Linux or Windows, Zellij is the better fit."
  - q: "Can I run Zellij inside Shellac?"
    a: "Yes. A Shellac pane is a real terminal, so Zellij runs in it. Most people won't need both on the same machine."
---

## What each one is

Zellij is a terminal multiplexer, the kind of tool tmux made famous. You run it inside a terminal and it gives you sessions, tabs and panes that keep going after you detach. Its site calls it a terminal and multiplexer you learn in minutes, and that's fair. The keys are shown on screen. You don't need a cheat sheet.

Shellac is an app for the Mac, the iPhone and the iPad. It shows the terminals that [Herdr Core](/herdr-core/) keeps running on each of your machines.

Both keep your work alive when you walk away. One does it from inside the terminal. One does it from outside.

## What Zellij does well

It's kind to new people, which multiplexers rarely are. It has floating panes. It's free, MIT licensed, with no accounts and no telemetry.

It has also kept up. Zellij now has an inbox that shows which agents and commands are working, done, failed or waiting, and it sends desktop notifications. There's a web client too, so you can open a session from a browser, including the one on your phone.

And it runs on Linux and Windows, where Shellac doesn't go at all.

## Where Shellac differs

**It's an app.** A sidebar, a mouse, menus, ⌘ shortcuts, a command palette. Some people think better that way. If you don't, that's a reason to stay with Zellij, and a good one.

**It sees every machine at once.** A multiplexer belongs to the machine it runs on. With three machines you have three of them. Shellac puts [all your machines](/features/machines/) in one window and sorts the work into [projects](/features/projects-panes/), so the laptop and the server sit side by side.

**The phone app is a real one.** Zellij's web client works in a browser. Shellac's [iPhone and iPad app](/features/iphone-ipad/) is native, with the keys a terminal needs and a chat view that fits a small screen.

**It reads Claude Code for you.** ⌘/ flips a Claude Code pane into a [chat view](/features/chat-view/): the conversation, the tool calls, the diffs. Flip back and the terminal is right where it was.

**It has the work around the terminal.** A [worktree](/features/worktrees/) in one step. [Files, Git changes and history](/features/files-git/) in a side panel.

## Can you use both?

Yes. Zellij runs fine in a Shellac pane. But they do the same core job, so on one machine you'll likely settle on one.

A sensible split: Zellij on the Linux desktop where you sit all day, Shellac on the Mac and the phone to look in on everything else.

## Which one

If the terminal is home, pick Zellij. It's a good one, and it costs nothing.

If you want your agents in a calm window with your machines down the side, [try Shellac](/download/). That costs nothing either.
