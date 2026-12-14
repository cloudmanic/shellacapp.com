---
# agent-status.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Agent status"
seoTitle: "See which coding agent needs you · Shellac"
description: "Every agent shows what it's doing: working, waiting on you, or done. One list covers every machine, and your Mac tells you when an agent needs an answer."
short: "Agent status"
weight: 30
eyebrow: "Agent status and notifications"
headline: "Know who needs you."
lede: "Every agent shows what it's doing: working, waiting or done. When one needs you, your Mac taps you on the shoulder. Click and you're there."
shot: "mac-agents-s"
shotAlt: "The Agents list in Shellac, with two agents that need you at the top and four others working or done"
points:
  - "One list of every agent on every machine."
  - "The ones that wait for you sit at the top."
  - "A tap on the shoulder, not a wall of noise."
blocks:
  - icon: "bell"
    title: "A dot that tells the truth"
    text: "Each space and tab carries a small dot. Blue is working. Amber needs you. Green is done. Grey is idle. Red is an error. You can read the whole room in a glance."
  - icon: "chat"
    title: "The Agents list"
    text: "Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>A</kbd> for every agent on every machine. **Needs You** comes first. Pick one and Shellac takes you to its terminal."
  - icon: "mac"
    title: "Notifications that earn their place"
    text: "Your Mac tells you about two things: an agent needs an answer, or an agent finished. Click the notification and you land in the right pane."
faq:
  - q: "Which agents show a status?"
    a: "Agents that report their state to Herdr Core, such as Claude Code and Codex. Other terminal agents run fine in Shellac. They just don't light the dot."
  - q: "Does my iPhone get push alerts?"
    a: "Not yet. On the phone, the Agents list shows who needs you when you open the app. The alerts are on the Mac for now."
  - q: "Can I turn the notifications off?"
    a: "Yes. In Settings you choose which of the two you want, and whether they make a sound."
---

{{< shot name="note" alt="A Mac notification from Shellac that says Claude Code needs you, with the project and space it came from" caption="The whole interruption. Click it and you're in the right pane." >}}

## The real cost of agents

Running one agent is easy. Running six is a job. You flip between tabs to see who's stuck. One has waited twenty minutes for you to say yes to a command. Another finished long ago.

That checking is the babysitting. It's the part we wanted gone.

## Less noise, on purpose

Shellac tells you about two moments, because those are the two that need you. It doesn't count tokens at you. It doesn't badge every line of output. It doesn't buzz when an agent is simply busy.

A good shop is quiet. When someone calls your name, it means something.

## The fine print

Status comes from the agent, through Herdr Core. If an agent doesn't report its state, Shellac can't guess it. And phones don't get push alerts yet. We'd rather say so than have you wait for a buzz that won't come.
