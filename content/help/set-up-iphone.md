---
# set-up-iphone.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Set up your iPhone or iPad"
description: "Get Shellac on your iPhone or iPad and connect it to your machines. If you use the Mac app with the same iCloud account, your machines are already there."
group: "iPhone and iPad"
weight: 10
---

Shellac for iPhone and iPad is in App Store review now. It will be out shortly. When it is, you install it from the App Store and your machines show up through iCloud.

## What you need

- iOS 17 or iPadOS 17, or later.
- A machine to connect to. The phone does not run agents itself.
- A way to reach that machine: the same Wi-Fi, or a VPN such as Tailscale.

## If you already use the Mac app

Sign in to the same iCloud account on the phone, with iCloud Keychain on. Then:

- Your machine list arrives by itself.
- The phone uses the same Shellac key as your Mac. Machines that already have the key let the phone in with no password.

One thing to do on the Mac: your Mac itself is not shared until you say so. See [Use this Mac from your other devices](/help/use-this-mac-from-other-devices/).

## Add a machine on the phone

1. On the welcome screen, press **Add a Machine**. Later, you find the same button in **Settings > Machines**.
2. Fill in:
   - **Name**: any name you like, such as "Studio Mac".
   - **Address**: the machine's name or IP address, such as `studio.local`.
   - **User**: your account on that machine.
   - **Port**: change it only if the machine does not use port 22.
3. Press **Add**.

Leave **Core Session** under **Advanced** empty, unless the machine runs more than one Herdr Core.

## Sign in once

If the machine does not know the Shellac key yet, the machine's page shows **Sign In Once**.

1. Type the password of your account on that machine.
2. Press **Sign In and Add the Key**.

Shellac uses the password one time to add its key, and does not save it. If the machine has no Herdr Core, Shellac installs it.

## Use it

The **Spaces** screen lists your spaces. Press one to open its terminals. Press **+** to make a new space. The tray button shows your agents, with a count when some need you.

The phone does not send alerts when an agent needs you. Open the app to check. See [Agent status and notifications](/help/agent-status-and-notifications/).

## If it does not connect

Press **Try Again** on the machine's page. Then see [Cannot connect, or it keeps reconnecting](/help/cannot-connect-or-keeps-reconnecting/).

Still stuck? [Write to us](/contact/).
