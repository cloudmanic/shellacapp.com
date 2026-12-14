---
# projects-panes.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Projects and panes"
seoTitle: "Projects, spaces, tabs and split panes · Shellac"
description: "Group terminals from different machines into projects and spaces. Split tabs into panes, zoom one, drag them around. The layout stays put on every device."
short: "Projects and panes"
weight: 50
eyebrow: "Projects, spaces, tabs and panes"
headline: "Clean joinery."
lede: "Group your work into projects and spaces. Split tabs into panes. Drag things where you want them. It all stays put, on every device."
shot: "mac-light-s"
shotAlt: "Shellac in its light theme, with three panes in one tab: an agent, a shell and a test run"
points:
  - "A project can hold spaces from different machines."
  - "Split, zoom and drag panes. Nothing to memorize."
  - "<kbd>⌘</kbd><kbd>K</kbd> jumps anywhere."
blocks:
  - icon: "folder"
    title: "Projects"
    text: "A project is a product or a client. It can hold spaces from any of your machines, so the API on the server sits next to the app on your laptop."
  - icon: "panes"
    title: "Spaces, tabs, panes"
    text: "A space is one folder on one machine. Inside it are tabs. Inside a tab are panes. Split right with <kbd>⌘</kbd><kbd>D</kbd>, down with <kbd>⇧</kbd><kbd>⌘</kbd><kbd>D</kbd>."
  - icon: "zoom"
    title: "Zoom"
    text: "<kbd>⇧</kbd><kbd>⌘</kbd><kbd>↩</kbd> lets one pane fill the tab. Press it again and the others come back, right where they were."
  - icon: "command"
    title: "The command palette"
    text: "<kbd>⌘</kbd><kbd>K</kbd>, a few letters, return. Jump to any space on any machine, or run any command, without the mouse."
  - icon: "moon"
    title: "Light, dark, or the system's"
    text: "Three choices. Shellac follows your Mac by default."
  - icon: "refresh"
    title: "It remembers"
    text: "The order of your sidebar, the open tabs, the size of each split. You arrange the room once."
faq:
  - q: "Do I have to learn key bindings, like tmux?"
    a: "No. Everything is a menu item, a right-click or a drag. The shortcuts are the normal Mac ones, and they're listed [here](/help/keyboard-shortcuts/)."
  - q: "Is the layout the same on my phone?"
    a: "The same projects, spaces and tabs, yes. A phone shows one pane at a time, because a phone is small."
  - q: "What about terminals I started somewhere else?"
    a: "Terminals made outside Shellac on the same Herdr Core show up under **Not in a space**. Nothing is hidden from you."
---

## A place for everything

Six agents in six windows is a mess. The fix isn't a cleverer window manager. It's knowing where things go.

So Shellac has four words, and each means one thing. A **project** is what you're building. A **space** is a folder on a machine. A **tab** is one job. A **pane** is one terminal. That's the whole model.

{{< shot name="mac-palette-s" alt="The command palette in Shellac, with a search box and a list of spaces and commands" caption="⌘K. Type a few letters. Go." >}}

## Good joints don't show

You notice a drawer that sticks. You don't notice one that slides. Splitting, moving and closing panes in Shellac should feel like the second kind. Text reflows. Focus goes where you expect. The divider is where you left it tomorrow.

## The fine print

Themes are light and dark. There's no theme store and no custom color editor. Your shell prompt, your colors inside the terminal and your fonts in your agents are yours, and Shellac leaves them alone.
