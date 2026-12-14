---
# happy.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Happy"
seoTitle: "Shellac vs Happy: two ways to use Claude Code on your phone"
short: "Happy"
competitor: "Happy"
competitorURL: "https://happy.engineering/"
category: "Agent workspace"
description: "Shellac vs Happy: both are free and put Claude Code and Codex on your phone. Happy pairs by QR through a relay. Shellac goes straight to your machines."
weight: 130
checked: 2026-12-13
verdict: "Happy and Shellac both put your coding agents on your phone, and both are free and open. Happy pairs by QR code through its relay, encrypted end to end, and has an Android app and voice. Shellac connects straight to your machines over SSH and shows real terminals, so it takes more setup and has fewer parts in the middle."
pickUs:
  - "You want a straight line to your machines, with no relay."
  - "You want real terminals, not only the agent's conversation."
  - "Your agents run on servers and spare machines, not only your desktop."
  - "You want servers, tests and logs beside your agents."
  - "You want worktrees, files and Git changes in the app."
pickThem:
  - "You use Android."
  - "You want to pair your phone by scanning a QR code."
  - "You want to talk to your agent by voice."
  - "You want it to work from any network, with no setup."
  - "You want a workspace made with teams in mind."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A workspace for you, your agents and your team"
  - what: "Price"
    shellac: "Free"
    them: "Free. Voice is the one paid feature, with 20 free minutes every 30 days."
  - what: "Source"
    shellac: "Open source"
    them: "Open source (MIT)"
  - what: "Desktop"
    shellac: "Mac, macOS 14 or later"
    them: "macOS desktop app"
  - what: "Phone"
    shellac: "iPhone and iPad. In App Store review, out shortly."
    them: "iPhone and Android"
  - what: "How the phone connects"
    shellac: "Straight to each machine over SSH"
    them: "Scan a QR code. Phone and desktop both connect out to Happy's relay, encrypted end to end."
  - what: "Agents"
    shellac: "Any agent that runs in a terminal. The chat view reads Claude Code."
    them: "Claude, Codex and Grok. Gemini and other ACP agents in beta."
  - what: "Terminals"
    shellac: "Real terminals, with tabs and split panes"
    them: "Check their site"
  - what: "Several machines"
    shellac: "Any machine you reach over SSH, in one window"
    them: "Check their site"
  - what: "Voice"
    shellac: "No"
    them: "Yes, paid after the free minutes"
  - what: "Alerts on the phone"
    shellac: "No push alerts. The app shows who needs you when you open it."
    them: "Check their site"
  - what: "Teams"
    shellac: "Made for one person"
    them: "Built with teams in mind"
faq:
  - q: "How do I use Claude Code on my phone?"
    a: "A few ways. Happy pairs your phone with its desktop app by QR code. Shellac connects your iPhone to the machine over SSH and shows a chat view. Anthropic's own [Remote Control](/compare/claude-code-remote-control/) works from the Claude app."
  - q: "Is Happy free?"
    a: "Yes. As of December 2026, Happy is free and MIT licensed. Voice is the one paid feature, with 20 free minutes every 30 days. Shellac is free with nothing to buy."
  - q: "Does Shellac use a relay like Happy?"
    a: "No. Shellac connects straight to your machines over SSH. That means your phone must be able to reach the machine: the same network, a VPN, or an address that is open to you."
  - q: "Does Shellac work with Codex on a phone?"
    a: "Yes. Codex runs in a Shellac terminal, and its status shows as working, needs you or done. The chat view reads Claude Code only, for now, so you read Codex in the terminal."
---

## What each one is

Happy calls itself an all-in-one workspace for you, your agents and your team. There's a desktop app for the Mac and phone apps for iPhone and Android. You scan a QR code to pair the phone with the desktop. After that, both connect out to Happy's relay, and what passes between them is encrypted end to end. It's free and MIT licensed.

Shellac is a Mac, iPhone and iPad app for [Herdr Core](/herdr-core/). Core keeps terminals running on your machines. Shellac shows them, and it reaches them over your own SSH.

Same wish, then: see your agents from wherever you are. Two different routes.

## What Happy does well

Setup is about as short as it can be. Scan a code, and your phone is paired. No keys, no network to arrange, no thinking about how the phone will find the computer. It works from the coffee shop without a VPN.

It has an Android app. Shellac doesn't.

It has voice, so you can talk to an agent while your hands are busy. Shellac has none.

And it works with several agents as first-class citizens: Claude, Codex and Grok, with more in beta.

## Where Shellac differs

**The route.** Shellac has no relay. The phone talks to the machine over SSH, and that's the whole path. There's no service of ours that has to stay up, and nothing of yours passes through a server you don't own. The price is setup: your phone has to be able to reach the machine. At home that's easy. Away from home it means a VPN or an open address.

**The terminal.** Shellac shows real terminals, with [tabs and split panes](/features/projects-panes/). So the dev server, the test run and the log tail sit beside the agent, and they're on your phone too. The [chat view](/features/chat-view/) is a second way to look at a Claude Code pane, not a replacement for it.

**Where the agent runs.** [Add any machine](/features/machines/) you can SSH into: a Mac in the closet, a Linux box, a rented server. Each one keeps its own terminals running, with the lid closed and the app quit.

**The work around the agent.** A [worktree](/features/worktrees/) in one step. [Files and Git changes](/features/files-git/) in a side panel, on the phone as well.

## An honest gap

Neither page will settle the notification question for you. We couldn't confirm what Happy sends to your phone, so check their site. For our part: Shellac notifies you on the Mac. On the iPhone it shows who needs you when you open the app. It doesn't send push alerts.

## Which one

If you want it working in two minutes, from anywhere, on any phone, use Happy.

If you'd rather have a straight wire between your phone and your machines, and real terminals at the other end, [try Shellac](/download/). Both are free. Trying both costs you an evening.
