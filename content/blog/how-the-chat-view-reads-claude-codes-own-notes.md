---
# how-the-chat-view-reads-claude-codes-own-notes.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "How the chat view reads Claude Code's own notes"
description: "Shellac shows a Claude Code terminal as a clean chat. It is not a second agent or a wrapper. Here is how this Claude Code UI works under the hood."
date: 2026-12-10
cover: "shavings"
coverAlt: "A hand plane on a maple workbench, surrounded by curls of pale wood shavings"
---

Press ⌘/ in Shellac and a Claude Code terminal turns into a chat. Your messages on the right. The agent's answers on the left. Tool calls folded into quiet lines you can open.

Press ⌘/ again and it's a terminal.

People ask how that works, and whether a second thing is running. Nothing else is running. This note explains the whole trick. It's a simple one, and that's why it holds up.

## What we didn't do

There were two obvious ways to make a Claude Code GUI. We skipped both.

**We didn't wrap the agent.** Some tools start Claude Code themselves, in a special mode, and draw their own interface around it. Then the tool owns the agent. You can't open the same session in a plain terminal. And when the agent gets a new feature, you wait for the wrapper to catch up.

**We didn't read the screen.** You could look at the terminal's text and guess which part is a question and which is an answer. It works until the agent changes one character of its layout. Then it's wrong in ways that are hard to see.

We wanted the agent to stay a normal program in a normal terminal. The chat should be a second way to look at it. Nothing more.

## Claude Code already keeps notes

Here's the thing that makes it possible. Claude Code writes its conversation to a file, on the machine where it runs.

Each line of that file is one record. What you said. What the agent said. Each tool it called, and what the tool gave back. It's how Claude Code picks a session back up later.

So the conversation already exists as clean data. We don't have to guess at it. We only have to read it.

## Finding the right file

A machine can have many Claude Code sessions. The chat view needs the one in this pane.

Shellac's terminals run in [Herdr Core](/herdr-core/), and Core knows which process is running in each one. So Shellac asks Core for the agent's process id. From that, it finds the conversation that process is writing.

A new process means a new conversation. If you quit Claude Code and start it again in the same pane, the chat follows.

## Reading it, a little at a time

The file can be on a server on the other side of the world. Shellac doesn't copy it over. It asks the machine for the new part only.

About once a second, Shellac runs a small command on the machine, through the same connection the terminals already use. The command says, in effect: here's how far I've read, give me what's after that. While the agent is working, Shellac asks a little more often, so the words show up sooner.

Three details keep this quick on a slow link:

- **The first read takes the end of the file.** About the last 1.5 MB. A long session opens right away, showing the newest part.
- **Only lines that can be chat rows are sent.** The file holds records the agent wrote for itself, and records from its helper agents. You didn't say those and the agent didn't say them to you, so they stay on the machine.
- **Pictures from tools are left out at first.** One screenshot is bigger than a whole turn of text. Shellac fetches a tool's pictures when you open that tool's row.

No new port is opened. No new service runs on your machine. It's one more small request over the link that was already there.

## Sending a message

Reading is half of it. You also want to type.

When you send a message in the chat, Shellac pastes it into the agent's terminal and presses Return. That is all. It's the same as if you had typed it in the terminal yourself.

This is why the two views never disagree. There is one agent, and it only ever gets input one way.

Your message appears in the chat at once, slightly faded. A moment later the agent writes it into its own file, Shellac reads it back, and the faded copy becomes the real one. If you ever see a message stay faded, the agent hasn't taken it yet.

Slash commands work the same way. Type `/` and you get a list: Claude Code's own commands, plus the commands, skills and plugins found on that machine. Pick one and it's sent as text. The stop button sends an interrupt, the same as pressing Escape.

## Pictures

You can paste a picture into the chat box, or drop one on it.

Claude Code takes a picture as a file path. So when you send, Shellac copies the picture to the agent's machine, then pastes its path into the terminal. The agent attaches it the way it always does.

The picture then shows in the chat because the agent recorded it in its file. That has a nice side effect. Send a picture from your Mac, and it shows in the chat on your phone too. Nothing was synced. Both are reading the same file.

## The line under the box

Below the message box is a small line: the model, the effort level, the git branch, and how full the context is.

All of it comes from the same file. Each answer the agent writes carries those facts. Click the model or the effort and you get a menu. Pick from it and Shellac sends `/model` or `/effort`, as if you had typed it.

## Where the chat steps aside

Sometimes Claude Code asks a question that only its terminal can answer. May I run this command? Which of these three options?

That question is drawn on the terminal's screen. It isn't a message in the file. So the chat can't answer it, and we don't pretend it can. The chat shows a banner with one button that flips the pane to the terminal. You answer there and flip back.

Some slash commands open a full screen in the terminal. For those, Shellac shows the terminal by itself.

## What isn't built yet

Three things, said plainly:

1. **Other agents.** The chat view reads Claude Code only, for now. Each agent keeps its notes in its own way and needs its own reader. Codex is next.
2. **Yes and No buttons in the chat.** Today a permission question sends you to the terminal.
3. **The older part of a very long conversation.** The chat starts near the end of the file. Loading what came before is not done.

Other agents still run fine in Shellac. They get a real terminal and, if they report it, a status dot. They just don't get the chat.

## Why we like it this way

The chat view has no state of its own. It can't drift from the agent, because everything it shows was written by the agent. Close it, open it on another device, and it's the same.

It took less code than a wrapper would have. Most good designs do.

There's more on the [chat view page](/features/chat-view/), with pictures. Or [download Shellac](/download/) and press ⌘/.
