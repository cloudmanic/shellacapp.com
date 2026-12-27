---
# remove-shellac.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Remove Shellac"
description: "Take Shellac off your Mac, see what it leaves behind on your Mac and on your machines, and clean those up too if you want a full removal."
group: "Privacy and updates"
weight: 30
---

To remove the app, quit Shellac and drag it from Applications to the Trash. Your terminals keep running, because they belong to Herdr Core on each machine. The rest of this page is for a full cleanup.

## Remove a machine, not the whole app

If you only want Shellac to forget one machine:

1. Open **Settings > Machines**.
2. Press the round **…** button in the machine's row.
3. Choose **Remove**.

This forgets the machine on all your devices. Nothing changes on the machine. Its terminals and agents keep running.

## Remove the Mac app

1. Quit Shellac.
2. Drag **Shellac** from **Applications** to the Trash.

## What is left on your Mac

Shellac keeps its files in one folder in your home folder: `~/.shellac`.

| Folder | What is in it |
|---|---|
| `~/.shellac/config` | Your settings and machine list |
| `~/.shellac/cache` | Window state. Safe to delete at any time. |
| `~/.shellac/logs` | Log files |
| `~/.shellac/themes` | Theme files |

Delete the `~/.shellac` folder to remove them all. If this Mac is also one of your machines, look in `~/.shellac/worktrees` first. See below.

## What is left on each machine

- **Herdr Core**, with your terminals still running in it. To remove Herdr Core, follow [herdr.dev/core](https://herdr.dev/core/).
- **The Shellac key**, as one line in `~/.ssh/authorized_keys`. Delete that line to shut the door.
- **`~/.shellac/worktrees`**, the checkouts of any [worktrees](/help/worktrees/) you made. These can hold work that is not committed. Check them before you delete them.
- **`~/.shellac/links`**, a small list of the machine names Shellac added for [machine to machine links](/help/machine-to-machine-links/).
- **The Shellac skill**, if you installed it: the folder `~/.claude/skills/shellac` and the file `~/.claude/rules/shellac.md`. See [how to remove it](/help/answer-buttons/#remove-it).

## What is left in iCloud

- Your machine list. Remove each machine in **Settings > Machines** before you delete the app, and the list is empty.
- The Shellac key, in your iCloud Keychain.

## Remove the iPhone or iPad app

Delete it as you delete any app. Nothing changes on your machines.

## Before you go

If something did not work for you, we would like to know. [Write to us](/contact/). It helps us make Shellac better.
