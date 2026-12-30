---
subbar:
  name: "subBar: AI Limits in Your Menu Bar"
  short-title: subBar
  caseStudyId: subbar
  repo: https://github.com/aliAljaffer/subBar
  url: ""
  description: A macOS menu bar and Linux tray app that puts your subscriptions on a calendar and shows what is left of your AI plans.
  images:
    - caption: Drag a charge to move its billing date
      alt-text: A charge dragged from one day to another, and the confirmation
      url: https://assets.alialjaffer.com/images/subbar/feature-move.webp
    - caption: Point at a theme to try it before you pick it
      alt-text: The list of themes beside the calendar
      url: https://assets.alialjaffer.com/images/subbar/feature-themes.webp
    - caption: The compact calendar shows only the days with charges
      alt-text: The compact calendar above the AI limits
      url: https://assets.alialjaffer.com/images/subbar/feature-minimal.webp
    - caption: Prices in five currencies, with one total in yours
      alt-text: Charges in dollars, pounds, francs and yen, converted to euros
      url: https://assets.alialjaffer.com/images/subbar/feature-currencies.webp
    - caption: What the next 12 months will cost
      alt-text: A bar chart of the next 12 months above a list of plans
      url: https://assets.alialjaffer.com/images/subbar/feature-year-ahead.webp
    - caption: Import your subscriptions from a CSV file
      alt-text: A spreadsheet next to the calendar made from it
      url: https://assets.alialjaffer.com/images/subbar/feature-spreadsheet.webp
    - caption: It finds the AI tools you're signed in to, including second accounts
      alt-text: A list of detected AI accounts with a button to add them
      url: https://assets.alialjaffer.com/images/subbar/feature-detect.webp
    - caption: Icons can follow the colors of your theme
      alt-text: The calendar in the Nord theme with tinted icons
      url: https://assets.alialjaffer.com/images/subbar/feature-themed-icons.webp
    - caption: The Linux version on Fedora, with its icon in the GNOME top bar
      alt-text: subBar on a GNOME desktop with its tray menu open
      url: https://assets.alialjaffer.com/images/subbar/feature-linux-tray.webp
  show: true
  date: "2026-12-25"
  type: "project"
  tags: ["macOS", "Linux", "Productivity", "Finance"]
---

## Overview

**subBar** is a macOS menu bar app (with a Linux tray version too) that puts your subscriptions on a calendar and shows what's left of your AI plans. The name is short for subscriptions in the menu bar, and it's also why the icon is a periscope :)

![The calendar and how it works (made-up data)](https://assets.alialjaffer.com/images/subbar/feature-overview.webp)

## Get It

It's free and open source @ [github.com/aliAljaffer/subBar](https://github.com/aliAljaffer/subBar). You need macOS 14 or later, or Linux with GTK 4.14 or later:

```sh
curl -fsSL https://raw.githubusercontent.com/alialjaffer/subBar/main/install.sh | bash
```

I don't have a paid Apple Developer account, so there's no signed Mac app to download. On both macOS and Linux, the script builds it from source on your machine instead. It's short, so give it a read before you run it.

## The Problem

It started with a short video of a subscriptions calendar by [@marten_maxxx](https://x.com/marten_maxxx). I really liked the design, and I wanted it in my menu bar.

Then came the AI limits. I use Claude Code, Gemini, and OpenCode Go, and checking what I had left meant bouncing between separate sites and CLIs that all reset on different schedules. I just wanted to see all of them with one click.

## The Calendar

Every subscription sits on the day it charges you, and the total on top counts down what's left to pay this month.

- Click an icon to mark it as paid, or drag it to move the billing date.
- Add prices in any currency. It converts the totals to yours.
- Import a CSV file. There's also a skill that lets your coding agent build that file from your email.

If a few charges land on the same day, click it to see each one:

![A day with three charges](https://assets.alialjaffer.com/images/subbar/feature-day-card.webp)

## The AI Limits

![The AI limits sit under the calendar](https://assets.alialjaffer.com/images/subbar/feature-ai-limits.webp)

Why the ring around each icon? Seeing 9% left doesn't help much unless you know when it resets. Ten minutes from now is fine, but Thursday is a rough wait.

So the ring works like a clock. It empties until the next reset, and the tallest notch marks where you are now. If a plan runs out completely, the icon shows how long you have to wait. Point at a plan to see all of its limits:

![Three plans, each with all of its limits and reset times](https://assets.alialjaffer.com/images/subbar/feature-limit-details.webp)

It supports nine services. I tested Claude, Gemini, and OpenCode Go with my own accounts. The other six follow the documented formats, so please [open an issue](https://github.com/aliAljaffer/subBar/issues) if a number looks wrong.

## The Icon

The first logo was a pink submarine. I liked it, but the details got lost at menu bar size, so I tried a few simpler ones:

![I went with number 2. Number 3 looks like a bomb.](https://assets.alialjaffer.com/images/subbar/menu-bar-icons.webp)

The app icon took longer. I couldn't decide on the colors, so I put 625 combinations on a grid with letters and numbers and picked from there.

![24C and 24D won: one for light mode, one for dark mode](https://assets.alialjaffer.com/images/subbar/periscope-grid.webp)

And here's the final logo:

![The subBar logo in light and dark](https://assets.alialjaffer.com/images/subbar/logo.svg)

I liked it enough to put the same face in the menu bar, so number 2 ended up with a smile.

## Challenges

Porting to GTK 4 on Linux meant redrawing every screen even though the logic is shared. Weird things broke along the way (hovering over a day zoomed the whole window instead of one icon!).

A couple of smaller UI bugs bit me too:

- Pointing at a theme previews it live, so compact themes shrank the window right out from under the mouse. That cancelled the preview and snapped the window back to full height in a loop, until I stopped it from shrinking while the theme list is open.
- With two accounts on one service, the short label (like `WRK`) sat in the top-right corner right over the part of the ring that empties first. Moved it to the bottom of the icon and made the current notch taller.

## Conclusion

The whole thing took two days. Coding agents wrote most of the code, while I picked the features and kept poking at the UI until it stopped bugging me.

Honestly, I'm super happy with how this turned out. It is not my first thing that lives in a bar, there is also [AirPods battery status for GNOME](/case-study/airpods-status/). I just keep it running and click it when I want to check a charge or see how much usage I have left.

The license is `MIT No Attribution`, so do whatever you want with it. There are more pictures in the [README](https://github.com/aliAljaffer/subBar). And if you run Ubuntu or KDE, the Linux build could still use some real-world testing - there are [open issues](https://github.com/aliAljaffer/subBar/issues) for that if you feel like helping out.
