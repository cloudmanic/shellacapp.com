---
# blink-shell.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Blink Shell"
seoTitle: "Shellac vs Blink Shell: SSH from iPad, or your agents"
short: "Blink Shell"
competitor: "Blink Shell"
competitorURL: "https://blink.sh/"
category: "Terminal for iPhone and iPad"
description: "Shellac vs Blink Shell: Blink is a pro Mosh and SSH terminal for iPad and iPhone. Shellac shows your coding agents and keeps their terminals running."
weight: 120
checked: 2026-12-13
verdict: "Blink Shell is a serious Mosh and SSH terminal for the iPad and iPhone, and it takes you to any server. Shellac is not a general SSH app: it shows the terminals and agents on your own machines, the same on the Mac as on the phone. For SSH from an iPad, pick Blink; for checking on agents, pick Shellac."
pickUs:
  - "You want to check on coding agents, not manage servers."
  - "You want the same projects and panes on your Mac and your iPad."
  - "You want sessions that keep running with no tmux to set up."
  - "You'd rather read an agent as a chat than as a small terminal."
  - "You want it free."
pickThem:
  - "You need SSH or Mosh to any server from an iPad or iPhone."
  - "Your connection is poor or keeps changing. Mosh is made for that."
  - "You can't install anything on the server."
  - "You want a full, keyboard-first terminal on the iPad."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "A pro terminal for iOS and iPadOS"
  - what: "Price"
    shellac: "Free"
    them: "Two-week trial, then $19.99 a year"
  - what: "Source"
    shellac: "Open source"
    them: "Open source (GPL-3.0)"
  - what: "Runs on"
    shellac: "Mac, iPhone and iPad"
    them: "iPhone and iPad"
  - what: "How it connects"
    shellac: "SSH, to Herdr Core on the machine"
    them: "Mosh and SSH, to any server"
  - what: "Which machines"
    shellac: "Machines that run Herdr Core. Shellac installs it."
    them: "Any SSH host"
  - what: "When you close the app"
    shellac: "Terminals keep running in Herdr Core"
    them: "You need tmux or similar on the server to keep work going"
  - what: "Coding agents"
    shellac: "Status for each one, a list of who needs you, a chat view for Claude Code"
    them: "Knows nothing about agents. It's a terminal."
  - what: "Mac app"
    shellac: "Yes, with the same projects"
    them: "No"
  - what: "Layout"
    shellac: "Projects, spaces, tabs and panes, the same on every device"
    them: "Check their site"
faq:
  - q: "What is the best way to SSH from an iPad?"
    a: "For general SSH, a terminal app such as Blink Shell or Termius. If the goal is to check on coding agents on your own machines, Shellac does that without a login or tmux."
  - q: "Is Blink Shell free?"
    a: "As of December 2026, Blink Shell has a two-week trial and then costs $19.99 a year. Its source is open under GPL-3.0. Shellac is free."
  - q: "Can I run Claude Code from an iPad?"
    a: "Yes. Claude Code runs on a Mac or Linux machine, and the iPad looks in. With Blink you SSH in and use tmux. With Shellac you open the space and read the chat view."
  - q: "Does Shellac support Mosh?"
    a: "No. Shellac uses SSH. Your terminals live in Herdr Core, so a dropped line loses nothing. The app reconnects and the terminal is as you left it."
---

## What each one is

Blink Shell is a terminal for the iPhone and iPad. It calls itself the pro terminal for iOS and iPadOS, and the claim holds up. It speaks SSH and Mosh, it's built for a hardware keyboard, and its source is open. You point it at a server and you get a shell.

Shellac is an app for Mac, iPhone and iPad that shows the terminals [Herdr Core](/herdr-core/) keeps running on your machines. It uses SSH to get there, but it isn't an SSH client in the usual sense. You don't type a host and log in. You open a project.

## What Blink does well

It gets you into anything. A cloud server, a work machine, a box at a client's office. Nothing has to be installed on the other end.

Mosh is its quiet strength. Mosh holds a session through bad Wi-Fi, a sleeping iPad and a change of network. On a train, that's the difference between working and reconnecting.

And for people who do real work on an iPad with a keyboard, it's a proper terminal, made by people who clearly use it.

## Where they differ

A terminal app gives you a shell. What happens in the shell is up to you. If you want a job to outlive the app, you run tmux on the server. If you want to know whether Claude Code is waiting on you, you attach and look.

Shellac starts from the other side. The terminals already live on the machine, in Herdr Core. The app's job is to show them and to tell you what state they're in. Every space is marked [working, needs you or done](/features/agent-status/). One list gathers the agents that need you, from every machine.

Then it tries to make a small screen bearable. On [the iPhone and iPad](/features/iphone-ipad/), a Claude Code pane opens as a [chat view](/features/chat-view/). You read the answer in normal text. You type a reply in a normal text box. The raw terminal is one tap away when you want it.

And there's the Mac. Shellac is the same thing on all three devices. The split you made at your desk is the split you see on the iPad on the couch. Blink is for iPhone and iPad only.

## What Shellac won't do

It won't SSH into a random server. A machine has to run Herdr Core, and Shellac installs it when you add the machine. If you can't install software there, use Blink.

It has no Mosh. It doesn't need it to keep your work safe, because a dropped line doesn't end anything. But on a truly bad connection, Mosh will feel smoother while you type.

## Use both

Plenty of people will. Blink for the servers you look after. Shellac for the machines where your agents run. One is a door. The other is a window, and it's free.
