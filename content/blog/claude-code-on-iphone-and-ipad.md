---
# claude-code-on-iphone-and-ipad.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "How to use Claude Code on your iPhone or iPad"
seoTitle: "Claude Code on iPhone and iPad: 5 honest ways to do it"
description: "Five ways to use Claude Code on an iPhone or iPad, from Anthropic's Remote Control to plain SSH, with what each one needs and where each falls short."
date: 2026-11-24
lastmod: 2026-12-13
cover: "dovetail"
coverAlt: "A hand-cut dovetail joint where a pale maple board meets a dark walnut board"
faq:
  - q: "Can Claude Code run on an iPhone or iPad by itself?"
    a: "No. Claude Code runs on a computer: your Mac, a Linux box or a server. The phone or tablet is a window onto that computer. Every method here is a different kind of window."
  - q: "What is the easiest way to use Claude Code on a phone?"
    a: "If you pay for a Claude plan, Remote Control is the least setup: run `claude remote-control` on your computer and open the Claude app. If you want any agent, your own SSH and no company in the middle, use an SSH-based app."
  - q: "Does my computer have to stay on?"
    a: "Yes, for every method except Anthropic's cloud sessions. The agent runs on your machine, so the machine has to be awake and reachable."
  - q: "Is there a Shellac app for iPhone and iPad?"
    a: "Yes. It is with Apple for App Store review and will be out shortly. It is free. The Mac app is ready now."
---

Claude Code does not run on your phone. It runs on a computer, and the phone looks in.

That one fact clears up most of the confusion. The question is never "how do I install Claude Code on an iPhone." It is "which window do I want onto the machine where Claude Code is already working."

There are five honest answers today. Here is each one, what it needs, and where it falls short.

## What you need before any of this works

Three things, whatever you pick.

**A computer that stays on.** The agent lives there. If the Mac sleeps, the work stops. On a Mac that is plugged in, this keeps it awake:

```sh
caffeinate -s
```

**A way to reach it.** On the same Wi-Fi this is easy. Away from home you need a VPN, a tool like Tailscale, or a service that relays for you.

**Something that keeps the session alive.** If the connection drops, you want the agent to keep going. tmux does this. So do the newer tools below.

## 1. Remote Control and the Claude app

This is Anthropic's own answer. Start it on your computer:

```sh
claude remote-control
```

Or type `/remote-control` inside a session that is already running. Then open the Claude app on your iPhone or iPad, or claude.ai/code in a browser, and the session is there.

What it needs: a paid Claude plan. API keys are not supported. The computer must stay on and the `claude` process must keep running.

What is good: almost no setup, and push notifications on the phone when the agent wants you.

What to know: it is Claude Code only, and the connection goes through Anthropic's servers. If you run Codex or other agents beside Claude, they are not in this window. We wrote more about that trade in [Remote Control vs SSH](/blog/claude-code-remote-control-vs-ssh/).

## 2. An SSH app and tmux

The oldest way, and it still works. Run Claude Code inside tmux on the computer:

```sh
tmux new -s work
claude
```

Detach with `Ctrl-b` then `d`. From the phone, open an SSH app, sign in, and run:

```sh
tmux attach -t work
```

Two good SSH apps for iPhone and iPad are Termius and Blink Shell. Termius has a free Starter plan, and Pro is $10 a month billed yearly. Blink Shell has a two-week trial, then $19.99 a year. Prices are as of December 2026.

What is good: it works with every agent, on any machine, and nothing sits between you and your computer.

What to know: you are typing into a terminal on glass. Claude Code's screen was drawn for a wide window and a real keyboard. Scrolling back through a long answer with your thumb is slow. And nothing tells you which session is waiting on you. You go and look.

## 3. Herdr's mobile app

Herdr has free apps for iPhone, iPad and Android. They connect straight to Herdr Core on your machine over SSH. Herdr says there is no Herdr account and no server of theirs in between.

You get an inbox sorted by who needs you, who is done, who is working and who is idle, plus a live terminal, a compose box and dictation.

What to know: it works with Herdr Core, not with the older Herdr terminal app. If you already use Herdr on the desktop, this is the natural pick. More on how the pieces fit in [Shellac and Herdr](/compare/herdr/).

## 4. Happy

Happy is a free, open source client with a Mac desktop app and apps for iPhone and Android. The phone pairs with Happy Desktop by QR code. Both sides connect out to Happy's relay, and the traffic is encrypted end to end.

It works with Claude and Codex, among others. Voice is the one paid feature.

What is good: pairing by QR code means no SSH setup and no VPN.

What to know: there is a relay in the middle. It is encrypted, and for many people that is fine. If you want a straight line to your own machine, pick an SSH-based way.

## 5. Shellac

This is ours, so weigh it that way.

[Shellac on iPhone and iPad](/features/iphone-ipad/) is a native app that shows the same machines, projects and tabs as Shellac on the Mac. It connects straight to your machines over SSH. No account, no tracking, no relay.

Two things make it good on a small screen. The [chat view](/features/chat-view/) turns a Claude Code pane into a clean conversation you can read with one thumb, and you answer in a normal message box. And the Agents list puts the ones that need you at the top.

What to know, plainly:

- The iPhone and iPad app is with Apple for App Store review. It will be out shortly. The Mac app is ready now.
- Each machine needs [Herdr Core](/herdr-core/). Shellac installs it for you.
- The chat view reads Claude Code only, for now. Other agents show as terminals.
- The phone does not send push alerts yet. It shows who needs you when you open the app.

It is free.

## The trade-offs in one table

| Way | What it needs | The path to your machine | Agents | Cost |
|---|---|---|---|---|
| Remote Control | A paid Claude plan | Anthropic's servers | Claude Code | Part of your plan |
| SSH app and tmux | An SSH app, tmux, a network path | Direct | Any | Free to about $10 a month |
| Herdr mobile | Herdr Core, SSH | Direct | Any terminal agent | Free |
| Happy | Happy Desktop on a Mac | Happy's relay, encrypted | Claude, Codex and others | Free, voice is paid |
| Shellac | Herdr Core, SSH | Direct | Any, with a chat view for Claude Code | Free |

## Which one should you pick?

**You only use Claude Code and you want it working in five minutes.** Remote Control. It is hard to beat for setup, and it has push alerts.

**You live in tmux and you like it.** An SSH app. You already have everything you need.

**You use Herdr on the desktop.** Herdr's own mobile app.

**You don't want to touch SSH or a VPN.** Happy.

**You run several agents on several machines and you want to read them, not squint at them.** Shellac, once the iPhone app is out. Start with [the Mac app](/download/) today and the phone will know your machines the day it lands.

## One last thing

Whatever you choose, make the answer short. The point of checking an agent from your phone is to say yes, or no, or "try the other way," and then put the phone down.

If you find yourself writing code on a phone keyboard at dinner, the tool is not the problem.
