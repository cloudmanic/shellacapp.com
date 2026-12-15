---
# what-you-need.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "What you need to use Shellac"
description: "Check the short list of things Shellac needs before you start: the right macOS or iOS version, a machine with SSH, Herdr Core and your own agent."
group: "Get started"
weight: 20
---

You need a Mac with macOS 14 or later. Everything else on this list depends on how you want to work.

## For the Mac app

- **macOS 14 or later.**
- Nothing else, if you only work on this Mac. Shellac installs Herdr Core for you.

## For the iPhone and iPad app

- **iOS 17 or iPadOS 17, or later.**
- Get it free on the [App Store](https://apps.apple.com/app/id6846345030). See [Set up your iPhone or iPad](/help/set-up-iphone/).
- A machine for the app to connect to. An iPhone cannot run agents itself. It connects to your Mac or to another machine.

## For a machine you connect to

A machine is any computer that runs your terminals and agents. It can be your Mac, another Mac, or a server.

- **SSH must be on.** On a Mac this setting is named **Remote Login**. You find it in System Settings > General > Sharing.
- **Your device must be able to reach it.** That means the same network, or a VPN such as Tailscale.
- **Herdr Core.** If the machine does not have it, Shellac installs it there. To see which systems Herdr Core runs on, go to [herdr.dev/core](https://herdr.dev/core/).

## For agents

Shellac does not come with an agent. Install your agent on the machine where it will run, the same way you do today. Shellac shows the status of agents that report it to Herdr Core, such as Claude Code and Codex. The [chat view](/help/chat-view/) works with Claude Code only for now.

## For more than one device

To use the same machines on your Mac, iPhone and iPad, sign in to the same iCloud account on each one and turn on iCloud Keychain. Shellac keeps its SSH key there, and shares your machine list through iCloud. See [SSH keys and the Shellac key](/help/ssh-keys-and-the-shellac-key/).

## What you do not need

- An account with us.
- A license key or a payment. Shellac is free and open source.

Ready? [Install Shellac](/help/install-shellac/).
