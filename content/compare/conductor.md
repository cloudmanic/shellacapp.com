---
# conductor.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Conductor"
seoTitle: "Shellac vs Conductor: two Mac apps for coding agents"
short: "Conductor"
competitor: "Conductor"
competitorURL: "https://conductor.build/"
category: "Parallel agents on a Mac"
description: "Shellac vs Conductor: Conductor runs parallel coding agents on your Mac in isolated workspaces. Shellac shows agents on every machine. It is free."
weight: 70
checked: 2026-12-13
verdict: "Conductor runs agents in parallel on your Mac, each in its own workspace with a branch, a terminal and a diff. Shellac shows the terminals on every machine you own and keeps them running when the Mac sleeps. Conductor's changelog says it is joining Meta, so check their site for its current status."
pickUs:
  - "Your agents run on more than one machine."
  - "You want the work to continue with the laptop closed."
  - "You want real terminals, and a chat view when you ask for one."
  - "You want a free app from a small, independent shop."
pickThem:
  - "You want every task boxed into its own workspace from the start."
  - "You want a flow that runs from task to pull request to merge."
  - "Your work is on one Mac."
  - "You want the app to manage branches and folders for you."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A Mac app for running coding agents in parallel"
  - what: "Price"
    shellac: "Free"
    them: "Check their site"
  - what: "Desktop"
    shellac: "Mac, macOS 14 or later"
    them: "Mac only"
  - what: "Phone"
    shellac: "iPhone and iPad. In App Store review, out shortly."
    them: "Its changelog lists Conductor for iOS"
  - what: "Where agents run"
    shellac: "On any machine with Herdr Core, reached over SSH"
    them: "On your Mac. Its changelog also lists remote control. Check their site."
  - what: "How work is divided"
    shellac: "Projects, spaces, tabs and panes. A worktree when you ask for one."
    them: "An isolated workspace for each task, with its own branch, terminal and diff"
  - what: "The path to done"
    shellac: "You drive. Review changes, commit and push from the side panel."
    them: "Built in: task, pull request, merge"
  - what: "Agents"
    shellac: "Any agent that runs in a terminal"
    them: "Claude Code, Codex, Cursor, OpenCode and others"
  - what: "Lid closed"
    shellac: "Terminals keep running on the machines that hold them"
    them: "Check their site"
  - what: "Chat view"
    shellac: "Yes, for Claude Code"
    them: "Check their site"
  - what: "Where it stands"
    shellac: "New, and actively made"
    them: "Its changelog says Conductor is joining Meta. Check their site."
faq:
  - q: "What is Conductor for Claude Code?"
    a: "Conductor is a Mac app that runs several coding agents at once, Claude Code among them. Each task gets its own workspace with a branch, a terminal and a diff."
  - q: "Is Conductor still available?"
    a: "As of December 2026 its site and changelog are live, and the changelog says Conductor is joining Meta. Check their site for its current status before you plan around it."
  - q: "Is Shellac a Conductor alternative?"
    a: "For running several agents and knowing which one needs you, yes. Shellac does not box each task into a workspace or open pull requests for you. It does reach every machine you own, and it is free."
  - q: "Can Shellac run agents on a remote machine?"
    a: "Yes. That is what it is for. Add a machine over SSH and its terminals show up beside your Mac's."
---

## What each one is

Conductor is a Mac app for running coding agents in parallel. You hand it a task, and the task gets an isolated workspace: its own branch, its own terminal, its own diff. When the agent is finished, the flow carries on to a pull request and a merge. It supports Claude Code, Codex, Cursor, OpenCode and more.

Shellac is a Mac, iPhone and iPad app for [Herdr Core](/herdr-core/). Core runs on each of your machines and keeps terminals alive. Shellac shows every one of them in a single window.

Both are for the person with too many agents and not enough attention.

## What Conductor does well

It has a clear idea of how agent work should go, and it builds the track for you. One task, one workspace, one branch. Nothing leaks into anything else. You don't have to think about worktrees or folders, because the app thought about them first.

For a lot of people, that structure is exactly the help they want.

## Where Shellac differs

Shellac gives you a place, not a process.

The place is wider. Conductor's home is your Mac. Shellac's is [every machine you can reach over SSH](/features/machines/): the Mac, the Linux box, the server in another country. A project can hold spaces on all three.

The place stays open. Terminals belong to the machines, so they keep running when your laptop sleeps. You can look in from [your phone](/features/iphone-ipad/) at dinner, answer one agent, and put the phone down.

And the process is yours. Shellac doesn't make a workspace for every task. When a branch deserves its own folder, a [worktree](/features/worktrees/) is one step. When it's time to look at the work, [Git changes and history](/features/files-git/) are in the side panel, and you commit and push from there. No pull request machinery. You already have a way of doing that.

## A note on Conductor's future

Conductor's own changelog has an entry that says it is joining Meta. We don't know what that means for the app, and we won't guess. If you're choosing a tool to build habits on, read their site first.

What we can speak for is our side. Shellac is free and it's made by Cloudmanic Labs, a small company that has made software for more than twenty years and already has a business. Shellac doesn't have to become one. [The longer version is here](/why/).

## Moving over

There's nothing to convert. Add your Mac as a machine, make a space for each piece of work, and start your agents. If you liked one branch per task, make a worktree for each. It takes about as long as reading this sentence.
