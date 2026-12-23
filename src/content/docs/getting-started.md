---
title: Getting started
description: Set up a test instance and make your first booking.
order: 1
---

In about ten minutes you'll have strichliste running on your own computer and
your first drink booked. You need
[Docker Desktop](https://www.docker.com/products/docker-desktop/). Install and
start it.

## 1. Start strichliste

1. Create a folder called `strichliste` and save
   [`docker-compose.yml`](https://github.com/strichliste/strichliste-backend/releases/latest/download/docker-compose.yml)
   in it.
2. Open a terminal in that folder (Terminal on macOS, PowerShell on Windows)
   and run:

   ```bash
   docker compose up -d
   ```

3. Open **http://localhost:8080**.

Two common errors: "Cannot connect to the Docker daemon" means Docker Desktop
isn't running. "Port is already allocated" means something else uses port 8080:
create a file called `.env` in the same folder with the line `HTTP_PORT=8090`,
run the command again and open that port instead.

## 2. Create a user

Click **Add user** and enter a name — that's the whole account. No
password, no e-mail. This is how members will add themselves at the kiosk.

## 3. Add an article

Articles are the things people buy — the price list. Open **Article List**
in the header, click **Add article**, and create one: name "Club-Mate",
price 1.50.

## 4. Book something

Back on the start page, tap your user. Open the **Buy article** tab and tap
Club-Mate — your balance drops to -€1.50.

![A user's page after buying a Club-Mate, with the receipt and Undo button at the top](../../assets/screenshots/user-buy.png)

Now put money in: open the **Cash** tab and tap **+€5.00** under **Deposit**.
For any other amount, type it into the custom field and tap **+** or **−**.
Balance: €3.50. That's the everyday loop at the kiosk: tap your name, tap what
you took, drop coins in the cash box now and then.

The **Cash** tab now also has a Club-Mate button. strichliste shows your three
most bought articles there, so next time one tap is enough.

## 5. Undo a mistake

Tap **Undo** on the receipt, or the arrow next to a recent transaction.
Bookings stay undoable for 5 minutes (configurable) — after that they are
final.

## 6. Make it yours on your phone

<span class="since">since 3.2.1</span> Do you use strichliste on your own phone? Tell it who you are,
and you skip the user list:

1. Open your page and tap the **star** below your name.
2. From now on, strichliste opens your page first on this phone.

![Three steps on a phone: the empty star below the name, the filled star, and the user list with a star next to Ada](../../assets/screenshots/this-is-me.png)

* **Done** and the logo still open the full list, for example to book for someone
  else.
* Your phone no longer jumps back to the list when idle.
* Tap the star again to turn it off.
* Have a bookmark or home screen icon? It must open the plain address, such as
  `https://your-server/`, without `/user/active`.

The star is saved in this browser only. It is a shortcut, not a login. The empty
star only shows up on phones held upright, so nobody claims the shared screen by
accident.

## Where next?

* [Install](/install/) — run it for real: updates, HTTPS, choosing a
  database, backups.
* [Configuration](/docs/configuration/) — currency, balance limits,
  one-tap amounts, PayPal top-up.
* [The screen by the fridge](/docs/screen/) — turn a tablet or Raspberry
  Pi into the kiosk.
* [Barcode scanner](/docs/barcode-scanner/) — scan drinks with a handheld
  scanner or your phone.

Run these in your `strichliste` folder: `docker compose down` stops it,
`docker compose up -d` brings it back. Done playing? `docker compose down -v`
removes it with **all data**.
