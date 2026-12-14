---
# paste-a-picture.md
# shellacapp.com
#
# Created on 2026-12-13.
# Copyright © 2026 Cloudmanic Labs, LLC. All rights reserved.
title: "Paste a picture for your agent"
description: "Give your agent a screenshot or a photo, even when the agent runs on another machine. Paste it in the chat or the terminal and Shellac moves the file."
group: "Agents and chat"
weight: 40
---

You can paste a picture into the chat box or straight into a terminal. Shellac copies the picture to the agent's machine and gives the agent the path to it. This works when the agent is on a server far away, too.

## In the chat view

Do one of these:

- Copy a picture, click the chat box, and press <kbd>⌘</kbd><kbd>V</kbd>.
- Drag a picture file onto the chat.
- Press **Add a Picture**, the **+** button beside the box.

The picture shows as a small preview above the box. Click it to see it larger. Press **Remove Picture** to take it out. Type your message and press <kbd>↩</kbd> to send both.

## In a terminal

Click the terminal and press <kbd>⌘</kbd><kbd>V</kbd> with a picture or a file on your clipboard.

A picture cannot be typed into a terminal. So Shellac puts the file on that terminal's machine and types its path for you. An agent takes the path as the picture. A shell can use the path in a command.

For a terminal on this Mac, pasted files keep their own paths. Nothing is copied.

## On iPhone and iPad

It works the same way. Copy a picture, for example from Photos, and paste it into the chat box or the terminal. In the chat you can also press **Add a Picture**.

## Why this is useful

Without this, you would save the screenshot, copy it to the server with `scp`, find the path, and type it. Here it is one paste.

## If a picture does not go through

- **The picture is too large.** Shellac tells you when a picture is larger than what Herdr Core takes in one file. Make it smaller, or crop it, and try again.
- **The machine is not connected.** Shellac cannot copy the file until the connection is back. See [Cannot connect, or it keeps reconnecting](/help/cannot-connect-or-keeps-reconnecting/).
- **The agent says it cannot see a picture.** Check that your agent can read image files at all. Shellac only delivers the file and the path.

## Related

- [The chat view](/help/chat-view/)
- [Terminal keys on iPhone and iPad](/help/phone-terminal-keys/)

Still stuck? [Write to us](/contact/).
