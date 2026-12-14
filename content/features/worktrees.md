---
# worktrees.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Worktrees"
seoTitle: "Git worktrees for coding agents, in one step · Shellac"
description: "Give each agent its own branch in its own folder. Shellac makes the Git worktree on the machine and a space for it in one step, and never deletes your branch."
short: "Worktrees"
weight: 70
eyebrow: "Git worktrees, one step"
headline: "A branch on its own bench."
lede: "Try something risky in its own folder and its own space. One step to make it. One step to clear it away. The branch is never deleted behind your back."
shot: "mac-worktree-s"
shotAlt: "The New Worktree sheet in Shellac, with a branch name and the branch to start from"
points:
  - "One agent per branch. No stepping on each other."
  - "Made on the machine, with its own space."
  - "Remove the folder. Keep the branch."
blocks:
  - icon: "branch"
    title: "One step"
    text: "Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>N</kbd>, name the branch, pick where it starts. Shellac runs the Git commands on the machine and opens a space in the new folder."
  - icon: "folder"
    title: "A tidy place for them"
    text: "Worktrees live in `~/.shellac/worktrees/<repo>/<branch>` on the machine. Out of your repo, easy to find, easy to clean."
  - icon: "panes"
    title: "Shown where they belong"
    text: "A worktree sits under its repo in the sidebar, with its branch name and its own status dot."
faq:
  - q: "What is a Git worktree?"
    a: "A second checkout of the same repo in another folder, on another branch. Two agents can then work at once without touching each other's files. [We wrote a guide](/blog/git-worktrees-for-coding-agents/)."
  - q: "Does removing a worktree delete my branch?"
    a: "No. Shellac removes the folder and the space. The branch and its commits stay in your repo."
  - q: "Does it install dependencies in the new folder?"
    a: "No. A worktree is a fresh checkout, so things like `node_modules` and `.env` files aren't there. Ask the agent to set up, or run your own script."
---

## Why one folder per agent

Put two agents in one folder and they fight. One changes a file the other is reading. One runs the tests while the other is halfway through an edit. You end up as the referee.

Git solved this years ago with worktrees. Each one is its own folder on its own branch, sharing one history. It's the right tool. It's also a handful of commands nobody remembers.

So Shellac does the commands. You say what you want to try. You get a clean bench to try it on.

## When it's done

Merge the branch the way you always do. Then remove the worktree from the sidebar. The folder goes. The branch stays, because deleting someone's work without asking isn't a feature.

## The fine print

Shellac makes the worktree and the space. It doesn't copy secrets, install packages or pick a free port for your dev server. Those depend on your project, and you know your project better than we do.
