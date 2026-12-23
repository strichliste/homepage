---
title: "strichliste 3.4.0: tell your smart home about every drink"
date: 2026-12-23T13:00:00+01:00
description: "strichliste 3.4.0 sends bookings and new users to an MQTT broker, for example Mosquitto or Home Assistant."
---

Someone buys a Club-Mate and the fridge lights up. strichliste can now send every
booking to an MQTT broker, for example Mosquitto or the one in Home Assistant.

<!--more-->

## Turn it on

Add your broker to `.env` and run `docker compose up -d`:

```dotenv
MQTT_HOST=192.168.1.10
```

From then on, strichliste sends an event when someone

* deposits, withdraws, buys or sends money,
* undoes a booking,
* adds a new user.

[MQTT events](/docs/mqtt/) has all settings and topics, and an example for Home
Assistant.

## Good to know

* It is off until you set `MQTT_HOST`.
* Events contain names and balances, but no e-mail addresses. Use a broker you
  trust.
* A slow or broken broker never holds up a booking. Events are lost while it is
  down.

## Small updates since 3.2.1

* **3.3.0:** `GET /api/settings` is gone. If your uptime monitor checks it, use
  `/api/tag` instead.
* **3.2.2:** "This is me" works on every device, not only on phones. You find it in
  *Edit user*.

## How to update

[Make a backup](/install/#backup), then run
`docker compose pull && docker compose up -d`. All details are in the
[changelog](https://github.com/strichliste/strichliste-backend/blob/master/CHANGELOG.md).
