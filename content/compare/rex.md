---
# rex.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Rex"
seoTitle: "Shellac vs Rex: which terminal app for coding agents?"
short: "Rex"
competitor: "Rex"
competitorURL: "https://superlogical.com/rex"
category: "Terminal and session server"
description: "Shellac vs Rex: two free apps with Mac and iPhone versions that keep terminals running. One is a whole new terminal. One is a client for Herdr Core."
weight: 40
checked: 2026-12-13
verdict: "Rex is a whole new terminal, with its own server that holds your sessions. Shellac is a window onto Herdr Core, and both are free, with Mac and iPhone apps that show which agent is waiting. Pick Rex for the terminal itself, and Shellac for projects, the chat view, worktrees and Git."
pickUs:
  - "You want your work sorted into projects that span machines."
  - "You want to read Claude Code as a chat."
  - "You want worktrees, files and Git changes in the app."
  - "You want the phone to reach your machines over plain SSH, with no relay."
  - "You're on macOS 14, or an iPhone on iOS 17."
pickThem:
  - "You want a new everyday terminal, built on Ghostty's engine."
  - "You want sessions that can come back after a reboot."
  - "You want a Windows app, or plan to use Linux or Android when they arrive."
  - "You want port forwarding, a shared clipboard and Lua scripting."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A terminal, plus Rex Server, which holds your sessions"
  - what: "Price"
    shellac: "Free"
    them: "Free. Their site says forever."
  - what: "Source"
    shellac: "Open source"
    them: "Not stated on their site"
  - what: "Mac"
    shellac: "macOS 14 or later"
    them: "macOS 15 or later"
  - what: "iPhone and iPad"
    shellac: "iOS 17 or later. In App Store review, out shortly."
    them: "iOS 26 or later"
  - what: "Windows, Linux, Android"
    shellac: "No"
    them: "Windows app in alpha. Linux and Android apps listed as coming soon."
  - what: "What holds your sessions"
    shellac: "Herdr Core, a separate open project, on each machine"
    them: "Rex Server. It comes inside the Mac app and also runs on Linux, FreeBSD and Windows."
  - what: "After the machine reboots"
    shellac: "Terminals start fresh"
    them: "Sessions can be restored"
  - what: "How devices connect"
    shellac: "Straight to your machines over SSH. No relay."
    them: "SSH and Tailscale. Paired devices use Rex's relays, encrypted end to end, and go direct when they can."
  - what: "Agent status"
    shellac: "Working, needs you, done"
    them: "Working, waiting, done, on tabs and in an activity view"
  - what: "Chat view"
    shellac: "Yes, for Claude Code"
    them: "Not mentioned on their site"
  - what: "Worktrees, files and Git"
    shellac: "Built in"
    them: "Not mentioned on their site"
  - what: "Account"
    shellac: "None"
    them: "None"
faq:
  - q: "Is Rex free?"
    a: "Yes. Their site says Rex is free, with no account and no license checks. Shellac is free too, with no trial and no license key."
  - q: "What is the difference between Shellac and Rex?"
    a: "Rex is a terminal with its own session server. Shellac is a client for Herdr Core, with projects, a chat view for Claude Code, worktrees and Git on top. Both keep your terminals running when you leave."
  - q: "Do Shellac and Rex share sessions?"
    a: "No. Rex shows sessions held by Rex Server. Shellac shows terminals held by Herdr Core. You can install both, but each sees only its own."
  - q: "Does my code go through a relay with Shellac?"
    a: "No. Shellac connects straight to your machines over SSH. Nothing passes through us."
---

## What each one is

Rex is a new terminal from Superlogical. Their site says the team built Ghostty, and Rex draws its terminals with the same engine. It comes with Rex Server, a program that holds your sessions so they outlast the window. There are apps for the Mac, the iPhone and the iPad, and a Windows app in alpha.

Shellac is not a terminal in that sense. It's a client for [Herdr Core](/herdr-core/), a separate open project that does the holding. We make the window. Someone else makes the engine room.

The two arrived at the same idea from different ends: your terminals should live on the machine, and every device you own should be able to look in.

## What Rex does well

It's a real terminal replacement, from people who know how to make one. That's hard, and it shows.

Its sessions can come back after a reboot. Ours can't: when a machine restarts, Herdr Core starts fresh. Rex also has port forwarding, a clipboard shared between devices, and a CLI with Lua scripting. Shellac has none of those.

And it's free, with no account and no telemetry. Same as us. It's nice to have company.

## Where Shellac differs

Shellac spends its effort above the terminal.

Work is grouped into [projects, spaces, tabs and panes](/features/projects-panes/). A project is a name, and it can hold spaces on several machines, so "Harbor" means the laptop and the server together.

Any Claude Code pane flips into a [chat view](/features/chat-view/) with ⌘/. Same agent, same terminal underneath, easier to read. On a phone, that matters a great deal.

A [worktree](/features/worktrees/) is one step from the sidebar. [Files, Git changes and history](/features/files-git/) sit in a side panel, and you can commit and push from it.

## How your phone reaches your machines

Rex pairs devices through its relays. Both sides connect out, the traffic is encrypted end to end, and it switches to a direct line when it can. That makes setup easy on networks you don't control.

Shellac has no relay. The phone connects to each machine over SSH, with a key kept in your iCloud Keychain. Nothing goes through us, because there is no "us" in the path. The cost is that your phone has to be able to reach the machine: same network, a VPN or a public address.

Neither way is wrong. One is easier. One has fewer parts.

## Can you use both?

Yes, side by side. They don't share anything, so a session in Rex won't show in Shellac, and a Shellac terminal won't show in Rex. Try each with one real project for a few days. You'll know.
