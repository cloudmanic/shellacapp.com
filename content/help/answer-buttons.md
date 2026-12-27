---
# answer-buttons.md
# shellacapp.com
#
# Created on 2026-12-27.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Answer buttons and the Shellac skill"
description: "Answer Claude Code with one press. See what the Shellac skill does, which files it adds, and how to install, update or remove it, also by hand."
group: "Agents and chat"
weight: 50
---

Claude Code can show you buttons, such as **Merge**, or **Yes** and **No**. Press one, and its text goes to the agent as your next message. Claude Code learns how to do this from the Shellac skill, a small set of text files on the machine where it runs.

Answer buttons work with Claude Code only for now, and in Shellac for Mac 1.0.15 or later. The iPhone and iPad apps do not show them yet.

## Use the buttons

The buttons show under the terminal, and above the message box in the [chat view](/help/chat-view/). Claude Code puts the answer it recommends first.

- There are four buttons at most.
- Often there are none. Claude Code shows them only when it can guess a short answer.
- You can always type your own answer. The buttons then go away.
- When Claude Code asks for permission or shows its own list of choices, answer in the terminal as before.

## Install the skill

When you connect to a machine that has Claude Code but not the skill, Shellac asks if it may install it. Press **Install**. Then start a new Claude Code session. A session that is already running does not know about the skill.

If you pressed **Not Now**, you can install it later:

1. Open **Settings > Machines**.
2. Find the machine. It must be connected.
3. Press **Install** next to "The Shellac skill is not installed."

When a new version of the skill comes with an app update, Shellac asks again before it changes anything.

## What it adds to the machine

| Path | What it is |
|---|---|
| `~/.claude/skills/shellac/` | The skill: its instructions and a short script that shows the buttons |
| `~/.claude/rules/shellac.md` | A short text that Claude Code reads in every session, so that it remembers the buttons |

Shellac does not change your `CLAUDE.md`. In a terminal that is not in Shellac, the skill does nothing.

You can [read the files on GitHub](https://github.com/cloudmanic/shellac-swift/tree/main/skills/shellac) before you install them.

## Install it by hand

Run this on the machine where Claude Code runs:

```sh
from=https://raw.githubusercontent.com/cloudmanic/shellac-swift/main/skills/shellac
mkdir -p ~/.claude/skills/shellac ~/.claude/rules
curl -fsSL $from/buttons.sh -o ~/.claude/skills/shellac/buttons.sh
curl -fsSL $from/rule.md -o ~/.claude/rules/shellac.md
curl -fsSL $from/SKILL.md -o ~/.claude/skills/shellac/SKILL.md
```

Run the same lines again to update it.

## Remove it

Run this on the machine:

```sh
rm -r ~/.claude/skills/shellac ~/.claude/rules/shellac.md
```

Shellac asks again the next time it connects. Press **Not Now**, and it stays quiet about that version.

## If no buttons show

- Start a new Claude Code session after you install the skill.
- Look in **Settings > Machines**. The machine's row must say that the skill is up to date.
- Ask for them: "Use the shellac skill to show me Yes and No buttons."

Still stuck? [Write to us](/contact/).
