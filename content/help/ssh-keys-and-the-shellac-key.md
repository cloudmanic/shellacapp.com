---
# ssh-keys-and-the-shellac-key.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "SSH keys and the Shellac key"
description: "Understand how Shellac signs in to your machines: one SSH key of its own, kept in your iCloud Keychain, and a password it uses once and never saves."
group: "Machines and SSH"
weight: 10
---

Shellac has its own SSH key. The key is kept in your iCloud Keychain, so your Mac, iPhone and iPad all use the same one. A machine lets Shellac in when that key is in its `~/.ssh/authorized_keys` file.

## How the key gets onto a machine

Shellac adds its key to a machine one time. After that, every one of your devices connects to that machine with it.

**On the Mac**, Shellac first signs in with your Mac's own `ssh` program. That means your SSH config file, your key files and your SSH agent all work as they do in a terminal. Once it is in, Shellac adds the Shellac key.

**On iPhone and iPad**, and on the Mac when the step above does not work, Shellac asks for the password of your account on the machine. It uses the password for that one sign-in to add its key. It does not save the password.

## Machines behind another machine

Some machines can only be reached through another one, often named a jump host. Your Mac's SSH config knows the way. For these machines, the Mac app keeps using your Mac's own `ssh` program for every connection, so the route keeps working.

## See or copy the key

On iPhone and iPad, go to **Settings** and find **Shellac Key**. You can press **Copy Key** or **Share Key**. The key is made when you set up your first machine.

You can add this line to a machine's `~/.ssh/authorized_keys` file by hand. Then Shellac gets in with no password step. This is the public part of the key. It is safe to put on your machines.

## If Shellac cannot read its key

You may see this message: "Shellac could not read its key from your iCloud Keychain. Check that iCloud Keychain is on for this Mac."

Open System Settings, choose your name, then **iCloud**, and turn on iCloud Keychain. Then try again.

## Stop Shellac from getting in

Remove the Shellac key line from the machine's `~/.ssh/authorized_keys` file. Shellac on all your devices can no longer sign in to that machine with the key.

## Related

- [Add a machine](/help/add-a-machine/)
- [A machine needs a login](/help/machine-needs-a-login/)
- [Privacy](/help/privacy/)

Still stuck? [Write to us](/contact/).
