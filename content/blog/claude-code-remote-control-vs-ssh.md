---
# claude-code-remote-control-vs-ssh.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Claude Code Remote Control vs SSH: which should you use?"
seoTitle: "Claude Code Remote Control vs SSH: which should you use?"
description: "Claude Code Remote Control is quick to set up and goes through Anthropic. SSH takes more setup and goes straight to your machine. Here is how to choose."
date: 2026-11-17
lastmod: 2026-12-13
cover: "chisels"
coverAlt: "A row of wood chisels with honey-colored handles on a walnut wall rack, with one slot empty"
faq:
  - q: "What is Claude Code Remote Control?"
    a: "It is Anthropic's way to reach a Claude Code session on your own computer from claude.ai/code or the Claude phone apps. You start it with `claude remote-control`, or `/remote-control` inside a session."
  - q: "Does Remote Control work with an API key?"
    a: "No. It needs a paid Claude plan. API keys are not supported."
  - q: "Does Remote Control run my code in the cloud?"
    a: "No. The session runs on your machine, which must stay on. The connection between your phone and that machine goes through Anthropic's servers. Cloud sessions are a separate thing that does run on Anthropic's machines."
  - q: "Can I use Remote Control and SSH together?"
    a: "Yes. They don't get in each other's way. Many people use Remote Control for a quick look from the phone and SSH for everything else."
---

There are two ways to reach a Claude Code session that is running somewhere else. Anthropic made one. The other is thirty years old.

Both are good. They are good at different things.

## What Claude Code Remote Control is

Remote Control connects a Claude Code session on your own computer to claude.ai/code and to the Claude apps on iPhone and Android.

Start it from a shell:

```sh
claude remote-control
```

Or from inside a session that is already running:

```
/remote-control
```

Open the Claude app, and the session is there. You read it and answer it like a chat.

A few facts worth knowing before you lean on it:

- **It needs a paid Claude plan.** API keys are not supported.
- **Your computer must stay on**, and the `claude` process must keep running. Remote Control is a window, not a host.
- **The connection goes through Anthropic's servers.** Your phone and your computer each talk to Anthropic, and Anthropic joins the two.
- **It can send push notifications** to your phone.
- **Server mode** can run up to 32 sessions, with a worktree for each if you want.
- **It is for Claude Code.** Other agents are not part of it.

One thing people mix up: Remote Control is not the same as a cloud session. With Remote Control the work happens on your machine. A cloud session runs on Anthropic's machines.

## What plain SSH gives you

SSH is a secure line from one computer to another. You sign in, you get a shell, you run what you like.

For Claude Code it looks like this:

```sh
ssh you@studio.local
tmux new -s work
claude
```

The `tmux` line matters. Without it, the session ends when the connection drops. With it, you detach, walk away, and come back later:

```sh
ssh you@studio.local
tmux attach -t work
```

What you get from this:

- **A straight line.** Your device talks to your machine. No company in the middle.
- **Any agent.** Claude Code, Codex, whatever comes next. SSH does not care.
- **Any machine.** Your Mac, a Linux box, a server on another continent.
- **No plan to buy.** It works with an API key the same as with a subscription.
- **Everything else on the machine.** Logs, a database shell, the dev server. Not only the agent.

What you don't get: push notifications, a chat-shaped screen, or any help at all with setup. You handle keys. You handle how the phone reaches the machine when you are not home, with a VPN or a tool like Tailscale.

## Side by side

| | Remote Control | SSH |
|---|---|---|
| Setup | One command | Keys, a network path, tmux |
| What you need to pay for | A paid Claude plan | Nothing |
| Path | Through Anthropic's servers | Direct to your machine |
| Agents | Claude Code | Any |
| On a phone | The Claude app, chat style | A terminal in an SSH app |
| Push notifications | Yes | No, not by itself |
| Machine must stay on | Yes | Yes |
| Other terminals on the machine | No | Yes |

## When Remote Control is the right call

Pick it when most of these are true:

- You use Claude Code and nothing else.
- You already pay for a Claude plan.
- You work on one machine, or two.
- You want push alerts on your phone today.
- You would rather not think about keys and networks.

That describes a lot of people. For them, Remote Control is the plain best answer, and you should not let anyone talk you into more setup than you need.

## When SSH is the right call

Pick it when any of these are true:

- You run more than one kind of agent.
- You use an API key, not a subscription.
- You work on servers that already speak SSH, and adding another path to them is not something you want.
- You, or your company, would rather the traffic went straight from your device to your machine.
- You want the whole machine, not only the agent.

SSH asks more of you at the start. After that it asks for nothing.

## You don't have to choose

The two don't get in each other's way. A session you started over SSH inside tmux can also be opened with `/remote-control`. Plenty of people use Remote Control for a quick look from the couch and SSH for the real work.

Try both for a week. You will know which one you reach for.

## The part SSH is bad at, and what people do about it

Plain SSH has two weak spots for agent work.

**It does not tell you who needs you.** Six tmux windows look the same whether the agent in them is working or has been waiting an hour for a yes.

**It is hard to read on a phone.** An agent's terminal screen was made for a wide window.

A few tools fix these and keep the straight SSH line. Herdr and Rex both show agent status and have phone apps. Zellij has an inbox of what is working, done or waiting. We compare several of them in [Herdr vs tmux vs cmux](/blog/herdr-vs-tmux-vs-cmux/).

Shellac is our own take. It is a native Mac and iPhone app that reaches each machine over SSH and shows every terminal in one window. It marks each agent as working, waiting or done, and the Mac taps you on the shoulder when one needs you. It can flip a Claude Code pane into [a clean chat](/features/chat-view/), which is most of what makes Remote Control pleasant to read.

To be fair about the limits: Shellac needs [Herdr Core](/herdr-core/) on each machine, though it installs it for you. The chat view reads Claude Code only, for now. The iPhone app is with Apple for review and will be out shortly. And the phone does not send push alerts yet, which Remote Control does.

It is free, with no account. There is a fuller comparison at [Shellac and Claude Code Remote Control](/compare/claude-code-remote-control/).

## The short answer

One agent, one machine, a paid plan, and you want it working now: Remote Control.

Several agents, several machines, or a wish to keep the line between you and your computers your own: SSH, with something on top that tells you who is waiting.
