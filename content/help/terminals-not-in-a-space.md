---
# terminals-not-in-a-space.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Terminals that are not in a space"
description: "Find terminals that were started outside Shellac under Not in a Space in the sidebar, then open them, move them into a space or close them."
group: "Projects, tabs and panes"
weight: 60
---

Herdr Core can run terminals that Shellac did not start. Shellac shows them in the sidebar under **NOT IN A SPACE**. Click one to open it.

## Where they come from

A terminal lands here when it runs in Herdr Core on one of your machines but belongs to no space. For example:

- You, a script or an agent started it with Herdr Core's own command line.
- Another tool that talks to Herdr Core started it.

The sidebar says: "Terminals that were started outside Shellac. Click one to open it."

## What you can do with one

Right-click the terminal:

- **Open** shows it.
- **Open in Current Space** puts it in the space you are in.
- **Open in New Space** makes a space for it.
- **Close Terminal** ends it.

Once a terminal is in a space, it stays there. It shows in that space on your other devices too.

## Status still works

If an agent runs in one of these terminals and reports its status, you see the colored dot beside it. It also shows in the [Agents list](/help/the-agents-list/).

## Should you close them?

Only if you know what they are. **Close Terminal** ends the program that runs inside. If an agent started the terminal for a job, closing it stops that job.

When you are not sure, choose **Open** and look first.

## A terminal you expected is here

This can happen when a terminal was started by hand on the machine, and not from a Shellac pane. Choose **Open in Current Space** to bring it into your space.

## Related

- [Projects and spaces](/help/projects-and-spaces/)
- [Tabs and panes](/help/tabs-and-panes/)
- [What is Herdr Core](/help/what-is-herdr-core/)

To learn how to start terminals with Herdr Core itself, see [herdr.dev/core](https://herdr.dev/core/).

Still stuck? [Write to us](/contact/).
