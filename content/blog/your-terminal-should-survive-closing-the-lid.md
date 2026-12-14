---
# your-terminal-should-survive-closing-the-lid.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Your terminal should survive closing the lid"
description: "Why a terminal dies when your laptop sleeps, what tmux and screen did about it, and how a session server gives you persistent terminal sessions."
date: 2026-12-08
cover: "lid"
coverAlt: "A closed laptop on a wooden workbench in a dim shop, beside a jar of shellac and a brush"
---

You start a long job on a server. A build, a migration, an agent with an hour of work ahead of it. Then you close the laptop to go to lunch.

The job dies.

It has worked this way for decades, and most of us stopped being surprised by it. We should be a little surprised. A program on a server in another city stopped because a lid closed in a coffee shop.

## Why it dies

A terminal window is not the program. It's a view of the program.

When you open a terminal, the system starts a shell and ties it to that window. Whatever you run belongs to that shell. When the window goes away, the system tells the shell, and the shell tells its children. They stop.

Over SSH there's one more link in the chain. The shell on the server belongs to your SSH connection. Close the lid, the Wi-Fi drops, the connection ends, and the server cleans up everything that hung from it.

None of this is a bug. It's tidy. A program with nobody watching usually should stop.

But an agent doing an hour of work is not that kind of program. It doesn't need you watching. It needs you to come back later.

## What tmux and screen did

People solved this a long time ago. The answer was to put something in between.

`screen` came first, and `tmux` after it. Both do the same basic thing. A small program runs on the machine and owns your shells. Your terminal window attaches to it, the way a monitor plugs into a computer. Unplug the monitor and the computer keeps running.

So you SSH in, start tmux, start your job and detach. The job belongs to tmux, not to your connection. Close the lid. Come back, attach, and there it is.

This is a good idea. It's the right idea. We used tmux for years and we have nothing bad to say about what it does.

What it asks of you is another matter.

You have to remember to start it before the job, not after. You have to learn the key chords, and then a second set when you nest one tmux in another. You have to keep track of which session is on which machine. And on a phone, typing a prefix key on a glass keyboard is nobody's idea of a good time.

tmux gives you persistent terminal sessions. It doesn't give you anywhere nice to look at them.

## A session server made for this

[Herdr Core](/herdr-core/) is a newer take on the same idea. It's a separate project by the Herdr team, free and open source.

Core runs on each of your machines and owns the terminals there. That part is like tmux. Two things are different.

First, it doesn't draw anything. It has no status bar and no key chords. It keeps terminals alive and lets an app connect and show them. The looking part is left to something built for looking.

Second, it knows about agents. A coding agent can tell Core what it's doing: working, waiting on you, or done. So an app can show that, across every machine, without scraping the screen and guessing.

## Where Shellac comes in

Shellac is the app that connects. It's a native Mac app, and a native iPhone and iPad app, for Herdr Core.

You add a machine once. Shellac reaches it over SSH and talks to Core there. If the machine has no Core, Shellac installs it for you. From then on, every terminal on that machine shows up in one window, sorted into your [projects](/features/projects-panes/).

There's nothing to remember to start. A terminal you open in Shellac is already held by Core. You never attach or detach. You just look, or stop looking.

So the lid thing goes away:

- **Quit the app.** The terminals keep running.
- **Close the lid.** Same.
- **Lose the Wi-Fi.** Shellac shows a quiet banner, keeps your terminals on screen, and reconnects by itself. Nothing is lost, because nothing was running in the app.
- **Walk away.** Open Shellac on your phone and the same terminals are there. Details are on the [iPhone and iPad page](/features/iphone-ipad/).

We call this [leaving it to cure](/features/keeps-running/). You brush it on and walk away.

## What it can't do

Here's the honest limit. Core keeps terminals alive while the machine is on. If the machine itself restarts, the processes are gone. No session server can keep a program running through a reboot.

Your layout comes back, because Shellac saves it on the machine. Your projects, spaces, tabs and panes are all where you left them. But the agent that was mid-task will need to be started again.

That also means a laptop is the wrong home for long work. Your laptop sleeps. When it sleeps, its own terminals pause with it.

The fix is easy and a little old-fashioned. Run the long jobs on a machine that stays awake. A Mac mini in a closet. A cheap Linux server. Then your laptop is only the window, and closing a window never stopped anything. See [how machines work](/features/machines/).

## Is this a tmux alternative?

For a lot of people, yes. If you used tmux mostly to keep things alive and split a window, Shellac does both with nothing to memorize. We wrote a plain [comparison with tmux](/compare/tmux/), including the cases where tmux is still the better pick.

And if you love tmux, keep it. Shellac runs a real shell. You can start tmux inside it and nobody will stop you.

But try a week without it first. Start a job. Close the lid. Go to lunch.

It's a small thing to stop worrying about. It adds up.

[Download Shellac](/download/). It's free, and it will still be running when you get back.
