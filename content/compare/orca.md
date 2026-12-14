---
# orca.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Orca"
seoTitle: "Shellac vs Orca: a calm terminal app or an agent IDE"
short: "Orca"
competitor: "Orca"
competitorURL: "https://orca.dev/"
category: "Agent IDE"
description: "Shellac vs Orca: Orca is an open-source agent IDE with a worktree per agent, a browser and bots. Shellac is a calm native app for terminals and agents."
weight: 60
checked: 2026-12-13
verdict: "Orca is an agent IDE that runs nearly everywhere: a worktree for every agent, a browser, review tools, and bots that take jobs from Slack. Shellac is smaller on purpose, a quiet window on your terminals that is native to Apple devices. Pick Orca for the full kit, and Shellac for a calm place to work."
pickUs:
  - "You want a native Mac and iPhone app, and nothing heavier."
  - "You want real terminals first, with a chat view when you ask for it."
  - "You want an app that sends no usage data."
  - "You already use Herdr Core, or want your terminals held by a separate project."
  - "You'd rather steer your agents yourself."
pickThem:
  - "You use Windows, Linux or Android."
  - "You want every agent in its own worktree by default."
  - "You want coordinator agents that direct workers."
  - "You want a built-in browser and comments on diffs."
  - "You want alerts on your phone when an agent needs you."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A desktop app its makers call an agent IDE"
  - what: "Price"
    shellac: "Free"
    them: "Free. An Enterprise page exists."
  - what: "Source"
    shellac: "Open source"
    them: "Open source (MIT)"
  - what: "Desktop"
    shellac: "Mac, macOS 14 or later"
    them: "macOS (Apple silicon and Intel), Windows and Linux"
  - what: "Phone"
    shellac: "iPhone and iPad. In App Store review, out shortly."
    them: "Companion apps for iOS and Android"
  - what: "Other machines"
    shellac: "Any machine you reach over SSH, through Herdr Core"
    them: "SSH hosts, a remote Orca server, cloud VMs"
  - what: "Agents"
    shellac: "Any agent that runs in a terminal"
    them: "27 supported agents"
  - what: "Worktrees"
    shellac: "One step, when you want one"
    them: "One for each agent"
  - what: "Agents directing agents"
    shellac: "No"
    them: "Yes. Coordinator agents direct workers."
  - what: "Views"
    shellac: "Terminal, plus a chat view for Claude Code"
    them: "Chat or terminal for each agent"
  - what: "Browser"
    shellac: "No"
    them: "Built in"
  - what: "Alerts"
    shellac: "Mac notifications. The phone shows who needs you in the app, with no push alerts."
    them: "Phone alerts when an agent needs you"
  - what: "Usage data"
    shellac: "The app sends none"
    them: "Anonymous usage data, with an opt-out"
faq:
  - q: "Is Orca free?"
    a: "Yes. Orca is described as free and open source under the MIT license, and it has an Enterprise page. Shellac is free too."
  - q: "What is the difference between Herdr and Orca?"
    a: "Herdr Core is a runtime that keeps terminals alive on your machines, with apps on top of it, including Shellac. Orca is an agent IDE that gives each agent its own worktree and adds a browser, review tools and bots."
  - q: "Does Shellac send phone alerts like Orca?"
    a: "No. Shellac sends notifications on the Mac. On the iPhone, the Agents list shows who needs you when you open the app."
  - q: "Can Shellac run agents in parallel with worktrees?"
    a: "Yes. A worktree is one step from the sidebar, and each one gets its own space. Shellac doesn't make one for every agent by itself; you decide when a branch gets its own folder."
---

## What each one is

Orca is an open-source desktop app from stablyai. Its makers call it an agent IDE. You run Claude Code, Codex or any of a long list of agents side by side, and each one gets its own git worktree. Around that there's an embedded browser, comments on diffs, and bots that pick up jobs from Slack, Linear or GitHub. It runs on Mac, Windows and Linux, with companion apps for iOS and Android.

Shellac is a client for [Herdr Core](/herdr-core/). Core keeps your terminals running on each machine. Shellac shows them, sorted into projects, on your Mac, iPhone and iPad.

One is a full kit for agent work. The other is a window.

## What Orca does well

It covers the whole trip, from "a ticket arrived" to "the diff is reviewed". Coordinator agents can direct workers. You can comment on a change line by line and send it back. A bot can pick up a job from Slack without you.

It also goes more places. Windows, Linux, Android, cloud VMs. And it alerts your phone when an agent needs you. Shellac's phone app shows who's waiting when you open it, but it won't tap you on the shoulder. Only the Mac does that.

If you want one app to hold the whole process, Orca is a serious choice.

## Where Shellac differs

Shellac starts from the terminal and adds as little as it can.

Every pane is a real terminal, the same one your agent has always run in. When you'd rather read than squint, ⌘/ flips a Claude Code pane into a [chat view](/features/chat-view/). Flip it back and nothing has changed underneath.

It doesn't decide how you work. A [worktree](/features/worktrees/) is one step when you want one, and not before. There are no coordinator agents. You look at the [list of who needs you](/features/agent-status/) and you choose. For some people that's a gap. For others it's the point: agents are loud enough already.

It's native. The Mac app is Swift, and so is the [iPhone and iPad app](/features/iphone-ipad/). It looks and feels like it belongs on the device in your hand.

And it's private in a plain way. No account, no usage data, nothing between your devices and your machines but SSH.

## Can you use both?

Yes, though they don't share anything. Orca manages the agents it starts. Shellac shows the terminals in Herdr Core. You could keep long-running servers and a couple of careful agents in Shellac, and use Orca for big batches of parallel work. Or try each for a week and keep the one that feels like yours.
