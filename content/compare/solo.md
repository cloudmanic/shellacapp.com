---
# solo.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Solo"
seoTitle: "Shellac vs Solo: two takes on running coding agents"
short: "Solo"
competitor: "Solo"
competitorURL: "https://soloterm.com/"
category: "Agent meta-harness"
description: "Shellac vs Solo (soloterm): Solo directs agents and your processes on one computer. Shellac shows every terminal on all your machines, and on your phone."
weight: 50
checked: 2026-12-13
verdict: "Solo runs your agents and your processes on one computer, and lets a lead agent direct the rest. Shellac shows the terminals on all your machines and keeps them running when you leave. If your work is on one desktop, look at Solo; if it's spread across machines and you want it on your phone, that's us."
pickUs:
  - "Your agents run on other machines, reached over SSH."
  - "You want them to keep running with the laptop closed."
  - "You want to check in from an iPhone or iPad."
  - "You want it free, with no project or process limits."
  - "You want an app that sends no usage data."
pickThem:
  - "You want one agent to start and steer the others."
  - "You want one file that describes a project's agents and processes."
  - "You use Windows or a Linux desktop."
  - "You want an MCP server, an HTTP API and a CLI to script it all."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A desktop app its makers call the meta-harness for coding agents"
  - what: "Price"
    shellac: "Free"
    them: "Free for up to 4 projects and 20 processes. Pro is $99 a year. Team is $69 to $99 a seat a year."
  - what: "Desktop"
    shellac: "Mac, macOS 14 or later"
    them: "macOS 11 or later, Windows 10 or later, Linux"
  - what: "Phone and tablet"
    shellac: "iPhone and iPad. In App Store review, out shortly."
    them: "No mobile app"
  - what: "Remote machines"
    shellac: "Any machine you reach over SSH"
    them: "None. Their site says it does not manage remote hosts."
  - what: "Agents directing agents"
    shellac: "No"
    them: "Yes. A lead agent starts and steers the others."
  - what: "Dev servers and other processes"
    shellac: "Run them in panes. They keep running on the machine."
    them: "Managed by the app. Crash recovery picks running processes back up."
  - what: "Agent status"
    shellac: "Working, needs you, done. Mac notifications."
    them: "Working, idle, waiting, error. Native notifications."
  - what: "Worktrees"
    shellac: "One step, from the sidebar"
    them: "Git worktree sharing"
  - what: "Scripting the app"
    shellac: "No API of its own"
    them: "MCP server, HTTP API, CLI and a solo.yml project file"
  - what: "Account"
    shellac: "None"
    them: "None for Free. Pro checks a license online."
  - what: "Usage data"
    shellac: "The app sends none"
    them: "Sends usage events and error reports"
faq:
  - q: "Does Solo work with remote servers?"
    a: "As of December 2026, their site says Solo does not manage remote hosts or headless sessions. Shellac is built for that: it connects to any machine you can reach over SSH."
  - q: "Is Shellac a Solo alternative?"
    a: "Only partly. If you want agents to direct other agents on one computer, Solo does that and Shellac does not. If you want every terminal on every machine in one window, and on your phone, that's Shellac."
  - q: "Is Solo free?"
    a: "It has a free plan with limits: up to 4 projects and 20 processes. Pro is $99 a year. Shellac is free with no limits and nothing to upgrade to."
  - q: "Can I use Solo and Shellac together?"
    a: "Yes. They don't share sessions, but they don't clash. Some people will want Solo for the local stack and Shellac for the machines down the hall."
---

## What each one is

Solo calls itself the meta-harness for coding agents. It's a desktop app for Mac, Windows and Linux. You run your agents and processes in it, and on top there's a layer where agents work together: a lead agent starts others, steers them and keeps track with shared todos, scratchpads and locks.

Shellac is a client for [Herdr Core](/herdr-core/). Core keeps terminals running on each of your machines. Shellac shows all of them in one window on your Mac, iPhone and iPad.

Both are for people who run several agents. They're looking at different parts of the problem.

## What Solo does well

Orchestration. If you want Claude Code to hand a job to Codex and wait for the answer, Solo has the plumbing for that, and Shellac has none.

It also looks after the processes around your agents. A `solo.yml` file describes the project, and if the app crashes it picks the running processes back up. An MCP server, an HTTP API and a CLI let you script it.

And it runs on Windows and Linux desktops. Shellac doesn't.

## Where Shellac differs

The first difference is where the work lives. Solo manages what runs on the computer in front of you. Shellac is for work that runs somewhere else: another Mac, a Linux box, a server far away. You [add each machine once](/features/machines/), over your own SSH, and its terminals show up beside the rest.

The second is what happens when you leave. Shellac's terminals belong to the machine, so they keep running when you quit the app or close the lid. Then you can pick them up from [your phone](/features/iphone-ipad/). Solo has no mobile app.

The third is the role of the app. Shellac has no opinion about how your agents work together. It doesn't steer them. It shows you [which one needs you](/features/agent-status/), lets you answer, and stays out of the way. Think of it as the workshop, not the foreman.

## Price and data

Shellac is free. No tiers, no limits on projects or processes, no license key. The app sends no usage data and has no account.

Solo is free up to 4 projects and 20 processes, then $99 a year. It sends usage events and error reports. That's a normal way to run a software business. It's just not how we chose to do this one. [Here's why](/why/).

## Which one

Ask where your agents run. If the answer is "this computer", and you want them to cooperate, try Solo. If the answer is "all over the place", start with Shellac.
