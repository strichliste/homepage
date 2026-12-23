---
title: The screen by the fridge
description: Hardware, fullscreen browser and barcode scanners for the screen at your kiosk, and how to scan with your phone.
order: 5
---

The server is half the job; the screen by the fridge is the other half.
strichliste's part is ready: big touch buttons, works without JavaScript on
weak hardware, a dark theme that follows the device, and a return to the user
list when idle. Setting up the device is up to you.

## Hardware

A Raspberry Pi 4/5 with a 64-bit OS runs server *and* fullscreen browser at
once (4 GB RAM comfortably; 2 GB if the server runs elsewhere). On older
32-bit Pis, run the server elsewhere and use the Pi only as a browser
terminal. Any old tablet pointed at the server works too — the UI needs no
JavaScript, so even ancient browsers hold up.

## Fullscreen browser

The usual recipe is Chromium in "kiosk mode" — the browser's name for
fullscreen without any controls:

```bash
chromium --kiosk --noerrdialogs --disable-pinch \
  --autoplay-policy=no-user-gesture-required \
  https://your-server/user/active
```

Add `unclutter` to hide the cursor, and disable screen blanking. Ready-made
kiosk systems (FullPageOS, Porteus Kiosk, a Wayland `cage` session) work too —
strichliste is just a web page. `--autoplay-policy` enables the booking sound;
`--force-dark-mode` forces the dark theme on a screen that runs at night.

strichliste has no lockdown — stopping people from browsing elsewhere is the
browser's job. It also ships no on-screen keyboard; for adding users on a pure
touchscreen, enable the OS keyboard (`squeekboard`, `onboard`, or the tablet's
native one).

## Barcode scanner

Any scanner that presents as a **USB/Bluetooth HID keyboard** works. Scans are
recognized by their fast keystroke burst (keys < 200 ms apart, ending with
Enter, ≥ 3 characters), so no driver or configuration is needed:

* Scanning works **on a user's detail page only** — the flow at the fridge is:
  tap your name, scan the bottle. It works from any tab, and you can scan
  several items in a row.
* Scans are ignored while a text field or button is selected. Tap an empty spot
  on the page to continue.
* An unknown barcode shows an "unknown barcode" message and changes nothing.
* To teach an article its barcode: open the article's edit page, click the
  barcode field, scan into it. Or [use your phone](#scan-with-your-phone).
* Serial (RS-232/USB-CDC) scanners and very slow Bluetooth scanners that type
  with > 200 ms between keys are **not** recognized — wrap them with a small
  script against the [API](/docs/api/) instead.

## Scan with your phone

<span class="since">since 3.2.0</span> No scanner at hand? Use the camera of your phone. There is no
app to install.

![Three steps on a phone: the barcode icon next to Done, the camera pointed at a bottle, and the receipt for a Club-Mate](../../assets/screenshots/scan-buy.png)

**Buy something:**

1. Open strichliste on your phone and tap your name.
2. Tap the barcode icon next to **Done**. The first time, allow the camera.
3. Point the camera at the barcode. The article is booked right away. Wrong one?
   Tap **Undo**.

**Teach an article its barcode:**

1. Open **Article List** and tap the article.
2. Tap the barcode icon next to **New barcode** and scan the bottle. The barcode
   is saved right away.

![The barcode icon next to the New barcode field, and the saved barcode after the scan](../../assets/screenshots/scan-article.png)

**You don't see the icon?** It only shows up when all of this is true:

* You are on a phone. Tablets and computers don't show it.
* strichliste runs over [HTTPS](/install/#https). Browsers block the camera on
  plain `http://` addresses.
* Your browser can use the camera. A browser inside another app, such as a chat
  app, sometimes can't.

It reads the barcodes on bottles, cans and snacks (EAN and UPC), and Code 128 if
you print your own.

## Offline behavior

There is none — no service worker, no offline queue. If the screen loses the
server, the browser shows an error page until it reconnects. The fix is the
recommended setup anyway: run server and screen on the same box (SQLite), and
Wi-Fi stops mattering.

## Integrations

* **NFC/RFID member cards**: not built in. A popular DIY pattern: card reader →
  look up the member (`GET /api/user/search?query=…`) → point the browser at
  `/user/{id}`.
* **Space dashboard**: `GET /api/metrics` serves the global numbers (sum of
  balances, transaction counts, top articles) as JSON.
* **Prometheus and Grafana** <span class="since">since 3.1.0</span>: turn on the
  [Prometheus endpoint](/docs/prometheus/).
* **Events/MQTT**: strichliste emits no webhooks or MQTT messages —
  integrations poll the [API](/docs/api/).
