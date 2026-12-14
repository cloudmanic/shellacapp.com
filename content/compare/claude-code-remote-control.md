---
# claude-code-remote-control.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Claude Code Remote Control"
seoTitle: "Claude Code Remote Control vs SSH with Shellac"
short: "Claude Code Remote Control"
competitor: "Claude Code Remote Control"
competitorURL: "https://code.claude.com/docs/en/remote-control"
category: "Built into Claude Code"
description: "Claude Code Remote Control or SSH? How Anthropic's built-in remote feature compares with Shellac for using Claude Code from your phone or another Mac."
weight: 100
checked: 2026-12-13
verdict: "Remote Control is Anthropic's own way to reach a Claude Code session from your phone or the web, and it sends push notifications. It's Claude Code only, needs a paid Claude plan, and goes through Anthropic's servers. Shellac goes straight to your machines over SSH, works with any agent in a terminal, and shows everything else running beside it."
pickUs:
  - "You run more than Claude Code: Codex, servers, tests, logs."
  - "You want a straight line to your machines, over your own SSH."
  - "You use Claude Code with an API key."
  - "You want real terminals, tabs and split panes, not only the conversation."
  - "You want one window for several machines, sorted by project."
pickThem:
  - "You only use Claude Code, on a Claude plan."
  - "You want push notifications on your phone."
  - "You use Android, or want to work from a web browser."
  - "You want nothing extra installed. It's already in Claude Code."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A Claude Code feature: `claude remote-control`, or `/remote-control` inside a session"
  - what: "Made by"
    shellac: "Cloudmanic Labs"
    them: "Anthropic"
  - what: "Price"
    shellac: "Free"
    them: "Needs a Pro, Max, Ultra, Team or Enterprise plan. API keys are not supported."
  - what: "Where you use it"
    shellac: "Shellac on Mac, iPhone and iPad"
    them: "claude.ai/code and the Claude apps for iOS and Android"
  - what: "The path"
    shellac: "Straight to your machine over SSH"
    them: "Through Anthropic's servers"
  - what: "Which agents"
    shellac: "Any agent that runs in a terminal. The chat view reads Claude Code."
    them: "Claude Code only"
  - what: "Other terminals"
    shellac: "Yes. Servers, tests and shells sit beside your agents."
    them: "No. It shows the Claude Code session."
  - what: "What has to stay up"
    shellac: "The machine. Terminals live in Herdr Core, with the app closed."
    them: "The computer, with the `claude` process running"
  - what: "Alerts on the phone"
    shellac: "No push alerts. The app shows who needs you when you open it."
    them: "Yes, push notifications"
  - what: "Many sessions"
    shellac: "As many terminals as you open, sorted into projects and spaces"
    them: "Server mode runs up to 32 sessions, each with its own worktree if you like"
  - what: "What you install"
    shellac: "Herdr Core on each machine. Shellac installs it."
    them: "Nothing more than Claude Code"
faq:
  - q: "What is Claude Code Remote Control?"
    a: "It is a feature of Claude Code. Run `claude remote-control`, or type `/remote-control` in a session, and you can reach that session from claude.ai/code or the Claude apps on iOS and Android."
  - q: "Can I use Claude Code on my iPhone?"
    a: "Yes, a few ways. Remote Control connects the Claude app to a session on your computer. Shellac shows the terminal Claude Code runs in, with a chat view, over SSH. A plain SSH app with tmux also works."
  - q: "Does Claude Code Remote Control work with an API key?"
    a: "No. As of December 2026 it needs a Pro, Max, Ultra, Team or Enterprise plan, and API keys are not supported. Shellac doesn't care how you pay for Claude Code."
  - q: "Should I use Remote Control or SSH for Claude Code?"
    a: "Remote Control is less to set up and sends push alerts, but it is Claude Code only and goes through Anthropic's servers. SSH with Shellac reaches everything on the machine, with any agent, and nothing in the middle."
  - q: "Can I use Shellac and Remote Control together?"
    a: "They don't get in each other's way. Claude Code in a Shellac pane is plain Claude Code, so its own commands work as usual."
---

## What each one is

Remote Control is part of Claude Code. You run `claude remote-control`, or type `/remote-control` in a session that's already going. That session, on your own computer, can then be reached from claude.ai/code and from the Claude apps on iOS and Android. The traffic goes through Anthropic's servers.

Shellac is a separate app for Mac, iPhone and iPad. It connects to your machines over SSH and shows the terminals that [Herdr Core](/herdr-core/) keeps running there. Claude Code is one of the things running in them.

One is a feature of an agent. The other is a place for all of them.

## What Remote Control does well

It's already there. No extra program, no SSH keys, no network setup. If you can sign in to Claude, you can use it.

It sends push notifications to your phone. Shellac doesn't. Shellac notifies you on the Mac; on the iPhone, you see who needs you when you open the app.

It works on Android and in a web browser. Shellac is Apple only.

And its server mode can run up to 32 sessions, each in its own worktree. That's a tidy way to run a lot of Claude Code.

## Where Shellac differs

**It isn't only Claude Code.** A real day has Codex in one pane, a dev server in another and a test run in a third. Shellac shows all of it, with [status for every agent](/features/agent-status/) that reports to Herdr Core. Remote Control shows Claude Code.

**Nothing sits in the middle.** Shellac goes from your device to your machine over SSH. No relay, no account with us. That also means your phone has to be able to reach the machine: the same network, a VPN, or an address that's open to you.

**It doesn't care how you pay.** Remote Control needs a Claude plan, and API keys aren't supported. Shellac runs whatever `claude` you've set up, however it's billed.

**The terminal is the thing that survives.** With Remote Control, the computer must stay on and the `claude` process must keep running. With Shellac, the whole terminal lives in Herdr Core. Quit the app, close the lid on your laptop, and the Mac in the closet carries on.

**You still get a conversation.** Shellac's [chat view](/features/chat-view/) reads Claude Code's own record of the session: answers, tool calls, diffs, pictures. ⌘/ flips back to the terminal.

## Anthropic's cloud sessions

Anthropic also offers sessions that run on its own machines, not yours. That's a different idea again. Shellac is for people who want their code and their agents on hardware they control.

## Which one

If Claude Code is the only agent you run, and a phone alert matters more than anything else on this page, use Remote Control. It's good.

If your work is wider than one agent, or you'd like fewer servers between you and your code, [try Shellac](/download/). It's free, so the experiment costs an afternoon.
