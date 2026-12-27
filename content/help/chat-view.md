---
# chat-view.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "The chat view"
description: "Read and answer a Claude Code session as a clean conversation in place of raw terminal text. Switch back and forth with one key at any time."
group: "Agents and chat"
weight: 30
---

The chat view shows a Claude Code session as a conversation you can read, in place of terminal text. Press <kbd>⌘</kbd><kbd>/</kbd> to switch a pane between chat and terminal. Nothing about the agent changes. It is the same session, shown another way.

The chat view works with Claude Code only for now.

## Turn it on

1. Click the pane where Claude Code runs.
2. Press <kbd>⌘</kbd><kbd>/</kbd>, or choose **Terminal > Show Chat**.
3. Press <kbd>⌘</kbd><kbd>/</kbd> again to go back to the terminal.

On iPhone and iPad, press the **Show Chat** button on the space screen.

## Send a message

Type in the box named **Message Claude Code**.

- <kbd>↩</kbd> sends.
- <kbd>⌥</kbd><kbd>↩</kbd> starts a new line.
- <kbd>↑</kbd> and <kbd>↓</kbd> in an empty box bring back messages you sent before.

While the agent works and the box is empty, the send button stops the agent.

## Slash commands

Type `/` to see a list of commands. It holds Claude Code's own commands and the commands and skills on the agent's machine.

- <kbd>↑</kbd> and <kbd>↓</kbd> move.
- <kbd>⇥</kbd> fills in the marked command.
- <kbd>↩</kbd> runs it.
- <kbd>esc</kbd> closes the list.

## Model, effort and more

A line near the box shows the model, the effort, the git branch and how full the context is. Click the model or the effort to change it.

## Pictures

Paste a picture with <kbd>⌘</kbd><kbd>V</kbd>, drop one on the chat, or press **Add a Picture**. See [Paste a picture](/help/paste-a-picture/).

## Answer buttons

On the Mac, Claude Code can show buttons above the message box, such as **Merge**, or **Yes** and **No**. Press one to send that answer. See [Answer buttons and the Shellac skill](/help/answer-buttons/).

## When the agent asks for permission

The chat view cannot answer permission questions yet. A banner shows the question. Press **Answer in Terminal** on the Mac, or **Answer** on the phone, and answer there. Then press <kbd>⌘</kbd><kbd>/</kbd> to come back.

## Width

On the Mac, the chat sits in a centered column. Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>F</kbd> to let it use the full width. The same choice is in **Settings > Terminal > Chat View**.

## Long conversations

The chat starts with the newest part of a long conversation. Press **Show earlier messages** at the top to read further back.

If you see "No conversation to show", read [The chat says No conversation to show](/help/chat-says-no-conversation/).

Still stuck? [Write to us](/contact/).
