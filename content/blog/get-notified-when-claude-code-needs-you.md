---
# get-notified-when-claude-code-needs-you.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Get notified when Claude Code finishes or needs you"
seoTitle: "Claude Code notifications: know when it finishes or needs you"
description: "Three ways to get Claude Code notifications when an agent finishes or waits for a yes: hooks, Remote Control's push alerts, and tools with an agent view."
date: 2026-10-20
lastmod: 2026-12-13
cover: "cure"
coverAlt: "A quiet woodshop at dusk, with a freshly finished maple tabletop under a single warm lamp"
faq:
  - q: "Can Claude Code send a notification when it needs my input?"
    a: "Yes. Claude Code supports hooks, which run a command of yours at certain moments, such as when it needs your attention. That command can show a Mac notification or play a sound. Anthropic's docs have the current setup."
  - q: "How do I get Claude Code notifications on my phone?"
    a: "Anthropic's Remote Control supports push notifications in the Claude app, with a paid Claude plan. Other phone apps for agents show who needs you when the app is open."
  - q: "What is an agent view?"
    a: "One list of every agent you have running, with what each is doing: working, waiting on you, or done. It saves you from clicking through every terminal to find the one that stopped."
  - q: "Does Shellac send notifications to my iPhone?"
    a: "Not yet. Shellac sends Mac notifications when an agent needs you or finishes. On iPhone and iPad it shows who needs you inside the app."
---

The slowest part of working with a coding agent is not the agent. It is the twenty minutes it sat there, waiting for you to type "yes."

You went to get coffee. It asked if it could run a command. It is still asking.

This is a small problem with a real cost, and there are three good ways to fix it.

## Why it happens

An agent's terminal looks the same whether it is working hard or stuck.

With one agent, you notice. With four, in four tabs, on two machines, you don't. You check each one, by hand, all day. That checking is the babysitting everyone complains about.

What you want is simple: tell me when one needs me, and tell me when one is done. Leave me alone the rest of the time.

## Way 1: Claude Code hooks and the terminal bell

Claude Code supports hooks. A hook is a command of yours that Claude Code runs at a certain moment, such as when it needs your attention or when it finishes a turn.

That command can be anything. On a Mac, this shows a notification:

```sh
osascript -e 'display notification "Claude Code needs you" with title "Claude Code"'
```

This plays a sound:

```sh
afplay /System/Library/Sounds/Glass.aiff
```

And this rings the terminal bell, which many terminals can turn into a badge or a bounce in the Dock:

```sh
printf '\a'
```

I won't paste a config file here, because the settings have changed over time and a stale example is worse than none. Anthropic's docs on hooks have the current event names and where the file goes. It takes about ten minutes.

**What is good:** it is free, it is built in, and it works in any terminal.

**What to know:** the notification fires on the machine where Claude Code runs. If that is a server in a closet, the server gets the alert and you don't. People work around this by having the hook call a push service. It works. It is one more thing to keep running.

And a hook tells you something happened. It does not show you the rest: which of your six agents, in which project, on which machine.

## Way 2: Remote Control's push notifications

Anthropic's Remote Control connects a Claude Code session on your computer to the Claude app on your phone. It supports push notifications, so your phone can tell you when the agent wants you.

Start it with:

```sh
claude remote-control
```

Or type `/remote-control` in a running session.

**What is good:** real push alerts on your phone, with almost no setup.

**What to know:** it needs a paid Claude plan, not an API key. Your computer has to stay on. It goes through Anthropic's servers, and it is for Claude Code only. If you also run Codex or another agent, those are not covered. More in [Remote Control vs SSH](/blog/claude-code-remote-control-vs-ssh/).

If you use only Claude Code and you want alerts on your phone today, this is the one.

## Way 3: A tool with an agent view

The third way is to stop wiring up alerts for each agent, and use a tool that already knows what every agent is doing.

An agent view is one list of every agent you have running, with its state: working, waiting on you, or done. A handful of tools have one now.

- **Herdr** shows agents as working, done or needs you. Agents report their state through an open protocol, and an agent that does not speak it runs with no status. Its phone apps have an inbox sorted the same way.
- **Rex** shows working, waiting or done on each tab, with an activity view.
- **Zellij** has an inbox of which agents and commands are working, done, failed or waiting, and it sends desktop notifications.
- **cmux** shows notification rings and a Dock badge.
- **Shellac** is ours. More on it below.

**What is good:** nothing to set up for each agent, and it covers more than Claude Code. You also get the list, which a single alert can't give you.

**What to know:** you are picking a tool to work in, not adding a small setting. That is a bigger choice.

## Which should you use?

| You have | Use |
|---|---|
| One Claude Code, on the Mac in front of you | A hook that shows a notification |
| One or two Claude Codes, and you want your phone to buzz | Remote Control |
| Several agents, or more than one kind | A tool with an agent view |
| Agents on machines other than the one you sit at | A tool with an agent view, or a hook that calls a push service |

You can stack them. A hook and Remote Control get along fine.

## How Shellac does it

Shellac is a native Mac and iPhone app for every terminal and agent on every machine. Knowing who needs you is most of why we made it. Here is what it does, and what it doesn't.

**A dot on every agent.** Each terminal with an agent shows its state: working, needs you, done. The dot also shows on the tab, the space and the project, so you can see from the sidebar that something in "Harbor" is waiting without opening it.

**One list.** The Agents list holds every agent on every machine. The ones that need you are at the top, under "Needs You." Click one and you are in that terminal.

**A tap on the shoulder.** Your Mac shows a notification when an agent needs you, and when one finishes. Click it and Shellac takes you to that terminal. It stays quiet about a terminal you are already looking at. You can turn either kind off, and the sound too.

It works across machines because the state comes from [Herdr Core](/herdr-core/) on each one. An agent on a server in another country taps you on the shoulder the same as one on your laptop. No hook to write, no push service to run.

The limits:

- Status shows for agents that report it to Herdr Core, such as Claude Code and Codex. An agent that reports nothing runs fine and shows no dot.
- Notifications are on the Mac only. The iPhone and iPad app, which is in App Store review, shows who needs you when you open it. It does not send push alerts yet. If a buzz in your pocket is the thing you need most, Remote Control does that today.
- Shellac needs Herdr Core on each machine. It installs it for you.

There is more on the [agent status page](/features/agent-status/). Shellac is free and open source, and [the Mac app is here](/download/).

## The point of all this

A good notification is one you trust enough to stop checking.

That is the test. Whichever way you pick, set it up, then go get the coffee. If you still open every tab when you come back, it is not working yet.
