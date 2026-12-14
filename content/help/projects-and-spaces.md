---
# projects-and-spaces.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Projects and spaces"
description: "Organize your work in the sidebar. A space holds the terminals for one piece of work, and a project groups the spaces that belong together."
group: "Projects, tabs and panes"
weight: 10
---

A space holds the tabs and terminals for one piece of work, usually one repository. A project is a named group of spaces. You see both in the sidebar.

## How the pieces fit

- A **project** holds spaces.
- A **space** holds tabs. It belongs to one machine and one folder.
- A **tab** holds one or more panes.
- A **pane** holds one terminal.

A project can hold spaces from different machines. For example, a project named "Shop" can hold the app on your Mac and the API on a server.

## Make a project

Choose **File > New Project…**, type a name and press **Create**.

You can also type a new project name in the **Project** box when you make a space.

## Make a space

Choose **File > New Space…** or press <kbd>⌘</kbd><kbd>N</kbd>. See [Your first space](/help/your-first-space/).

To make a space inside a project, right-click the project and choose **New Space…**.

## Change things

Right-click a space:

- **New Worktree…** makes a second checkout on its own branch. See [Worktrees](/help/worktrees/).
- **Rename…**
- **Move to Project** moves it to another project, or to a new one with **New Project…**.
- **Remove Space…** closes its terminals and removes the space. Files on the machine are not changed.

Right-click a project:

- **New Space…**
- **Rename Project…**
- **Remove Project**

## Put them in order

Drag a project or a space up or down in the sidebar. You can also drag a space into another project.

## Git in the sidebar

When a space's folder is a git checkout, the sidebar shows its branch under the space name. A `↓` with a number means the server has commits you do not have. A `↑` with a number means you have commits the server does not have. See [Files and Git](/help/files-and-git/).

## The same on every device

Your projects and spaces are saved on the machine, in Herdr Core. So they look the same on your Mac, iPhone and iPad. Which space is in front, and which groups are folded, is kept on each device by itself.

## Jump to a space

Press <kbd>⌘</kbd><kbd>K</kbd> and type part of its name. See [The command palette](/help/command-palette/).
