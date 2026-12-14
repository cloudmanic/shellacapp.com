---
# cannot-connect-or-keeps-reconnecting.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Cannot connect, or it keeps reconnecting"
description: "Work through a short list when Shellac cannot reach a machine or says Reconnecting again and again. Your terminals keep running while you fix it."
group: "Fix a problem"
weight: 30
---

When Shellac says **Reconnecting to** a machine, your device cannot reach it right now. Your terminals and agents are fine. They run on the machine, and they wait for you.

## Try the quick things first

1. Press **Try Now** in the banner. On iPhone and iPad, tap the card at the top, or press **Try Again** on the machine's page.
2. On the Mac, press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>R</kbd> to **Reconnect All Machines**.
3. Check that your own device is online.

Shellac tries again by itself every few seconds. It also reconnects when your Mac wakes up and when your network changes.

## Read the message

The line under the title tells you what went wrong.

**"This device cannot reach" and an address.** The message goes on: "Check the address, and that both are on the same network or VPN."

- Is the machine on and awake? A Mac that sleeps drops off the network.
- Are you on the same network? At a cafe, your home machine is out of reach unless you use a VPN such as Tailscale.
- Is your VPN connected on this device?
- Is the address right? Check it in **Settings > Machines**.
- On a Mac machine, is **Remote Login** still on in System Settings > General > Sharing?

**"The SSH server … is of a kind Shellac cannot talk to. It can be too old."** Update the SSH server on that machine.

**"needs a login"** or **"does not know the Shellac key yet."** See [A machine needs a login](/help/machine-needs-a-login/).

**"shows a different identity."** See [A machine shows a different identity](/help/machine-shows-a-different-identity/).

**"Herdr Core is not installed."** See [Install or update Herdr Core](/help/install-or-update-herdr-core/).

## Test it outside Shellac

Open a terminal on your Mac and run `ssh` with the same address. If plain `ssh` cannot get there, the problem is the network or the machine, not Shellac. Fix that first.

## On iPhone and iPad

**"No internet connection."** The phone is offline. Shellac reconnects when it is back.

**"The connection dropped. Nothing can be sent until it is back."** Wait a moment, or tap the card to try now. This is common when you move between Wi-Fi and mobile data.

## It drops again and again

- A weak Wi-Fi signal is the most common cause.
- A machine that goes to sleep is the second. Set it to stay awake.
- If only one machine drops, look at that machine's network.

## Still nothing

In **Settings > Machines**, press the round **…** button in the machine's row and choose **Reconnect**. If that fails, remove the machine and [add it again](/help/add-a-machine/). Removing a machine does not stop its terminals.

Still stuck? [Write to us](/contact/).
