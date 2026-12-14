---
# add-a-machine.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Add a machine"
description: "Connect Shellac to a server or another computer over SSH. Type the address, press Add, and Shellac sets up its key and Herdr Core for you."
group: "Get started"
weight: 30
---

A machine is a computer that runs your terminals and agents. To add one, choose **Add Machine…**, type its SSH address and press **Add**. Shellac does the rest.

## Before you start

The machine must have SSH turned on, and your Mac must be able to reach it. If `ssh you@the-machine` works in a terminal, you are ready.

## Add it on the Mac

1. Choose **File > Add Machine…**. You can also press the **Machines** button at the bottom of the sidebar and choose **Add Machine…**.
2. In **SSH Host**, type the address. Use `user@host`, or an alias from your SSH config file.
3. In **Name**, type a name if you want one. If you leave it empty, Shellac uses the address.
4. Press **Add**.

## What Shellac does next

A sheet named **Setting Up** and the name of your machine shows each step as it happens.

1. Shellac signs in to the machine with your Mac's own SSH key.
2. It adds the Shellac key to the machine. After that, all your devices connect with that key.
3. If the machine has no Herdr Core, Shellac installs it there.

When the sheet says your machine **Is Ready**, you are done.

## If it asks for a password

Sometimes your Mac's own SSH key does not get in. Then Shellac asks for the password of your account on that machine. Type it and press **Sign In**. Shellac uses the password one time to add its key, and does not save it.

## After you add it

- Make a space on it. See [Your first space](/help/your-first-space/).
- The machine shows on your iPhone, iPad and other Macs too, if they use the same iCloud account.
- To rename, reconnect or remove a machine, go to **Settings > Machines**.

To add a machine from an iPhone or iPad, see [Set up your iPhone or iPad](/help/set-up-iphone/).

## If something goes wrong

- [A machine needs a login](/help/machine-needs-a-login/)
- [A machine shows a different identity](/help/machine-shows-a-different-identity/)
- [Cannot connect, or it keeps reconnecting](/help/cannot-connect-or-keeps-reconnecting/)

Still stuck? [Write to us](/contact/).
