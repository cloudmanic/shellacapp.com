---
# machine-needs-a-login.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "A machine needs a login"
description: "Fix a machine that says it needs a login or does not know the Shellac key yet. Most of the time you sign in once and it does not ask again."
group: "Fix a problem"
weight: 10
---

This means SSH reached the machine, but the machine did not let Shellac in. You fix it by signing in one time. Which message you see tells you which fix to use.

## "does not know the Shellac key yet"

The full message is: "Shellac adds its key to the machine one time. Open the setup to finish."

The machine does not have the Shellac key in its `~/.ssh/authorized_keys` file. This is normal for a new machine, and for a machine whose account was set up again.

**On the Mac**

1. Press **Open Setup…** in the banner, or in **Settings > Machines**.
2. Type the password of your account on that machine.
3. Press **Sign In**.

**On iPhone and iPad**

1. Open **Settings**, then the machine.
2. Under **Sign In Once**, type the password.
3. Press **Sign In and Add the Key**.

Shellac uses the password one time to add its key, and does not save it.

## "needs a login"

The full message starts with: "SSH could not log in by itself". It ends with: "Run "ssh HOST" in a terminal once, or add your key to your SSH agent."

You see this for machines that the Mac app reaches with your Mac's own `ssh` program, such as a machine behind a jump host. Shellac never answers SSH questions for you, so anything that makes `ssh` stop and ask will block it.

1. Open a terminal on your Mac.
2. Run `ssh` and the host name from the message.
3. Answer what it asks. That can be a key passphrase, or a question about a new host.
4. If your key has a passphrase, add it to your SSH agent with `ssh-add`.
5. Back in Shellac, press **Try Now**.

When `ssh` signs you in with no question, Shellac can too.

## "did not accept that password"

Check three things:

- The password is for your account on **that machine**, not your Mac or your Apple Account.
- The user name is right. On the phone, check **User** on the machine's page.
- The machine allows password sign-in over SSH. Many servers turn it off.

## If the server does not allow passwords

Add the Shellac key by hand. On iPhone or iPad, open **Settings**, find **Shellac Key** and press **Copy Key**. Then add that line to `~/.ssh/authorized_keys` on the machine. See [SSH keys and the Shellac key](/help/ssh-keys-and-the-shellac-key/).

Still stuck? [Write to us](/contact/).
