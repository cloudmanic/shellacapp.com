---
# tabs-and-panes.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Tabs and panes"
description: "Open tabs, split a tab into side by side terminals, zoom one pane to fill the window, and use the right-click menu inside a terminal."
group: "Projects, tabs and panes"
weight: 20
---

A space has tabs. Each tab has one or more panes, and each pane is one terminal. Press <kbd>⌘</kbd><kbd>T</kbd> for a new tab and <kbd>⌘</kbd><kbd>D</kbd> to split.

## Tabs

- **New tab:** <kbd>⌘</kbd><kbd>T</kbd>, or the **+** button in the tab bar.
- **Go to a tab:** <kbd>⌘</kbd><kbd>1</kbd> to <kbd>⌘</kbd><kbd>9</kbd>.
- **Next and previous tab:** <kbd>⇧</kbd><kbd>⌘</kbd><kbd>]</kbd> and <kbd>⇧</kbd><kbd>⌘</kbd><kbd>[</kbd>.
- **Reorder:** drag a tab in the tab bar.
- **Rename or close:** right-click the tab and choose **Rename Tab…** or **Close Tab**.
- **Close the tab:** <kbd>⇧</kbd><kbd>⌘</kbd><kbd>W</kbd>. Shellac asks first, because this closes the terminals in the tab.

## Split into panes

| Action | Keys |
|---|---|
| Split Right | <kbd>⌘</kbd><kbd>D</kbd> |
| Split Down | <kbd>⇧</kbd><kbd>⌘</kbd><kbd>D</kbd> |
| Split Left | **Terminal** menu |
| Split Up | **Terminal** menu |

Move between panes with <kbd>⌘</kbd><kbd>]</kbd> and <kbd>⌘</kbd><kbd>[</kbd>, or click one.

## Zoom

Press <kbd>⇧</kbd><kbd>⌘</kbd><kbd>↩</kbd> to let the focused pane fill the tab. The other panes keep running behind it. Press the same keys, or choose **Show All Panes**, to bring them back.

A zoom is a passing view. It is not saved, and your other devices do not see it.

## Close a pane

Press <kbd>⌘</kbd><kbd>W</kbd>. This ends the terminal in that pane.

If an agent is still running there, Shellac asks first: "An agent is still running in it. Closing the terminal stops the agent." You can turn this question off in **Settings > General > Terminals**.

## The right-click menu

Right-click inside a terminal to get:

- **Copy** and **Paste**
- **Split Right**, **Split Left**, **Split Down**, **Split Up**
- **Show Chat** or **Show Terminal**, when Claude Code runs in the pane
- **Zoom** or **Show All Panes**
- **Close Pane**
- **Send Right-Clicks to the Program**

The last one is for programs that have their own right-click menu, such as Lazygit. When it is on, right-clicks go to the program. Hold <kbd>⌃</kbd> and right-click to get the Shellac menu back.

## Text size and font

Press <kbd>⌘</kbd><kbd>+</kbd> and <kbd>⌘</kbd><kbd>-</kbd> to change the text size. To pick a font, or to set how many lines of scrollback a terminal keeps, go to **Settings > Terminal**. A new scrollback number applies to terminals you open from then on.

## An empty pane

If a pane says "No terminal here", press **Start Terminal**.

On iPhone and iPad, the same actions are in the **Tab Actions** menu of the space screen.
