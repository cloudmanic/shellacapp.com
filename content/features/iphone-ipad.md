---
# iphone-ipad.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "iPhone and iPad"
seoTitle: "Claude Code and your terminals on iPhone and iPad · Shellac"
description: "Shellac for iPhone and iPad is a real native app. See which agent needs you, read it as a chat, answer it, and use a real terminal over your own SSH."
short: "iPhone and iPad"
weight: 60
eyebrow: "Shellac for iPhone and iPad"
headline: "Dovetailed."
lede: "A real native app, not a web page in a costume. Same machines, same projects, same layout. Start on the Mac. Answer from the couch. Then put the phone down."
shot: "iphone-ask"
shotAlt: "Shellac on iPhone: an agent asks to run a command, with an Answer button"
phone:
  - shot: "iphone-spaces"
    alt: "Shellac on iPhone: the list of spaces on every machine, grouped by project"
  - shot: "iphone-chat"
    alt: "Shellac on iPhone: a Claude Code session shown as a chat"
  - shot: "iphone-terminal"
    alt: "Shellac on iPhone: a real terminal with a row of extra keys above the keyboard"
points:
  - "Your machines arrive through your own iCloud."
  - "See who needs you. Answer in a few taps."
  - "A real terminal, with the keys a phone forgets."
blocks:
  - icon: "refresh"
    title: "Nothing to set up twice"
    text: "The machines you added on the Mac are already on the phone. They come through your own iCloud, along with the key that opens them."
  - icon: "bell"
    title: "Who needs you"
    text: "The tray button at the top shows how many agents are waiting. Tap it for the list, with the waiting ones first."
  - icon: "chat"
    title: "Chat, where it counts"
    text: "The [chat view](/features/chat-view/) makes a long Claude Code answer easy to read on a small screen. One tap flips to the terminal."
  - icon: "terminal"
    title: "The missing keys"
    text: "A bar above the keyboard has esc, tab, ctrl and the arrows. Pinch to change the text size. Hide the keyboard when you only want to read."
  - icon: "image"
    title: "Pictures from your phone"
    text: "Take a screenshot of the bug, paste it into the message, send. The agent gets the picture."
  - icon: "folder"
    title: "Files and Git, too"
    text: "Look through a repo and its changes on any machine from the phone. Reading a diff on the train is oddly pleasant."
faq:
  - q: "Where do I get the iPhone app?"
    a: "It is on the [App Store](https://apps.apple.com/app/id6846345030), and it is free."
  - q: "Do I need the Mac app to use the iPhone app?"
    a: "No. You can add a machine on the phone with its address, your user name and, once, a password. Using both is nicer, because the list syncs."
  - q: "Does the phone get push alerts when an agent needs me?"
    a: "Not yet. Open the app and the Agents list shows who's waiting. Alerts are on the Mac for now."
  - q: "Does it go through a relay or a cloud service?"
    a: "No. The phone talks to your machines over SSH, the same as the Mac. If the machine is at home, you need a way to reach home, such as a VPN you already use."
  - q: "Does it work on iPad?"
    a: "Yes, with a sidebar and room for the layout. It also fits both screens of an iPhone Duo."
---

{{< shot name="ipad-space" alt="Shellac on iPad, with the sidebar of projects and a Claude Code chat beside it" caption="On iPad there's room for the sidebar." >}}

## What a phone is for

Nobody should write a feature on a phone. That's not the point.

The point is the small moments. An agent asks if it may run the migration. You say yes from the kitchen. A deploy finishes while you're in line for coffee, and you see that it's green. Two minutes, then the phone goes back in your pocket.

That's how you get the evening back.

## Native, because it shows

Shellac for iPhone is written in Swift, like the Mac app. Scrolling is the system's scrolling. Text selection is the system's selection. It opens fast, because there's no browser hiding inside.

It's a dovetail joint: two pieces cut to fit each other, not glued together afterwards.

## The fine print

No push alerts yet. The phone must be able to reach your machine over the network, so a server on the internet works anywhere, and a Mac at home needs you to be home or on your VPN. And typing long commands on glass is still typing on glass.
