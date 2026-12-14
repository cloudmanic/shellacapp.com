---
# what-is-herdr-core.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "What is Herdr Core"
description: "Learn what Herdr Core does, why Shellac needs it on each machine, and how Shellac installs it and keeps it up to date so you do not have to."
group: "Get started"
weight: 50
---

Herdr Core is a small program that runs on each machine and keeps your terminals alive. Shellac is the window you look through. Herdr Core is the part that does the holding.

## Why it matters

A normal terminal app owns its terminals. When the app quits, the terminals end.

With Herdr Core, the terminals belong to the machine. So you can:

- Quit Shellac and your agents keep working.
- Close your laptop and open the same terminals on your iPhone.
- Lose your connection and pick up where you were when it comes back.

Herdr Core also tells Shellac what each agent is doing, for agents that report it. That is where the status marks in the sidebar and the **Agents** list come from.

## Shellac looks after it

You do not have to install Herdr Core by hand.

- When you add a machine that has no Herdr Core, Shellac installs it there.
- When a newer version is out, Shellac shows **Herdr Core update ready** at the bottom of the sidebar. You update with one button.
- Installing and updating keep your running terminals.

See [Install or update Herdr Core](/help/install-or-update-herdr-core/) for the steps.

## Who makes it

Herdr Core is made by Herdr, not by us. Shellac is a client for it. That means your terminals are not locked to Shellac. Other tools that speak to Herdr Core can see the same terminals.

To learn how Herdr Core itself works, read [herdr.dev/core](https://herdr.dev/core/). We also wrote a short page on [how Shellac and Herdr Core fit together](/herdr-core/).

## Good to know

- Your spaces, tabs and panes are saved in Herdr Core on the machine. That is why they look the same on every device.
- On a Mac, Herdr Core needs Full Disk Access one time, so agents can read your Desktop, Documents and Downloads without waiting. See [Full Disk Access for Herdr Core](/help/full-disk-access-for-herdr-core/).
