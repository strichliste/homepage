---
title: What is strichliste?
description: How strichliste works — a shared, login-free tally sheet by the fridge for tracking drinks, snacks and balances in hackerspaces, clubs and small offices.
---

_strichliste_ ([ʃtʀɪçˈlɪstə], German for *tally sheet*) replaces the paper
list next to the fridge in a hackerspace, club room or small office. Members
pick their name on a shared screen, tap what they took or how much money they
put in the cash box, and strichliste tracks everyone's balance.

It runs on the same trust as a paper list: **no logins, passwords or roles**.
Anyone at the kiosk can book on any account, just like anyone could make a
pencil mark on paper. Over paper you gain correct arithmetic, an undo button,
statistics, and an API for barcode scanners and phone apps.

![strichliste user list: every member with their current balance](../../assets/screenshots/user-list.png)

## Feature tour

* **User accounts** — anyone can add themselves with just a name (optionally
  an e-mail). Users inactive for a while move to an "inactive" tab and
  reappear on their next booking. Type part of a name to find anyone.
* **Deposit / dispense** — put money in or take it out, via configurable
  one-tap buttons or a free amount field. Balances may go negative down to a
  limit you set.
* **Articles with barcodes** — keep a product list ("Club-Mate, 1.50 €") and
  buy with one tap. What you buy most comes first, and the search finds
  the rest. A USB or Bluetooth [barcode scanner](/docs/barcode-scanner/) works on a user's page without drivers or
  setup.
* **"This is me"** <span class="since">since 3.2.1</span> — tap the star below your name, and
  strichliste [opens your page first](/docs/getting-started/#6-make-it-yours-on-your-phone) on your phone.
* **Scan with your phone** <span class="since">since 3.2.0</span> — [the camera reads the barcode](/docs/barcode-scanner/#scan-with-your-phone),
  to buy something or to add a barcode to an article. Needs HTTPS.
* **Favorites** <span class="since">since 3.0.4</span> — your three most bought articles are buttons right on your
  page. The number is configurable.
* **Receipt and undo** — after each booking you see what was booked, with an
  Undo button next to it. How long undo works is configurable.
* **Transfers and split invoice** — send money to another account with an
  optional comment, or split one order across several members. You see
  everyone's exact share before you submit.
* **Statistics** — a page for the whole system (sum of all balances for cash-box
  reconciliation, transaction volume, top articles) and a personal one
  per user.
* **Prometheus endpoint** <span class="since">since 3.1.0</span> — [graphs and alerts](/docs/prometheus/)
  for users, balances and purchases, for example in Grafana. Off by default.
* **MQTT events** <span class="since">since 3.4.0</span> — [tell your smart home](/docs/mqtt/) about every
  booking, for example with Home Assistant. Off by default.
* **Search** — find users and articles from the header on every page.
* **PayPal top-up** *(optional)* — users can settle their balance via
  paypal.me-style payment links, with a configurable percentage fee passed on
  to the payer.
* **Touch-friendly UI** — touch targets sized for fingers, a dark theme that
  follows the device's dark-mode preference, a booking sound, and an idle
  timer that returns the screen to the user list.
* **Localization** — English, German, French and Spanish <span class="since">since 3.2.0</span>, with the configured currency used
  everywhere.
* **REST API + OpenAPI docs** — everything above is scriptable; see the
  [API documentation](/docs/api/).

![A user page in strichliste: the three most bought articles as buttons, and a receipt with Undo](../../assets/screenshots/user-favorites.png)

![Splitting a pizza bill between three people, with each share shown](../../assets/screenshots/split-invoice.png)

![strichliste statistics: sum of all balances, users, transactions and daily turnover](../../assets/screenshots/metrics.png)

## Architecture

strichliste is **one application** — one thing to install, one thing to
update (PHP 8.4+, Symfony 8.2). It serves two faces:

* **The web UI** — server-rendered pages for a wall-mounted touchscreen.
  It is **fully operable without JavaScript** — every action is a real HTML
  form, so old donated tablets still work. JavaScript only adds comfort:
  snappier navigation, the barcode listener, the idle timer.
* **The REST API** at `/api/*` for third-party clients (Android apps, DIY
  hardware, automation scripts). It is **stable**, so existing integrations
  keep working.

Switching databases is a one-line setting: **SQLite** for a single kiosk in a
small space, **PostgreSQL or MariaDB/MySQL** when several devices write at
once. All money is integer cents — no floating-point anywhere.

Development happens in the
[strichliste-backend](https://github.com/strichliste/strichliste-backend)
repository.

## Demo

A public demo runs at [demo.strichliste.org](https://demo.strichliste.org/).

## Troubleshooting

Found a problem? File an issue on the
[GitHub issue tracker](https://github.com/strichliste/strichliste-backend/issues).
