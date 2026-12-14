---
# machines.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Machines"
seoTitle: "Every machine over SSH in one window · Shellac"
description: "Add your Mac, your Linux box and your servers once. Shellac connects over your own SSH and shows every terminal on all of them in one window."
short: "Machines"
weight: 10
eyebrow: "Every machine, over your own SSH"
headline: "Every bench, one workshop."
lede: "Your Mac. The Linux box in the closet. The server across the ocean. Add each machine once, and every terminal on all of them shows up in one window."
shot: "mac-machine-s"
shotAlt: "The sheet Shellac shows after it adds a machine: signed in with SSH, Herdr Core installed, connected"
points:
  - "Uses your own SSH, your keys and your config."
  - "Reconnects by itself when the Wi-Fi blinks."
  - "No Herdr Core on a machine yet? Shellac installs it."
blocks:
  - icon: "key"
    title: "Your SSH, not ours"
    text: "On the Mac, Shellac signs in with the same SSH you use in a terminal. Your keys, your config file and your jump hosts all work the way they already do."
  - icon: "server"
    title: "Core, installed for you"
    text: "Each machine runs [Herdr Core](/herdr-core/), which keeps your terminals alive. If a machine doesn't have it, Shellac puts it there and keeps it up to date."
  - icon: "refresh"
    title: "It comes back by itself"
    text: "Close the lid, change networks, walk into a tunnel. When the connection returns, so does Shellac. You don't press anything."
  - icon: "phone"
    title: "One list, every device"
    text: "Your machine list and Shellac's own SSH key travel through your iCloud. Add a server on the Mac and it's on your iPhone when you pick it up."
  - icon: "mac"
    title: "Your Mac counts too"
    text: "Turn on **Use This Mac from My Other Devices** and the Mac on your desk becomes a machine you can reach from your phone."
  - icon: "link"
    title: "Machines that know each other"
    text: "Shellac can link two machines, so an agent on one can hand work to the other without you in the middle."
faq:
  - q: "Do I need a server to use Shellac?"
    a: "No. Your Mac is a machine. Many people start with only that, and add a server later."
  - q: "Does Shellac store my SSH password?"
    a: "No. If a machine needs a password the first time, Shellac uses it once to add a key and then forgets it."
  - q: "What runs on my server?"
    a: "Herdr Core, a small open source program from the Herdr team. It keeps your terminals running. Nothing of ours runs there, and nothing phones home."
  - q: "Which systems can a machine run?"
    a: "macOS and Linux, the systems Herdr Core runs on. The Shellac app itself runs on Mac, iPhone and iPad."
---

## How a machine gets added

You type a name and an address. That's the form.

Shellac signs in with your SSH. It adds a key of its own, so your phone can get in later too. It looks for Herdr Core. If Core isn't there, Shellac installs it. Then it connects, and your terminals appear. The sheet tells you each step as it happens, in plain words, so you never wonder what it's doing to your server.

## Why SSH

SSH is the door you already trust. It's on every server. Your team already knows how to lock it.

So Shellac walks through that door and no other. There is no relay in the middle and no company server between you and your machine, ours included. If you can `ssh` to it, Shellac can show it.

## The fine print

A machine needs Herdr Core, and Core needs macOS or Linux. Shellac doesn't replace your SSH client for a quick one-off login to a router. It's for the machines where your work lives.
