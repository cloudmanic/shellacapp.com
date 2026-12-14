---
# settings-files.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Settings files"
description: "Find where Shellac for Mac keeps its settings as plain files, learn which folders are safe to put in Git, and move your setup to a new Mac."
group: "Privacy and updates"
weight: 40
---

Shellac for Mac keeps its settings as plain files in `~/.shellac/config`. They hold no secrets, so they are safe to keep in Git with your other dotfiles.

## Open the folder

1. Open **Settings** with <kbd>⌘</kbd><kbd>,</kbd>.
2. On the **General** tab, find **Settings folder**.
3. Press **Show in Finder**.

Finder opens the `~/.shellac` folder.

## What is in it

| Path | What it holds | Put it in Git? |
|---|---|---|
| `~/.shellac/config/settings.json` | Your choices: theme, font, text size, scrollback, notifications | Yes |
| `~/.shellac/config/machines.json` | Your machine list: names and addresses | Yes |
| `~/.shellac/themes` | Theme files | Yes |
| `~/.shellac/cache` | Window state for this Mac | No |
| `~/.shellac/logs` | Log files | No |

The files are JSON, written in a steady order, so a change shows as a clean diff.

## What is not in these files

- **No passwords.** Shellac does not save them at all.
- **No SSH key.** The Shellac key is in your iCloud Keychain.
- **No spaces or tabs.** Those are saved in Herdr Core on each machine.

Your machine list does hold the addresses and user names of your machines. That is fine for a private repository. Think first before you put it in a public one.

## The cache folder

`~/.shellac/cache` remembers things about this Mac's window: which space and tab are in front, the order of your projects, what is folded. You can delete it at any time. Shellac starts with a fresh window and nothing else is lost.

## Move to a new Mac

You have two easy ways.

**With iCloud.** Sign in to the same iCloud account on the new Mac, with iCloud Keychain on. Install Shellac. Your machine list and the Shellac key arrive by themselves. Your spaces are on the machines already.

**With the files.** Copy `~/.shellac/config` to the new Mac before you open Shellac. This also brings your theme, font and other choices.

## Edit by hand

You can edit `settings.json` in a text editor. Quit Shellac first, so the app does not write over your change. If a key is missing or one Shellac does not know, Shellac uses its default for that setting.

## Related

- [Privacy](/help/privacy/)
- [Remove Shellac](/help/remove-shellac/)

Still stuck? [Write to us](/contact/).
