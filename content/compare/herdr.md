---
# herdr.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Shellac vs Herdr"
seoTitle: "Shellac and Herdr: two apps, one Herdr Core"
short: "Herdr"
competitor: "Herdr"
competitorURL: "https://herdr.dev/"
category: "The Herdr team's own apps"
description: "Shellac and the Herdr app are both clients for Herdr Core. See how a native Mac and iPhone app from another shop differs from Herdr's own apps."
weight: 10
checked: 2026-12-13
verdict: "This one isn't a contest: both apps sit on the same Herdr Core, and you can run both on the same machines. Herdr's own apps go more places and bend further. Shellac is the native Apple one, with projects, a chat view, worktrees and Git built in."
pickUs:
  - "You live on a Mac, an iPhone and an iPad, and want an app made only for them."
  - "You want your work sorted into projects that span machines."
  - "You want to read Claude Code as a chat, and flip back with ⌘/."
  - "You want worktrees, files and Git changes ready on day one."
  - "You want your Mac to tell you when an agent needs you."
pickThem:
  - "You use Windows, Linux or Android."
  - "You want the app made by the people who make Core."
  - "You like shaping your own layout by asking an agent to change it."
  - "You want agents that start other agents."
rows:
  - what: "What it is"
    shellac: "A native Mac, iPhone and iPad client for Herdr Core"
    them: "The Herdr team's own desktop and mobile apps for Herdr Core"
  - what: "Made by"
    shellac: "Cloudmanic Labs"
    them: "The Herdr team, who also make Core"
  - what: "Price"
    shellac: "Free"
    them: "Free"
  - what: "Source"
    shellac: "Open source"
    them: "Open source (Apache 2.0)"
  - what: "Desktop"
    shellac: "Mac, macOS 14 or later"
    them: "macOS (Apple silicon), Linux and Windows"
  - what: "Phone and tablet"
    shellac: "iPhone and iPad. In App Store review, out shortly."
    them: "iPhone, iPad and Android"
  - what: "Layout"
    shellac: "Projects, spaces, tabs and panes. A project can span machines."
    them: "Yours to shape. Ask an agent to edit the config, or start from the gallery."
  - what: "Agent status"
    shellac: "Working, needs you, done"
    them: "Working, needs you, done"
  - what: "Chat view"
    shellac: "Yes, for Claude Code"
    them: "Not mentioned on their site"
  - what: "Worktrees"
    shellac: "One step, from the sidebar"
    them: "Not a headline feature on their site"
  - what: "Files and Git changes"
    shellac: "Built in, on the Mac and the phone"
    them: "Not mentioned on their site"
  - what: "Account"
    shellac: "None"
    them: "None"
  - what: "Usage data"
    shellac: "The app sends none"
    them: "Desktop sends one anonymous report a day, which you can turn off. Mobile sends none."
faq:
  - q: "Is Shellac made by the Herdr team?"
    a: "No. Shellac is made by Cloudmanic Labs. Herdr Core is a separate project by the Herdr team. Shellac is a client for it, with thanks."
  - q: "Is there a Herdr app for Mac and iPhone?"
    a: "There are two ways to get one. The Herdr team makes its own desktop and mobile apps. Shellac is a second option: a native Swift app for Mac, iPhone and iPad that connects to the same Herdr Core."
  - q: "Can I use Shellac and the Herdr app at the same time?"
    a: "Yes. Both look at the same Herdr Core, so a terminal started in one shows up in the other. In Shellac, terminals made elsewhere appear under “Not in a space”."
  - q: "Does Shellac work with the Herdr TUI?"
    a: "No. The Herdr TUI runs its own server and does not share agents with Herdr Core. Shellac works with Herdr Core only."
  - q: "Do I have to install Herdr Core myself?"
    a: "No. If a machine has no Herdr Core, Shellac installs it there with Herdr's own installer."
---

## What each one is

Herdr Core is a small program that runs on each of your machines and keeps your terminals alive. It draws nothing. It needs a window to look through.

The Herdr team makes two such windows: a desktop app for Mac, Linux and Windows, and a mobile app for iPhone, iPad and Android. Both are free and open source.

Shellac is another window. We made it at Cloudmanic Labs, in Swift, for the Mac, iPhone and iPad only. It talks to the same Core over the same SSH. There's [more on how the two fit together here](/herdr-core/).

## First, thanks

Shellac exists because Core does. The Herdr team published Core's API and invited people to build their own clients. We took them up on it. If Core didn't keep terminals running, Shellac would have nothing to show you.

So this page isn't an argument for leaving Herdr. You can't. Shellac needs it.

## Where they differ

Herdr's app is built to be shaped. You ask an agent to change a config file, and the app changes. There's a gallery of layouts and mods that other people made. If you like a tool you can bend, that's a real strength, and Shellac doesn't try to match it.

Shellac makes more of the choices for you. Work is sorted into [projects, spaces, tabs and panes](/features/projects-panes/), and one project can hold spaces on several machines. Any Claude Code pane flips into a [chat view](/features/chat-view/). A [worktree](/features/worktrees/) is one step from the sidebar. [Files and Git changes](/features/files-git/) open in a side panel, on the phone too. When an agent needs you, [your Mac says so](/features/agent-status/).

Herdr's apps go where Shellac doesn't: Windows, Linux and Android. If one of those is on your desk or in your pocket, the choice is made.

## Use both

Nothing stops you. Both apps look at the same Core, so a terminal started in one shows up in the other. In Shellac, terminals made somewhere else appear in the sidebar under "Not in a space". Click one and it opens. Move it into a space if you want to keep it there.

A fair way to decide: install both, give it a week, and keep the one you open without thinking.

## The Herdr TUI is something else

Herdr also has a terminal-based app, the original one. It runs its own server and doesn't share agents with Core or with the apps above. Shellac works with Herdr Core only. If the TUI is where you live today, Shellac won't see those sessions.
