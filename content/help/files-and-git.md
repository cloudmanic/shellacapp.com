---
# files-and-git.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Files and Git"
description: "Browse the files on the machine, read what your agent changed, and commit, push and pull from the panel on the right side of the window."
group: "Projects, tabs and panes"
weight: 40
---

The panel on the right shows three things about the space you are in: its files, its changes and its history. Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>E</kbd> to show or hide it.

The switch at the top has **Files**, **Changes** and **History**. Changes and History show when the folder is a git checkout.

## Files

- The tree follows the folder of the terminal you are in. When you `cd`, the tree follows.
- Click a folder to open it. Click a file to read it.
- Files open read-only, with line numbers and syntax colors. You can select and copy text.
- Press <kbd>⌘</kbd><kbd>P</kbd> to find a file by name. Use <kbd>↑</kbd> <kbd>↓</kbd> to move and <kbd>↩</kbd> to open.
- Right-click a file for **Copy Path** or **Copy Path from This Folder**.
- Press <kbd>esc</kbd> to go back to the tree.

Shellac is not an editor. To change a file, use your agent or an editor in the terminal.

## Changes

Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>G</kbd>. You see each file that differs from the last commit, with the lines added and removed.

- Click a file to read its diff.
- Use the mark beside each file to keep it in the next commit or leave it out.
- Type a message and press <kbd>⌘</kbd><kbd>↩</kbd> to commit.
- The menu beside the commit button has **Commit and Push**.

## History

Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>Y</kbd>. You see the commits of the branch, newest first. A commit that is not on the server yet has a mark. Click a commit to see its full message and its files. Right-click for **Copy Commit ID** or **Copy Message**.

## Pull and push

The line at the top of the Git views shows the branch and how far it is from the server, with buttons to pull and push.

- <kbd>⇧</kbd><kbd>⌘</kbd><kbd>S</kbd> runs **Pull, Rebase and Push** in one step.
- **More Git Actions** has **Fetch**, **Pull with Rebase**, a rebase onto another branch, and **Copy Branch Name**.

If a rebase stops on a conflict, Shellac shows **Continue** and **Abort**. Fix the conflict in the terminal, then press **Continue**. **Abort** puts the branch back as it was.

## Good to know

- Shellac runs your own `git` on the machine. Your git setup there is what counts.
- The counts in the sidebar come from your last fetch. Shellac does not fetch by itself.
- On iPhone and iPad, the space screen has a files button and a **Changes and History** button.

Still stuck? [Write to us](/contact/).
