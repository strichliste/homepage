---
title: "strichliste 3.2.0: scan drinks with your phone"
date: 2026-12-23T11:30:00+01:00
description: "strichliste 3.2.0 turns your phone into a barcode scanner. Scan a bottle to buy it, no app needed. Also new: French and Spanish."
---

Grab a bottle, scan it, done. strichliste now reads barcodes with the camera of
your phone, right in the browser.

<!--more-->

![Three steps on a phone: the barcode icon next to Done, the camera pointed at a bottle, and the receipt for a Club-Mate](../../assets/screenshots/scan-buy.png)

## Buy with a scan

1. Tap your name.
2. Tap the barcode icon next to **Done**.
3. Point the camera at the bottle.

The drink is booked right away. Scanned the wrong one? Tap **Undo**.

## Add barcodes with a scan

No more typing 13 digits. Open an article, tap the icon next to **New barcode** and
scan. That's a quick way to fill your article list while you stock the fridge.

![The barcode icon next to the New barcode field, and the saved barcode after the scan](../../assets/screenshots/scan-article.png)

## What you need

* A phone. The icon doesn't show up on tablets and computers.
* [HTTPS](/install/#https), because browsers block the camera without it.

[Scan with your phone](/docs/barcode-scanner/#scan-with-your-phone) has the details, with help for
Android. USB and Bluetooth barcode scanners keep working as before.

## Also new

* **French and Spanish:** set `STRICHLISTE_I18N_LANGUAGE` to `fr` or `es`. Found a
  text that sounds odd? [Tell us](https://github.com/strichliste/strichliste-backend/issues).
* **Every setting at a glance:** `example.env` now lists all variables with their
  defaults.

## Small update since then

* **3.2.1:** tap the star below your name, and strichliste
  [opens your page first](/docs/getting-started/#6-make-it-yours-on-your-phone) on
  your phone.

## How to update

[Make a backup](/install/#backup), then run
`docker compose pull && docker compose up -d`. All details are in the
[changelog](https://github.com/strichliste/strichliste-backend/blob/master/CHANGELOG.md).
