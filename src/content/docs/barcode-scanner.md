---
title: Barcode scanner
description: Buy drinks by scanning them, with a USB or Bluetooth handheld scanner or the camera of your phone. With help for Android.
order: 6
---

Scan a bottle instead of looking for it in the list. There are two ways:

* **[Handheld scanner](#handheld-scanner)**, USB or Bluetooth: best for the
  shared screen by the fridge.
* **[Your phone](#scan-with-your-phone)** <span class="since">since 3.2.0</span>:
  uses the camera, no app needed. Requires [HTTPS](/install/#https).

## Add barcodes to your articles

strichliste has to know which barcode belongs to which article. You do this once
per article:

1. Open **Article List** and tap the article.
2. **Handheld scanner:** click into the **New barcode** field and scan.
   **Phone:** tap the barcode icon next to the field and scan.

The barcode is saved right away. An article can have more than one.

![The barcode icon next to the New barcode field, and the saved barcode after the scan](../../assets/screenshots/scan-article.png)

## Handheld scanner

Any **USB or Bluetooth** scanner that works like a keyboard is supported, and most
do. You need no driver and no settings in strichliste.

1. Plug in the scanner, or pair it over Bluetooth.
2. Tap your name.
3. Scan the bottle. It is booked right away, and you can scan several in a row.

**Nothing happens?**

* Tap an empty spot on the page. Scans are ignored while a text field or button
  is selected.
* The scanner must send **Enter** after each barcode. Its manual shows how to turn
  that on.
* Scanners in serial mode (RS-232 or USB-COM) don't work. Switch the scanner to
  keyboard mode, often called "HID" or "keyboard wedge", or connect it with a small
  script and the [API](/docs/api/).
* Very slow Bluetooth scanners don't work either: there must be less than 0.2
  seconds between two characters.

An unknown barcode shows a message and changes nothing.

## Scan with your phone

![Three steps on a phone: the barcode icon next to Done, the camera pointed at a bottle, and the receipt for a Club-Mate](../../assets/screenshots/scan-buy.png)

1. Open strichliste on your phone and tap your name.
2. Tap the barcode icon next to **Done**. The first time, allow the camera.
3. Point the camera at the barcode. The article is booked right away. Wrong one?
   Tap **Undo**.

It reads the barcodes on bottles, cans and snacks (EAN and UPC), and Code 128 if
you print your own.

### You don't see the icon?

* The address must start with `https://`. Browsers block the camera on plain
  `http://` addresses. [Set up HTTPS](/install/#https).
* The footer must show `v3.2.0` or newer. If not, [update](/install/#update).
* Turn off **Desktop site** in the browser menu.
* Tablets and computers don't show the icon.
* A browser inside another app, such as a chat app, sometimes can't use the
  camera. Open strichliste in Firefox or Chrome instead.

### Android: "The camera can't be used"

The camera is blocked in one of these places. Menu names differ a little between
phones.

1. **In Android:** open **Settings → Apps**, tap your browser, then
   **Permissions → Camera** and choose **Allow only while using the app**.
2. **In the browser:** tap **⋮ → Settings → Site settings → Camera**. In Firefox
   and Chrome, the camera must not be blocked there. In Chrome, also check that
   strichliste isn't in the list of blocked sites.
3. Reload strichliste, tap the barcode icon and allow the camera.
