---
# agent-shows-no-status.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "An agent shows no status"
description: "Find out why an agent has no colored dot, does not show in the Agents list or sends no notification, and what you can check to fix it."
group: "Fix a problem"
weight: 40
---

Shellac does not guess what an agent is doing. It shows the status that the agent reports to Herdr Core. When an agent reports nothing, Shellac shows nothing: no dot, no row in the **Agents** list, no notification.

## Check 1: Does this agent report a status?

Agents such as Claude Code and Codex report their status to Herdr Core. Not every agent does, and how an agent is set up to report belongs to Herdr Core, not to Shellac.

Read [herdr.dev/core](https://herdr.dev/core/) to see which agents are supported and what each one needs.

## Check 2: Is the agent really running?

Click the pane and look at the terminal. If the agent quit, or never started, there is no status to show. Start it again.

## Check 3: Is Herdr Core up to date?

An old Herdr Core may not know a newer agent.

1. Open **Settings > Machines**.
2. If the machine's row says a newer version is ready, press **Update**.

Your terminals keep running through the update. See [Install or update Herdr Core](/help/install-or-update-herdr-core/).

## Check 4: Is the machine connected?

Status comes over the connection. If the machine says **Reconnecting**, the status you see can be old. See [Cannot connect, or it keeps reconnecting](/help/cannot-connect-or-keeps-reconnecting/).

## The status shows, but no notification comes

That is a different problem. Check these:

- **You are looking at the terminal.** Shellac does not notify you about a terminal that is on screen.
- **The setting is off.** Open **Settings > General > Notifications**, and turn on **When an agent needs you** and **When an agent finishes**.
- **macOS blocks them.** Open **System Settings > Notifications > Shellac** and allow notifications.
- **You are on iPhone or iPad.** The phone does not send alerts. Open the app and press the **Agents** button.

## The status looks wrong

The status is what the agent last reported. If an agent says **Working** but looks stuck, open its terminal and read what is there. On a Mac machine, an agent can wait on a macOS question that shows on that Mac's screen. See [Full Disk Access for Herdr Core](/help/full-disk-access-for-herdr-core/).

## Tell us

If an agent that should report a status does not, tell us which agent, its version, and the Herdr Core version from **Settings > Machines**. [Write to us](/contact/).
