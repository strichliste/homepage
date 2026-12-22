---
title: "strichliste 3.0.4: your favorite drinks, one tap away"
date: 2026-12-22T14:00:00+01:00
description: "strichliste 3.0.4 shows your three most bought articles as buttons on your user page. Installing with Docker is now much easier, too."
---

Tap your name, tap your drink, done. strichliste now shows your three most bought
articles right on your page.

<!--more-->

![A user page in strichliste 3.0.4: Coffee, Water and Chocolate Bar as buttons next to the tabs](../../assets/screenshots/user-favorites.png)

## What's new since 3.0.0

* **Your favorites as buttons.** Want more, fewer or none? Set
  [`article.favorites`](/docs/configuration/#article).
* **Shorter article list:** the Buy tab starts with the 20 most bought articles.
  Tap **Show more** or search for the rest. Change the number with
  [`article.perPage`](/docs/configuration/#article).
* **More room on large screens.**
* **Better on phones:** the message with the Undo button is now at the bottom of
  the screen, so the buttons no longer move.
* **Much easier to install:** [download one file and start it](/install/). It also
  runs on a Raspberry Pi.
* **The footer shows your version.**

## Before you update

`app:user:status <user> true` now **activates** a user. Before 3.0.1 it did the
opposite. Check your scripts if you use it.

## How to update

See [Update](/install/#update). All details are in the
[changelog](https://github.com/strichliste/strichliste-backend/blob/master/CHANGELOG.md).
