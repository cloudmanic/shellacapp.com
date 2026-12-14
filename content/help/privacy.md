---
# privacy.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Privacy"
description: "Read what the Shellac apps keep, where they keep it and what they send. There is no account, no tracking, and your terminals never pass through us."
group: "Privacy and updates"
weight: 10
---

The Shellac apps have no account and no tracking. Your device connects straight to your machines over SSH. Nothing you type and nothing your agents write passes through our servers.

## What the app connects to

- **Your machines.** Over SSH, direct from your device.
- **Your iCloud.** For your machine list and the Shellac key. See below.
- **shellacapp.com.** The Mac app reads a small file there to see if a new version is out. See [Updates](/help/updates/).
- **releases.herdr.dev.** Shellac asks which Herdr Core version is the newest. When Shellac installs Herdr Core on a machine, that machine downloads it from Herdr.

That is the whole list. The app has no analytics and sends no usage data.

## What is kept, and where

| What | Where |
|---|---|
| The Shellac SSH key | Your iCloud Keychain |
| Your machine list | Your iCloud account, and `~/.shellac/config` on the Mac |
| Your settings | `~/.shellac/config` on the Mac |
| Window state | `~/.shellac/cache` on the Mac |
| Spaces, tabs and panes | Herdr Core, on each machine |
| Terminals and their output | The machine they run on |

We cannot see any of these. Your iCloud data is between you and Apple.

## Passwords

When Shellac asks for a machine's password, it uses it for that one sign-in to add its key. It does not save the password, on the device or anywhere else.

## Crash reports

After a crash, the Mac app can offer to send the report that macOS wrote. Nothing is sent by itself.

- **Show Report** lets you read it first.
- **Send Report…** opens a new message in your own mail program with the report attached. You see what is sent, and you press send.
- **Don't Send** drops the offer.

To turn the offer off, go to **Settings > General > Crash Reports**.

## Pictures and files

A picture you paste goes from your device to the machine where the agent runs. It does not go anywhere else.

## Your agents

Shellac shows your agents. It does not run them. What an agent sends to its own company is up to that agent and your settings for it.

## Open source

Shellac is free and open source, so you can read the code and check all of this yourself.

Questions? Write to [help@shellacapp.com](mailto:help@shellacapp.com) or use the [contact page](/contact/).
