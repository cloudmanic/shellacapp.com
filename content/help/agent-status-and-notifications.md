---
# agent-status-and-notifications.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Agent status and notifications"
description: "See which agents are working, done or waiting for you, and choose when your Mac sends a notification. iPhone and iPad show status but send no alerts."
group: "Agents and chat"
weight: 10
---

Shellac shows what each agent is doing, and your Mac tells you when one needs you or finishes. The iPhone and iPad apps show the same status, but they do not send alerts.

## What the states mean

| State | Meaning |
|---|---|
| **Needs you** | The agent asked a question and waits for your answer. |
| **Error** | The agent hit an error. |
| **Done** | The agent finished its turn. |
| **Working** | The agent is busy. |
| **Idle** | The agent is running but has nothing to do. |

You see a small colored dot for the state in the sidebar, on the tab, and in the [Agents list](/help/the-agents-list/).

## Which agents show a status

Status comes from Herdr Core. An agent shows a status when it reports one to Herdr Core. Shellac knows these agents by name: Claude Code, Codex, Gemini, Pi and OpenCode. If your agent shows nothing, see [An agent shows no status](/help/agent-shows-no-status/).

## Notifications on the Mac

Your Mac can show a notification for three things:

- "Claude Code needs you"
- "Claude Code hit an error"
- "Claude Code finished"

The notification names the agent, the project and the space. Click it to go to that terminal.

Shellac does not notify you about a terminal you are already looking at. And the Dock icon shows a number: how many agents wait for you.

## Choose what you get

1. Open **Settings** with <kbd>⌘</kbd><kbd>,</kbd>.
2. On the **General** tab, find **Notifications**.
3. Turn each one on or off:
   - **When an agent needs you**. This one covers errors too.
   - **When an agent finishes**
   - **Play a sound**

## If no notifications show

macOS asks one time if Shellac may send notifications. If you said no, open **System Settings > Notifications**, find **Shellac**, and allow them. Check that a Focus mode is not hiding them.

## On iPhone and iPad

The phone does not send push alerts. To see who needs you, open the app and press the **Agents** button. The button shows a count when agents wait for you.

Still stuck? [Write to us](/contact/).
