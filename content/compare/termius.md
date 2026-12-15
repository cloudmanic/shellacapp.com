---
# termius.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Termius"
seoTitle: "Shellac vs Termius: a free Termius alternative for agents"
short: "Termius"
competitor: "Termius"
competitorURL: "https://termius.com/"
category: "SSH client"
description: "Looking for a Termius alternative for coding agents? Termius is an SSH client for every device. Shellac keeps your terminals and agents running, free."
weight: 90
checked: 2026-12-13
verdict: "Termius is a good SSH client that runs on nearly everything: it connects you to a machine and gets out of the way. Shellac does a narrower thing, showing the terminals and agents already running on your machines and keeping them running after you leave. If you need an SSH client, get Termius; if you need to stop babysitting agents, that's us."
pickUs:
  - "You run coding agents and want to see which one is waiting on you."
  - "You want sessions that keep running with no tmux to set up."
  - "You want the same projects and panes on your Mac and your iPhone."
  - "You want your machine list synced for free, through your own iCloud."
pickThem:
  - "You need to SSH into anything: routers, client servers, a box you'll touch once."
  - "You use Android, Windows or a Linux desktop."
  - "You want a shared vault of hosts for a team."
  - "You can't, or won't, install anything on the server."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A modern SSH client"
  - what: "Price"
    shellac: "Free"
    them: "Free Starter plan. Pro is $10 a month billed yearly. Team is $20 a seat. Business is $30 a seat."
  - what: "Runs on"
    shellac: "Mac, iPhone and iPad"
    them: "iPhone, iPad, Android, macOS, Windows and Linux"
  - what: "Which machines"
    shellac: "Machines that run Herdr Core. Shellac installs it."
    them: "Any SSH host"
  - what: "When you disconnect"
    shellac: "Terminals keep running in Herdr Core"
    them: "The session ends, unless you run tmux or similar on the server"
  - what: "Coding agents"
    shellac: "Status for each one, a list of who needs you, a chat view for Claude Code"
    them: "Knows nothing about agents. It's an SSH client."
  - what: "Layout"
    shellac: "Projects, spaces, tabs and split panes, the same on every device"
    them: "Check their site"
  - what: "Sync between devices"
    shellac: "Machine list and key, through your own iCloud. Free."
    them: "Cloud vault and sync, on Pro"
  - what: "Notifications"
    shellac: "On the Mac, when an agent needs you or finishes"
    them: "Check their site"
  - what: "Teams"
    shellac: "Made for one person"
    them: "Team and Business plans"
faq:
  - q: "Is Shellac a Termius alternative?"
    a: "For checking on coding agents and long-running terminals, yes. For general SSH to any host, no. Shellac only connects to machines that run Herdr Core."
  - q: "Can I use Termius for Claude Code on my phone?"
    a: "Yes. You SSH in and run it, usually inside tmux so it survives a dropped line. Shellac does the same job with a native app, a chat view and no tmux."
  - q: "Is there a free Termius alternative for iPhone?"
    a: "Shellac for iPhone and iPad is free. Get it on the [App Store](https://apps.apple.com/app/id6846345030). It is built for terminals and agents on your own machines, not for general SSH."
  - q: "Does Shellac sync my hosts like Termius?"
    a: "Yes, through your own iCloud account. A machine you add on the Mac shows up on the iPhone and iPad. There is no Shellac account and no charge."
---

## What each one is

Termius is an SSH client. It runs on iPhone, iPad, Android, Mac, Windows and Linux. You keep a list of hosts, tap one, and you're in a shell. Paid plans add a cloud vault that syncs your hosts and keys, and tools for teams.

Shellac is a Mac, iPhone and iPad app for [Herdr Core](/herdr-core/), a small program that keeps terminals running on your machines. It uses SSH to get there, but you never see a login. You see your projects.

So Termius is a door to any machine. Shellac is a window onto work that's already going on.

## What Termius does well

It goes anywhere SSH goes. A router, a client's server, a Raspberry Pi behind the couch. Nothing has to be installed on the far end. And it runs on every kind of device you might own, which Shellac does not.

If you look after a lot of machines for a living, you want an SSH client, and Termius is a good one. Shellac doesn't replace it.

## Where they differ

The difference shows the moment you disconnect.

With an SSH client, the session is yours. Close the app or lose the signal, and the shell goes with it. To keep work alive, you run tmux on the server and remember to reattach. It works. It's also a chore, twice over on a phone keyboard.

With Shellac, the terminals belong to the machine. Herdr Core holds them. You come and go; they don't notice. Open the app on another device and the same tabs and panes are there, [laid out the same way](/features/projects-panes/).

Then there are the agents. An SSH client shows you text. It can't know that the text is Claude Code asking for a yes. Shellac can: every space shows [working, needs you or done](/features/agent-status/), and one list gathers the agents waiting on you across every machine.

On a phone, that changes the job. You're not squinting at a terminal to find out what happened. You open [the chat view](/features/iphone-ipad/), read the last answer, type a reply and put the phone away. When you do want the raw terminal, it's one tap, with the extra keys a terminal needs.

## What Shellac asks of you

One thing: Herdr Core has to run on the machine. Shellac installs it for you over SSH, the first time you add the machine. If you can't install software there, Shellac can't help, and an SSH client can.

## Use both

Most people who need Termius should keep it. Use it for the odd host and the client's server. Use Shellac for your own machines, where the agents live. They don't overlap enough to argue.
