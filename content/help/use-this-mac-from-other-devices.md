---
# use-this-mac-from-other-devices.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Use this Mac from your other devices"
description: "Let Shellac on your iPhone, iPad and other Macs connect to this Mac. Turn on Remote Login, press one button, and the Mac shows on every device."
group: "Machines and SSH"
weight: 20
---

Your Mac can be a machine for your other devices. Turn on Remote Login, then press **Use This Mac from My Other Devices** in Shellac. Your iPhone, iPad and other Macs can then open the terminals that run on this Mac.

## Step 1: Turn on Remote Login

Remote Login is the Mac's name for SSH.

1. Open **System Settings**.
2. Go to **General > Sharing**.
3. Turn on **Remote Login**.

## Step 2: Share the Mac in Shellac

1. In Shellac, open **Settings** with <kbd>⌘</kbd><kbd>,</kbd>.
2. Choose the **Machines** tab.
3. Find **This Mac** in the list.
4. Press **Use This Mac from My Other Devices**.

This does two things. It adds the Shellac key to this Mac's `~/.ssh/authorized_keys` file. And it puts this Mac in the machine list of your other devices, through iCloud.

When it works, the row says "Your other devices connect to this Mac at" and then an address.

## Step 3: Open Shellac on the other device

The Mac shows in the machine list by itself. Your other device must be able to reach the Mac. That means the same Wi-Fi, or a VPN such as Tailscale.

## If you see a warning

**"Remote Login is off on this Mac, so other devices cannot connect."** Do step 1 again.

**"This Mac does not have the Shellac key yet, so your other devices must sign in with your password."** Press **Add the Key to This Mac**.

**"Shellac could not read its key from your iCloud Keychain."** Turn on iCloud Keychain for this Mac. See [SSH keys and the Shellac key](/help/ssh-keys-and-the-shellac-key/).

## Away from home

The address your devices use must work from where they are. If your phone leaves your home Wi-Fi, it cannot reach a Mac that is only on that Wi-Fi. A VPN such as Tailscale gives the Mac one name that works from anywhere.

## Stop sharing

In **Settings > Machines**, press **Stop** in the **This Mac** row. The Mac leaves the machine list of your other devices. The key stays in this Mac's account, where it does nothing when no device connects. Turn off Remote Login too if you no longer need it.

Still stuck? [Write to us](/contact/).
