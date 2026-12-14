---
# full-disk-access-for-herdr-core.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Full Disk Access for Herdr Core on a Mac"
description: "Give Herdr Core Full Disk Access on a Mac one time, so agents can read Desktop, Documents and Downloads and do not wait on a question nobody sees."
group: "Machines and SSH"
weight: 50
---

On a Mac, macOS asks before a program reads your Desktop, Documents or Downloads folder. The question shows on that Mac's own screen, and the agent waits until someone answers. Give Herdr Core Full Disk Access one time and macOS does not ask again.

This is for machines that are Macs. Linux machines do not need it.

## How you know you need it

In **Settings > Machines**, a Mac that needs this shows a note named **Allow this Mac's folders once**. For another Mac, the note names that Mac.

You may also see an agent stop for no clear reason when it works in one of those folders. The question is waiting on the other Mac's screen.

## Give the access

Do these steps on the Mac that runs Herdr Core. The note in Shellac shows the same steps.

1. In the note, press **Open the Setting**. For another Mac, the button names that Mac, and the setting opens on that Mac's screen.
2. In the setting, press **+**.
3. Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>G</kbd>. A box to type a path opens.
4. Go back to the note in Shellac and press **Copy** beside the path.
5. Paste the path in the box, press <kbd>Return</kbd>, then press **Open**.
6. Come back to Shellac. The note goes away by itself in a few seconds.

To find the setting by hand, open System Settings and go to **Privacy & Security > Full Disk Access**.

## If the note stays

Press **Restart Herdr Core** in the note. macOS gives new access only to a program that starts after you gave it. Your terminals keep running through the restart.

## Is this safe?

Full Disk Access lets Herdr Core, and the terminals and agents it starts, read files in your account without a question from macOS. That is the same reach a terminal app has when you give it Full Disk Access. If you do not want that, skip this page. You will then need to answer the macOS question on that Mac's screen when it shows.

Still stuck? [Write to us](/contact/).
