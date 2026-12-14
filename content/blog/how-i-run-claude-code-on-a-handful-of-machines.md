---
# how-i-run-claude-code-on-a-handful-of-machines.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "How I run Claude Code on a handful of machines"
description: "A plain walk through one working day with multiple Claude Code sessions on a laptop, an office Mac and a Linux server, without losing track of any."
date: 2026-12-03
cover: "bench"
coverAlt: "A tidy woodshop with a maple workbench and a wall of neatly hung hand tools in morning light"
---

I run a lot of Claude Code. Some on my laptop, some on a Mac in the office, some on a Linux server.

For a long time that meant a mess. A tmux session on each machine, a dozen windows in each, and a lot of "wait, which one was that?" I'd close the laptop and half the work would stop. I'd go to dinner and come back to an agent that had waited two hours for one word: yes.

This is how I do it now. It's not clever. That's the point.

## The machines

Three kinds, each with a job.

**The laptop.** Where I sit. Small things run here: a quick fix, a look at a file, anything I'm watching closely.

**The Mac in the office.** It never sleeps. Anything that needs a Mac and takes a while goes here, like the iPhone app builds for Harbor.

**The Linux server.** Also never sleeps. The API work and the long test runs live here.

The rule is simple. If a job will outlast my attention, it doesn't run on the machine with a lid.

I added each machine to Shellac once. It asked for the SSH host, signed in with the same `ssh` I already use, and installed [Herdr Core](/herdr-core/) where it was missing. That was the setup. More on that on the [machines page](/features/machines/).

## One project for each product

In Shellac, the sidebar is sorted by project. I make one project for each product we work on. Harbor is one. Shellac is one. A small Ops project holds the boring things.

Inside a project are spaces. A space is one repo on one machine. So the Harbor project has a space for the API on the Linux server, a space for the web app on the same server, and a space for the iPhone app on the office Mac.

Here's the part I like. A project doesn't care which machine a space is on. Harbor's three spaces sit together in the sidebar, though they're on two machines. I think about the product. Shellac remembers where things run.

Each space has tabs, and a tab splits into panes. My usual layout is plain: one pane with Claude Code, one with the dev server, one with tests. I set it up once. It's still there the next day, and the day after. See [projects and panes](/features/projects-panes/).

## Worktrees for the risky stuff

Running multiple Claude Code sessions in one repo is asking for trouble. Two agents editing the same files will step on each other, and you'll spend the afternoon sorting out who did what.

Git worktrees fix this. A worktree is a second checkout of the same repo, on its own branch, in its own folder. Each agent gets its own copy to make a mess in.

I used to make them by hand and could never remember the command. Now I right-click a space, choose New Worktree, and type a branch name. Shellac makes the checkout on the machine and gives it its own space, hung under the parent in the sidebar.

So when I want to try something I'm not sure about, it gets a branch and a bench of its own. If it works, I merge it. If it doesn't, I remove the worktree and nothing else was touched. The [worktrees page](/features/worktrees/) has the details.

## Knowing who needs me

This used to be the real problem. Not running the agents. Knowing which one had stopped.

An agent that's working needs nothing from me. An agent that's done can wait. But an agent that's blocked, asking if it may run a command, is wasting time until I answer. And it looks exactly like the others unless you go and check.

Shellac shows a dot beside every space. Blue is working. Green is done. Amber means it needs me. I can read the whole sidebar in a second.

There's also one list of every agent on every machine, with the ones that need me at the top. I open it with ⇧⌘A, click a row, and I'm in that terminal. And when an agent gets stuck while I'm in another window, my Mac sends a notification. One tap on the shoulder. Not a wall of noise.

That list changed how the work feels. A Claude Code multi-agent setup used to mean walking a row of machines, checking each one. Now they come to me. Details on the [agent status page](/features/agent-status/).

## Reading it as a chat

A long agent session in a terminal is hard to read back. The text is all one color of busy.

So I flip the pane to the [chat view](/features/chat-view/) with ⌘/. Same agent, same terminal underneath. But now it reads like a conversation: what I asked, what it said, what it changed. I can type a reply there, paste a screenshot, or run a slash command. ⌘/ flips it back.

It reads Claude Code only, for now. For other agents I use the terminal, which is fine. It's a good terminal.

## Walking away

Around five I close the laptop. Nothing stops, because nothing important was running on it.

Later, on the couch, I open Shellac on my phone. Same machines, same projects, same layout. It gets the machine list from my iCloud, so there's nothing to set up twice.

The phone doesn't send alerts. I'm fine with that. I open it when I choose to, look at the agents list, and see who's waiting. Usually it's one question. I answer it in the chat view, with my thumb. Then I put the phone down.

That's the whole evening shift. Two minutes, maybe. The iPhone app is in App Store review as I write this and should be out shortly. The rest is on the [iPhone and iPad page](/features/iphone-ipad/).

## What I'd tell you to copy

Not the layout. Yours will be different. These three things:

1. **Put long work on a machine that stays awake.** This matters more than any app.
2. **Give every agent its own worktree.** Shared folders are where the pain comes from.
3. **Make the agents come to you.** If you're checking on them, something's wrong with the setup.

I made Shellac because I wanted those three things without thinking about them. It's free, there's no account, and nothing goes through our servers.

[Download Shellac for Mac](/download/) and add your first machine. It takes about as long as reading this did.
