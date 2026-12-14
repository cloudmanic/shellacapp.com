---
# chat-says-no-conversation.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "The chat says No conversation to show"
description: "Fix a chat view that says No conversation to show or stays empty. The usual cause is that Claude Code is not running in that terminal."
group: "Fix a problem"
weight: 50
---

The chat view reads a Claude Code conversation. When the pane has no Claude Code session, there is nothing to read, and you see "No conversation to show". Start Claude Code in that terminal and switch back.

## The fix that works most of the time

1. Press **Show Terminal**, or press <kbd>⌘</kbd><kbd>/</kbd>.
2. Look at the terminal. Is Claude Code running there?
3. If not, start it the way you always do.
4. Press <kbd>⌘</kbd><kbd>/</kbd> again to go back to the chat.

The message in the app says the same: "The chat view works with Claude Code. Start it in this terminal, then come back."

## Other causes

**You use another agent.** The chat view works with Claude Code only for now. For other agents, use the terminal. Status and notifications still work for agents that report them.

**Claude Code quit.** When Claude Code ends, for example after `/exit`, the pane goes back to the terminal by itself. Start Claude Code again to get the chat back.

**You are in the wrong pane.** The chat belongs to one pane. Click the pane where Claude Code runs, then press <kbd>⌘</kbd><kbd>/</kbd>.

**Show Chat is not in the right-click menu.** That item only shows when Claude Code runs in the pane.

## The chat is open but looks empty

**"Reading the conversation…"** Shellac is loading it from the machine. A long conversation on a slow connection takes a moment.

**"No messages yet. Type below to start."** The session is new. Type your first message.

**Old messages are missing.** The chat starts with the newest part of a long conversation. Press **Show earlier messages** at the top.

**The conversation was cleared.** After `/clear` in Claude Code, the old messages are gone from the conversation. Messages you sent from the chat box can still be brought back with <kbd>↑</kbd> in an empty box.

## The chat does not update

The chat reads the conversation from the machine about once a second. If it stops, check the connection. A machine that says **Reconnecting** cannot send new messages to you. See [Cannot connect, or it keeps reconnecting](/help/cannot-connect-or-keeps-reconnecting/).

## You can always use the terminal

The chat is another view of the same session. If the chat gives you trouble, press <kbd>⌘</kbd><kbd>/</kbd> and work in the terminal. Nothing is lost.

More about the chat: [The chat view](/help/chat-view/).

Still stuck? [Write to us](/contact/).
