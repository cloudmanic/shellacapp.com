---
# privacy.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Private by design"
seoTitle: "No account, no tracking, no servers in the middle · Shellac"
description: "Shellac has no account and no tracking. It talks straight to your machines over SSH. Your code, your terminals and your conversations never touch our servers."
short: "Privacy"
weight: 90
eyebrow: "Private by design"
headline: "Nothing leaves the shop."
lede: "No account. No tracking. No server of ours in the middle. Shellac talks straight to your machines, over your own SSH, and that's the whole path."
shot: "mac-main"
shotAlt: "Shellac on a Mac, connected to three machines"
points:
  - "No sign-up. Open it and go."
  - "Your code never passes through us."
  - "The app doesn't report what you do."
blocks:
  - icon: "lock"
    title: "No account"
    text: "There's nothing to sign up for, so there's nothing about you for us to keep, lose or sell."
  - icon: "key"
    title: "Straight to your machines"
    text: "The app connects to each machine over SSH. There is no relay, no bridge and no Shellac cloud. We couldn't read your terminals if we wanted to."
  - icon: "minus"
    title: "No tracking in the app"
    text: "Shellac doesn't count your clicks or log your commands. We don't know how many people use it, and we've made peace with that."
  - icon: "phone"
    title: "Sync through your iCloud"
    text: "Your machine list and the app's SSH key move between your devices in your own iCloud account. Apple carries them. We don't."
  - icon: "mail"
    title: "Crash reports, if you send them"
    text: "If Shellac crashes, it can prepare a report. It goes out only if you choose to send it, from your own mail."
  - icon: "github"
    title: "Read the code"
    text: "Shellac is open source. You don't have to take our word for any of this."
faq:
  - q: "What does Shellac send to you?"
    a: "Nothing by itself. The Mac app checks this website for a new version. A crash report goes out only if you send it."
  - q: "Where are my settings kept?"
    a: "In plain files in `~/.shellac` on your Mac, in a form that's safe to keep in Git. No secrets are in them."
  - q: "What about the agents I run?"
    a: "They're yours, with their own accounts and their own rules. Claude Code talks to Anthropic, Codex talks to OpenAI, and so on. Shellac adds nothing to that and takes nothing from it."
  - q: "Does this website track me?"
    a: "It sets no cookies and doesn't know who you are. [The privacy page](/privacy/) has the details."
---

## The easy way to keep a secret

The easy way is to never be told it.

Many tools in this space put a service in the middle: a relay so your phone can find your laptop, an account so your settings can sync. Those are real conveniences. They also mean your terminal output, which holds your code, your keys and your customer data, takes a trip through somebody's computers.

We didn't want to be that somebody. So Shellac uses what you already have. SSH to reach a machine. iCloud to move a short list between your own devices. Nothing else.

## What this costs you

A little. With no relay, your phone has to be able to reach your machine. A server on the internet is easy. A Mac at home needs your VPN. We think that's the right trade, and you might not. [Other tools](/compare/) make the other choice, and they're good at it.

## Who's behind it

Shellac is made by Cloudmanic Labs, the people who make {{< harbor "feature-privacy" "Harbor" >}}, a private notes app with optional end-to-end encryption. Keeping out of your business is the family trade.
