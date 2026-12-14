---
# chat-view.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Chat view"
seoTitle: "A clean chat view for Claude Code on Mac and iPhone · Shellac"
description: "Flip any Claude Code terminal into a clean chat on Mac, iPhone or iPad. Same agent underneath. Tool runs fold away, diffs read clearly, pictures paste in."
short: "Chat view"
weight: 40
eyebrow: "A chat view for Claude Code"
headline: "Read it like a conversation."
lede: "Flip any Claude Code pane into a clean chat. Same agent, same terminal underneath, just easier to read. Flip back whenever you like."
shot: "mac-chat-s"
shotAlt: "A Claude Code session shown as a chat in Shellac, with a folded run of tools, a diff of the changed lines and the message box"
points:
  - "Tool runs fold into one quiet line."
  - "Paste a picture. Run a slash command."
  - "Change the model or the effort from the line below."
blocks:
  - icon: "chat"
    title: "One key, both views"
    text: "<kbd>⌘</kbd><kbd>/</kbd> flips a pane between terminal and chat. Nothing restarts. It's the same Claude Code either way."
  - icon: "minus"
    title: "The noise folds away"
    text: "Twelve file reads and a search become one line: *Read 12 files, ran 1 search*. Open it when you care. Most of the time you don't."
  - icon: "branch"
    title: "Diffs you can read"
    text: "Edits show as real diffs, with colors and line numbers. Tables are tables. Code is code."
  - icon: "slash"
    title: "Slash commands"
    text: "Type `/` for Claude Code's commands and your own skills, in a list you can search."
  - icon: "image"
    title: "Pictures"
    text: "Paste or drop a screenshot into the message box. Shellac copies it to the machine and hands it to the agent."
  - icon: "wrench"
    title: "A useful bottom line"
    text: "The model, the effort, the branch and how full the context is. Click the model or the effort to change it."
faq:
  - q: "Does the chat view work with Codex or other agents?"
    a: "Not yet. Today it reads Claude Code. Other agents run in the normal terminal view, which works with everything."
  - q: "Is the chat view a different agent or a wrapper?"
    a: "No. It reads the conversation Claude Code already keeps on its own machine, and it types your message into the same terminal. Flip back and you'll see it there."
  - q: "What happens when Claude asks for permission?"
    a: "The chat shows that Claude is waiting and offers a button to answer. The answer happens in the terminal, where Claude asks it."
  - q: "Does my conversation go through your servers?"
    a: "No. It goes from your machine to your app over SSH. We never see it."
---

{{< shot name="mac-slash-s" alt="The slash command list open above the message box in Shellac's chat view" caption="Type / and pick. Your own skills are in the list too." >}}

## Why a chat view at all

A terminal is the right home for an agent. It's a poor place to read a long answer. The good part scrolls away under tool output. A table arrives as a pile of pipes.

So Shellac gives you a second way to look at the same thing. The agent doesn't know or care. You get an answer you can read with a cup of coffee in your other hand.

## On the phone, it matters more

A terminal on a small screen is hard work. A chat isn't. On [iPhone and iPad](/features/iphone-ipad/) the chat view is how most people read their agents, and the terminal is one tap away for when they need it.

## The fine print

The chat view is new, and we kept it small. It reads Claude Code only. Permission questions are answered in the terminal. It shows the recent part of a long conversation, not all of it. Each of these is on our list.
