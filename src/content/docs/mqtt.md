---
title: MQTT events
description: "Send strichliste bookings and new users to an MQTT broker, for example Mosquitto or Home Assistant."
order: 8
---

<span class="since">since 3.4.0</span> strichliste can tell other systems right
away when someone books something. Light up the fridge, play a sound, or show the
last drink on a display. All you need is an MQTT broker, for example
[Mosquitto](https://mosquitto.org/) or the one in Home Assistant.

## Turn it on

1. Add your broker to `.env`, next to your `docker-compose.yml`:

   ```dotenv
   MQTT_HOST=192.168.1.10
   MQTT_USERNAME=strichliste
   MQTT_PASSWORD=your-password
   ```

   No login on your broker? Leave out the last two lines.

2. Run `docker compose up -d`.

3. Listen on any computer with the Mosquitto tools, then book something:

   ```bash
   mosquitto_sub -h 192.168.1.10 -u strichliste -P your-password -t 'strichliste/#' -v
   ```

**Nothing arrives?** Run `docker compose logs app | grep MQTT`. It shows why, for
example a wrong password. An older `docker-compose.yml` doesn't pass the
variables on, see [Configuration](/docs/configuration/#with-variables).

> Events contain user names and balances, but no e-mail addresses. Use a broker
> you trust.

## Settings

| variable | default | what it does |
| --- | --- | --- |
| `MQTT_HOST` | empty | Name or IP address of your broker. Empty turns MQTT off. |
| `MQTT_PORT` | `1883` | Port of the broker, usually `8883` with TLS. |
| `MQTT_TLS` | `false` | Encrypts the connection. The broker needs a certificate from a public authority like Let's Encrypt, self-signed ones are refused. |
| `MQTT_USERNAME` | empty | Leave empty if the broker needs no login. |
| `MQTT_PASSWORD` | empty | Password for the broker. |
| `MQTT_BASE_TOPIC` | `strichliste` | First part of every topic. |

These are variables only, they don't work in `strichliste.yaml`. **Bare metal**:
put them in `.env.local`.

## Topics

| topic | sent when |
| --- | --- |
| `strichliste/user/created` | A user is added. |
| `strichliste/transaction/created` | Someone deposits, withdraws, buys or sends money. |
| `strichliste/transaction/reverted` | A booking is undone. |

* A split invoice sends one event per person who pays.
* A transfer is one event, with the other user in `recipient`. If the receiver
  undoes it, the other user is in `sender`.

## What an event looks like

The same JSON as in the [REST API](/docs/api/), without `email`. Mia puts in 10 €:

```json
{
  "id": 1,
  "user": {
    "id": 1,
    "name": "Mia",
    "balance": 1000,
    "isActive": true,
    "isDisabled": false,
    "created": "2026-12-23 11:57:24",
    "updated": "2026-12-23 11:57:24"
  },
  "quantity": null,
  "article": null,
  "sender": null,
  "recipient": null,
  "comment": null,
  "amount": 1000,
  "isDeleted": false,
  "isDeletable": true,
  "created": "2026-12-23 11:57:24"
}
```

* Amounts are in cents. Money that leaves the account is negative.
* `balance` is the balance after the booking.
* `article` is only set for purchases.

## Example: Home Assistant

Sends a notification for every drink:

```yaml
automation:
  - alias: Someone bought a drink
    triggers:
      - trigger: mqtt
        topic: strichliste/transaction/created
    conditions:
      - "{{ trigger.payload_json.article is not none }}"
    actions:
      - action: notify.notify
        data:
          message: "{{ trigger.payload_json.user.name }} bought {{ trigger.payload_json.article.name }}"
```

## If the broker is down

Bookings keep working and are not slower. But each event is sent only once: what
happens while the broker is down never arrives. For a complete list, ask the
[REST API](/docs/api/).
