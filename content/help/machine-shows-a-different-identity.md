---
# machine-shows-a-different-identity.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "A machine shows a different identity"
description: "Understand why Shellac says a machine shows a different identity than last time, and when it is right to press Trust the New Identity."
group: "Fix a problem"
weight: 20
---

Every machine has an identity that SSH checks each time you connect. Shellac remembers it from the first time. This message means the identity is not the one Shellac remembers. If you set the machine up again, that is expected, and you can trust the new one.

## Why it happens

The usual reasons are plain:

- You installed the machine's system again.
- You replaced the server with a new one at the same address.
- The address now points to another machine. This happens with IP addresses that your router or host gives out again.

Shellac says it this way: "A machine shows a new identity after its system was set up again."

## What to do

First, ask yourself one question: **did this machine change?**

**Yes, I set it up again or replaced it.**

On the Mac:

1. Press **Open Setup…** in the banner, or in **Settings > Machines**.
2. Press **Trust the New Identity**.

On iPhone and iPad:

1. Open **Settings**, then the machine.
2. Press **Trust the New Identity**.

Shellac connects again. A machine that was set up again has most likely lost the Shellac key too. If Shellac then asks for your password, see [A machine needs a login](/help/machine-needs-a-login/).

**No, nothing changed. Or I do not know.**

Do not press the button yet. Check the address first:

- Is the address still the right machine? Look at the machine's row in **Settings > Machines**.
- If you use an IP address, did it change? A name, such as a Tailscale name, is steadier than a number.
- Ask the person who runs the server if they changed it.

When you know why the identity is new, come back and trust it.

## Why Shellac asks

The check is there so you always know which computer you are talking to. Shellac will not pick for you. It is one button when you know the answer.

## Related

- [Cannot connect, or it keeps reconnecting](/help/cannot-connect-or-keeps-reconnecting/)
- [SSH keys and the Shellac key](/help/ssh-keys-and-the-shellac-key/)

Still stuck? [Write to us](/contact/).
