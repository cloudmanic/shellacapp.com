---
# the-agents-list.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "The Agents list"
description: "Open one list of every agent on every machine, with the ones that need you at the top. Click an agent to jump straight to its terminal."
group: "Agents and chat"
weight: 20
---

The Agents list shows every agent on every machine in one place. The agents that wait for you are at the top. Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>A</kbd> to open it.

## Open it

On the Mac, do one of these:

- Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>A</kbd>.
- Press the **Agents** button in the toolbar. It looks like a tray and shows a count.
- Press <kbd>⌘</kbd><kbd>K</kbd> and choose **Show Agents**.

On iPhone and iPad, press the tray button at the top of the **Spaces** screen. It shows a count when agents need you.

## Read it

The list has two groups:

- **Needs You**. Agents that wait for you.
- **Others**. Agents that are working, done or idle.

Each row shows:

- The agent's name, such as Claude Code.
- Its state, such as **Working** or **Done**.
- Where it is: the space and the machine.
- A short message from the agent, when it sent one.

## Jump to an agent

Click a row. Shellac opens the space, the tab and the pane where that agent runs. You do not have to remember where you started it.

When an agent needs you, answer it in its terminal. If you use the [chat view](/help/chat-view/), a banner shows the question with a button that takes you to the terminal.

## If the list is empty

You see "No agents are running". Start Claude Code or another agent in a terminal and it shows in the list.

If an agent is running but does not show, it is not reporting a status to Herdr Core. See [An agent shows no status](/help/agent-shows-no-status/).

## A good habit

Start your agents, then go do something else. When the count on the **Agents** button goes up, press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>A</kbd>, click the top row, answer, and go back to your own work. On the Mac you can also let a [notification](/help/agent-status-and-notifications/) call you.
