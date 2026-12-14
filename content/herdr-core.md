---
# herdr-core.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac for Herdr Core"
seoTitle: "A native Mac and iPhone app for Herdr Core · Shellac"
description: "Shellac is a native Mac, iPhone and iPad client for Herdr Core. Connect over SSH and get projects, agent status, a chat view, worktrees and Git. Free."
layout: "herdr-core"
headline: "The native Mac and iPhone client for Herdr Core."
lede: "Herdr Core keeps your terminals and agents running on your machines. Shellac is a calm, native window onto all of them, from your Mac, your iPhone and your iPad."
fit: |
  [Herdr Core](https://herdr.dev/core/) is an open terminal runtime from the Herdr team. It runs on each of your machines, holds your terminals, and knows what each agent is doing. It has no window of its own. That's on purpose: Core invites people to build clients for it.

  Shellac is one of those clients. It connects to Core on every machine you own, over your own SSH, and puts everything in one place.

  We didn't write Core, and we're grateful to the people who did. It's very good.
adds:
  - icon: "folder"
    title: "Projects across machines"
    text: "Group spaces from several Cores into one project, so the server and the laptop sit side by side."
    link: "/features/projects-panes/"
  - icon: "bell"
    title: "Status, and a tap on the shoulder"
    text: "Core's agent states, shown as dots and one list. Mac notifications when an agent needs you or finishes."
    link: "/features/agent-status/"
  - icon: "chat"
    title: "A chat view for Claude Code"
    text: "Flip a Claude Code pane into a clean conversation, with diffs, tables and slash commands."
    link: "/features/chat-view/"
  - icon: "branch"
    title: "Worktrees in one step"
    text: "A new branch in its own folder and its own space, made on the machine."
    link: "/features/worktrees/"
  - icon: "book"
    title: "Files and Git"
    text: "Read files, see the diff, commit and push, on any machine, from Mac or phone."
    link: "/features/files-git/"
  - icon: "phone"
    title: "iPhone and iPad"
    text: "The same machines and layout in a native app, with your machine list synced through iCloud."
    link: "/features/iphone-ipad/"
steps:
  - title: "Add the machine"
    text: "Give Shellac the address of a machine that runs Core. It signs in with your SSH."
  - title: "Shellac finds Core"
    text: "If Core is there, Shellac talks to it. If it's missing or old, Shellac offers to install or update it."
  - title: "Your terminals appear"
    text: "Anything already running in Core shows up at once, under **Not in a space**, ready to be filed into a project."
faq:
  - q: "Is Shellac made by the Herdr team?"
    a: "No. Shellac is made by Cloudmanic Labs. It's an independent client for Herdr Core, and it isn't tied to or endorsed by the Herdr project."
  - q: "Herdr has its own apps. Why would I use Shellac?"
    a: "Herdr's apps are free, open source and run on more platforms, including Windows, Linux and Android. Shellac is for people who want a native Apple app with projects across machines, a chat view, worktrees and Git built in. [The full comparison is here](/compare/herdr/)."
  - q: "Can I use Shellac and Herdr's app on the same Core?"
    a: "Yes. They're two windows onto the same terminals. A terminal you start in one shows up in the other."
  - q: "Does Shellac work with the Herdr TUI?"
    a: "No. The Herdr TUI is the original terminal program with its own server. Shellac talks to Herdr Core, which is a separate thing."
  - q: "Do I have to install Herdr Core myself?"
    a: "No. When you add a machine, Shellac checks for Core and installs it if it's missing. You can update it later from Settings."
  - q: "Does Shellac change anything in Core?"
    a: "It makes and closes terminals, the way any client does. Its own details, such as which project a space belongs to, are kept in Shellac's own files, not in Core."
---

## Why we built on Core

We'd built the hard part ourselves before, more than once: keep a terminal alive on a server, notice when the network drops, put it all back. It's dull, careful work, and it's never finished.

Then Herdr Core came out. A small program that holds terminals, tracks agents, and speaks a clear, documented protocol to any client that asks. It did the dull part well, in the open.

So we stopped building that part, and spent our time on the part you look at.

## What "client" means here

Your terminals never live in Shellac. They live in Core, on your machine. Shellac asks Core what's running and draws it. When you type, Shellac passes the keys along.

This is why you can quit Shellac and lose nothing. It's also why you can leave Shellac for another client tomorrow and lose nothing. Your work isn't held by our app. We think that's how it should be.

## If you're new to Herdr

You don't need to learn it first. [Download Shellac](/download/), add your Mac or a server, and Shellac sets up Core for you. You'll only know it's there because your terminals stop dying.

*Herdr and Herdr Core are projects of their own authors. Shellac is an independent app.*
