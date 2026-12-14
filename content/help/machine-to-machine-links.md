---
# machine-to-machine-links.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Machine to machine links"
description: "Let an agent on one machine send work to a terminal on another. See how Shellac tests the links between your machines and how to fix a broken one."
group: "Machines and SSH"
weight: 40
---

When you have more than one machine, agents can send work to a terminal on another machine. For that, the machines must be able to reach each other with SSH. Shellac tests each link and tells you which ones work.

## What Shellac does

- It tests `ssh` between every pair of your machines.
- When one machine can reach another, Shellac adds that machine to the first one's Herdr Core list.
- It keeps those lists up to date as you add, rename and remove machines.

## What Shellac does not do

Shellac does not set up SSH keys between your machines. That part is yours. Each machine needs a key that the others accept.

## See the links

1. Open **Settings** with <kbd>⌘</kbd><kbd>,</kbd>.
2. Choose **Machines**.
3. Look at **Machine to Machine**. This section shows when you have two or more machines.

You see one of these:

- **Every machine can reach every other machine.** Nothing to do.
- A count, such as **4 of 6 links work.** Under it, Shellac lists each broken link, such as "Studio cannot reach Server", with the reason and what to do.

Press **Check Again** after you fix something.

## Fix a broken link

**The machine is not connected.** Shellac could not ask it. Connect it first.

**SSH fails between the two.** Sign in to the first machine and run `ssh` to the second one by hand. Fix what it complains about. Most often, the first machine's key is not in the second machine's `~/.ssh/authorized_keys` file.

**The address leads to another computer.** A name that works on your Mac can mean nothing, or something else, on a server. Give the machine an address that works from the others:

1. In **Settings > Machines**, press the round **…** button in the machine's row.
2. Choose **Address for Other Machines…**.
3. Type what the other machines give `ssh` to reach it. Use a name, or `user@host`.

A Tailscale name is a good choice. It is the same from every machine.

## Good to know

Shellac only removes entries that it added. If you add a machine to a Herdr Core list by hand, Shellac leaves it alone.

For how agents use these links, see [herdr.dev/core](https://herdr.dev/core/).

Still stuck? [Write to us](/contact/).
