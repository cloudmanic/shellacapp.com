---
# worktrees.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Worktrees"
description: "Give each agent its own copy of a repository on its own branch, so two agents never write over each other. Make and remove worktrees from the sidebar."
group: "Projects, tabs and panes"
weight: 30
---

A worktree is a second checkout of the same repository on its own branch. It lets two agents work on the same repository at the same time without touching each other's files. In Shellac, a worktree shows as a space under the space it came from.

## Make a worktree

1. Select a space whose folder is inside a git repository.
2. Choose **File > New Worktree…** or press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>N</kbd>. You can also right-click the space and choose **New Worktree…**.
3. In **Branch**, type a branch name, such as `feature/my-change`.
4. In **Start From**, pick where a new branch starts. Choose **Current commit** or one of your branches.
5. Press **Create**.

If the branch already exists, Shellac says "This branch exists and will be checked out." and uses it as it is.

## Where it goes

Shellac makes the checkout on the machine that owns the repository, in this folder:

```
~/.shellac/worktrees/<repo>/<branch>
```

The new space opens with a terminal in that folder. Start your agent there.

## Remove a worktree

1. Right-click the worktree's space in the sidebar.
2. Choose **Remove Worktree…**.
3. Read the question, then confirm.

What happens:

- The checkout folder is deleted.
- The terminals in it are closed.
- **The branch is kept.** Shellac never deletes a branch.

If the worktree has changes that are not committed, Shellac warns you that they will be lost. The button then says **Remove and Discard Changes**. Commit or push first if you want to keep the work.

## If the sheet says the folder is not in a repository

The sheet says "This space's folder is not inside a git repository." when that is the case. A worktree needs a git repository. Make the space in a repository folder, or run `git init` first.

## A simple way to work

1. Keep one space on your main branch.
2. For each task, make a worktree with its own branch.
3. Start one agent in each.
4. When a task is merged, remove its worktree.

You can commit and push from the [Git panel](/help/files-and-git/) of each worktree.

Still stuck? [Write to us](/contact/).
