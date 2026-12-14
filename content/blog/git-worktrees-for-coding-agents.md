---
# git-worktrees-for-coding-agents.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Git worktrees for coding agents: one branch, one bench"
seoTitle: "Git worktrees for Claude Code and other coding agents"
description: "How to use git worktrees with Claude Code and other coding agents: worktree vs branch, the three commands you need, and the traps nobody warns you about."
date: 2026-11-03
lastmod: 2026-12-13
cover: "shavings"
coverAlt: "A vintage hand plane on a maple workbench, surrounded by curls of pale wood shavings"
faq:
  - q: "What is the difference between a git worktree and a branch?"
    a: "A branch is a line of commits. A worktree is a folder where one branch is checked out. One repository can have many worktrees, each on its own branch, so you can have several branches open on disk at once."
  - q: "Why use git worktrees with Claude Code?"
    a: "Two agents in one folder write over each other's files. A worktree gives each agent its own folder and its own branch, while all of them share one repository and one history."
  - q: "Does removing a worktree delete the branch?"
    a: "No. `git worktree remove` deletes the folder. The branch and its commits stay in the repository until you delete the branch yourself."
  - q: "Can two worktrees use the same branch?"
    a: "No. Git lets a branch be checked out in only one worktree at a time. That rule is what keeps two agents from committing over each other."
---

Run two coding agents in the same folder and you will see the problem within the hour.

One edits a file. The other reads the half-finished edit and builds on it. Both run the tests. Both are confused. So are you.

The fix is old and it is already in Git. It is called a worktree.

## What a git worktree is

A worktree is a second folder for the same repository, checked out on a different branch.

It is not a clone. A clone is a whole new copy with its own history. A worktree shares everything with the repository it came from: the commits, the branches, the remotes. Only the files on disk are separate.

So one repository can be open in three folders at once, on three branches. A commit made in one shows up in the others right away, because it is all one repository.

## Git worktree vs branch

People ask this as if they had to pick. They don't. The two do different jobs.

| | Branch | Worktree |
|---|---|---|
| What it is | A line of commits | A folder with one branch checked out |
| Where it lives | Inside the repository | On disk, beside it |
| How many at once | As many as you like | As many as you like, one branch each |
| To switch | `git switch`, and your files change under you | `cd` to another folder |

With branches alone, you have one folder. To look at another branch you switch, and every file on disk changes. That is fine for one person doing one thing.

It falls apart with agents. An agent in the middle of a task cannot have the files change under it.

A worktree gives each branch its own folder. Nothing switches. Nothing changes under anyone.

## The three commands you need

**Make one.** This creates a new folder beside your repository, on a new branch:

```sh
git worktree add ../app-fix -b fix/thing
```

To check out a branch that already exists, leave off the `-b`:

```sh
git worktree add ../app-review feature/share-links
```

**See them all:**

```sh
git worktree list
```

**Remove one when the work is merged:**

```sh
git worktree remove ../app-fix
```

That deletes the folder. It does not delete the branch. Your commits are safe in the repository until you remove the branch yourself.

If you deleted a worktree folder by hand, tell Git to forget it:

```sh
git worktree prune
```

That is the whole feature. Everything else is habit.

## How to run one agent per worktree

The pattern is simple.

1. Make a worktree for the task, on its own branch.
2. Open a terminal in that folder.
3. Start the agent there.
4. When it is done, look at the branch, merge it, remove the worktree.

```sh
git worktree add ../harbor-share -b feature/share-links
cd ../harbor-share
claude
```

Do it again in another terminal for the next task. Now two agents work on the same project and never touch the same file on disk.

Claude Code has its own worktree support as well. Anthropic's docs cover it, and it is worth a read if Claude Code is the only agent you use. The plain Git commands above work with every agent.

Name branches the way you would for a person: `feature/share-links`, `fix/search-rank`. When you have five going, the name is the only thing that tells you what each one is for.

## The traps nobody warns you about

Worktrees share the repository. They do not share anything Git ignores. That is where the trouble is.

**Dependencies.** `node_modules`, a Python virtual environment, a `vendor` folder: none of it comes along. A fresh worktree needs its own install. Do that before the agent starts, or tell the agent to do it first. Otherwise its first ten minutes go to a confusing error.

**Env files.** `.env` is ignored by Git, so it is not in the new folder. Copy it over. This one catches everybody once.

**Ports.** Two dev servers both want port 3000. Give each worktree its own, in its env file or on the command line. The same goes for anything else the checkouts would share: a local database, a cache folder, a lock file.

**Build output.** Big build folders are made again in every worktree. On a large project, five worktrees can fill a disk faster than you expect.

**The same branch twice.** Git will not let two worktrees check out one branch. That is a feature. If you get that error, you already have the branch open somewhere. `git worktree list` tells you where.

**Cleaning up.** Old worktrees pile up. Make removing one part of merging. A worktree with changes you have not committed will refuse to be removed, which is Git looking out for you. Read the message before you reach for `--force`.

**Too many at once.** Worktrees make it easy to start eight agents. They do not make it easy to review eight branches. Start with two or three.

## Where the worktrees should live

Beside the repository works, as in the examples above: `../app-fix`. It gets messy when you have several repositories.

A tidier habit is one folder for all of them, sorted by repository and branch:

```
~/worktrees/harbor/feature-share-links
~/worktrees/harbor/fix-search-rank
```

Pick one place and stick to it. You will want to find them later.

## How Shellac does it

We run agents this way all day, so we put the steps in [Shellac](/features/worktrees/). It is one option. Everything above works without it.

In Shellac, a space is a piece of work: a folder on a machine, with its tabs and terminals. Choose New Worktree on a space, type a branch name, and Shellac does three things:

- It uses the branch if it exists. If not, it makes it from the current commit or a branch you pick.
- It makes the checkout in `~/.shellac/worktrees/<repo>/<branch>` on the machine that has the repository. That works the same on a remote machine as on your Mac.
- It gives the worktree its own space, shown under the space it came from, with its own tabs and terminals.

Start an agent in it and you have one branch on its own bench. The sidebar shows each worktree's branch and how far it is ahead or behind.

Removing a worktree runs `git worktree remove`. It never deletes the branch, and it stops to ask if there are changes you have not committed.

Shellac does not install your dependencies or copy your `.env`. Those traps are still yours.

Shellac is free and open source. It is a Mac app, with an iPhone and iPad app in App Store review, and it needs [Herdr Core](/herdr-core/) on each machine, which it installs for you. [Download it here](/download/) if you want to try it.

## The short version

One agent, one folder, one branch. Git has done this for years. The command is `git worktree add`.

Mind the env file.
