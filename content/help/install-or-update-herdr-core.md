---
# install-or-update-herdr-core.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Install or update Herdr Core"
description: "Install Herdr Core on a machine or move it to the newest version from inside Shellac. One button does it, and your terminals keep running."
group: "Machines and SSH"
weight: 30
---

Shellac installs Herdr Core for you, and updates it when you press **Update**. Your running terminals keep running through both.

## Install

Most of the time you do nothing. When you add a machine that has no Herdr Core, Shellac installs it there by itself.

If that did not work, you see **Herdr Core is not installed** with the machine's name. Then:

1. Open **Settings** with <kbd>⌘</kbd><kbd>,</kbd> and choose **Machines**.
2. Find the machine.
3. Press **Install Herdr Core**.

You can also press the **Machines** button at the bottom of the sidebar, choose the machine, and choose **Install Herdr Core**.

On this Mac, the welcome screen has the same **Install Herdr Core** button.

## Update

Shellac asks Herdr which version is the newest. When a machine runs an older one, you see **Herdr Core update ready** at the bottom of the sidebar.

1. Open **Settings > Machines**.
2. The machine's row shows its version and says that a newer version is ready.
3. Press **Update**.

The row says **Updating Herdr Core…** while it works. Then Shellac connects again. When all is well, the row says the version is up to date.

The bottom of the **Machines** tab also tells you which Herdr Core version is the newest.

## Install it again

If Herdr Core on a machine acts strangely, you can put it on again. In **Settings > Machines**, press the round **…** button in the machine's row and choose **Install Herdr Core Again**.

## Do it by hand

Shellac runs Herdr's own installer on the machine. If Shellac cannot do it, you can run the same line on the machine yourself:

```sh
curl -fsSL https://releases.herdr.dev/core/install.sh | sh
```

Then, in Shellac, press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>R</kbd> to reconnect.

## If the install fails

Shellac shows the installer's own last message in red in the machine's row. It often names the cause, such as no internet on the machine. Fix that, then press the button again.

For questions about Herdr Core itself, see [herdr.dev/core](https://herdr.dev/core/).

Still stuck? [Write to us](/contact/).
