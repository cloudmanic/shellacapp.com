---
# files-git.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Files and Git"
seoTitle: "Browse files and Git changes on any machine · Shellac"
description: "See what your agent changed. Shellac shows the files, the diff and the Git history of any machine, on Mac or phone, and lets you commit, push and pull."
short: "Files and Git"
weight: 80
eyebrow: "Files and Git, on any machine"
headline: "See what changed."
lede: "Look through files and Git changes on any machine, even from your phone. Commit and push without leaving the window."
shot: "mac-git-s"
shotAlt: "The Git panel in Shellac, with a list of changed files, a diff and a commit box"
heroShot: "mac-git-s"
points:
  - "The diff, next to the agent that made it."
  - "Commit, push, pull, fetch and rebase."
  - "Find any file with <kbd>⌘</kbd><kbd>P</kbd>."
blocks:
  - icon: "branch"
    title: "Changes"
    text: "<kbd>⇧</kbd><kbd>⌘</kbd><kbd>G</kbd> opens what changed in the space: every file, every line, in color. This is the first thing you want after an agent says *done*."
  - icon: "book"
    title: "History"
    text: "<kbd>⇧</kbd><kbd>⌘</kbd><kbd>Y</kbd> shows the commits on the branch. Pick one to see what it did."
  - icon: "check"
    title: "Commit and push"
    text: "Write a message, commit, push. Pull, fetch and rebase are there too. It all runs as real Git on the machine."
  - icon: "folder"
    title: "Files"
    text: "<kbd>⇧</kbd><kbd>⌘</kbd><kbd>E</kbd> opens the folder as a tree. Click a file to read it, with syntax colors."
  - icon: "search"
    title: "Find a file"
    text: "<kbd>⌘</kbd><kbd>P</kbd>, a few letters of the name, return. The same habit as your editor."
  - icon: "phone"
    title: "On the phone"
    text: "The same files and the same diff, on iPhone and iPad. Review the agent's work before you're back at your desk."
faq:
  - q: "Can I edit files in Shellac?"
    a: "No. The file view is for reading. Shellac isn't an editor, and we plan to keep it that way. Your editor and your agents do the writing."
  - q: "Does it work on a remote server?"
    a: "Yes. The files and the Git commands are on the machine. Shellac reads them over the same SSH connection as your terminals."
  - q: "Is it a full Git client?"
    a: "No. It covers the daily loop: look, commit, push, pull, fetch, rebase. For a hard merge, use the terminal that's one pane away."
---

{{< shot name="mac-files-s" alt="The file panel in Shellac, with a folder tree and a source file shown with syntax colors" caption="Read any file on any machine. Reading only." >}}

## Trust, then look

An agent says it fixed the bug and the tests pass. Maybe. The way you find out is the diff.

In most setups the diff is somewhere else: another app, another window, another machine. So people skip the look, and that's how odd changes get shipped.

Shellac puts the look right next to the agent. Same window, one shortcut. When checking is easy, you check.

## Small on purpose

There are fine Git apps and fine editors. We didn't set out to build another of either. This panel does the six things you do twenty times a day, and then it gets out of the way.

## The fine print

Files are read-only. There's no merge tool, no blame view and no stash manager. If you need those, the terminal is right there, and so is the app you already use.
