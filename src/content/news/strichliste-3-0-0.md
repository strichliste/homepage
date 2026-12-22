---
title: "strichliste 3.0.0: a cleaner UI and one-tap undo"
date: 2026-12-22T12:00:00+01:00
description: "strichliste 3.0.0 is out: a cleaner interface, receipts with an Undo button, faster user search and exact shares when you split an invoice."
---

strichliste 3.0.0 is out. Booking a drink is now faster, and fixing a wrong tap
is easier.

<!--more-->

![Buying a drink in strichliste 3.0.0, with a receipt and Undo button at the top](../../assets/screenshots/user-buy.png)

## What's new

* **Cleaner look** on desktop and phone. The most bought articles come first.
* **Receipt with Undo** after every booking. You can buy several things in a
  row without leaving the page.
* **Find people faster**: type part of a name, even for inactive users.
* **Split invoice shows exact shares** before you submit.
* **Your own timezone**: set [`i18n.timezone`](/docs/configuration/#i18n) and
  times are right, also in Docker.

![Splitting a pizza bill between three people, with each share shown](../../assets/screenshots/split-invoice.png)

## Before you update

* The import commands for **strichliste 1 and LDAP are gone**. Coming from
  strichliste 1? [Here is how](/docs/migrate-from-strichliste2/#coming-from-strichliste-1).
* **Enter no longer books** a custom amount. Tap **+** or **−** instead.
* **API:** changing an article's price keeps its ID. Only renaming a bought
  article creates a new one.

## How to update

[Back up](/install/#before-you-rely-on-it-for-real-money) first, then follow
[Update](/install/#update). Running from a git checkout?
[See your options](/install/#keeping-your-existing-data).

New here? Start with [Getting started](/docs/getting-started/). All details are
in the [changelog](https://github.com/strichliste/strichliste-backend/blob/master/CHANGELOG.md).
