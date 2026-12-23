---
title: Configuration
description: "Every strichliste setting with its default. Change them with environment variables in .env."
order: 2
---

Use environment variables to change settings. This is the preferred way.

> **Still using `strichliste.yaml`?** It keeps working for now, but it will be
> removed in a future version. There is no date yet. Please use variables for new
> installs, and move your settings over when you have time.

## With variables

<span class="since">since 3.1.0</span> Every setting has a variable: `STRICHLISTE_` plus its path in
capitals. The tables below list them all.

| setting | variable |
| --- | --- |
| `i18n.language` | `STRICHLISTE_I18N_LANGUAGE` |
| `article.perPage` | `STRICHLISTE_ARTICLE_PER_PAGE` |
| `account.boundary.lower` | `STRICHLISTE_ACCOUNT_BOUNDARY_LOWER` |

1. Add the ones you want to change to `.env`, next to your
   `docker-compose.yml`:

   ```dotenv
   STRICHLISTE_I18N_LANGUAGE=de
   STRICHLISTE_I18N_TIMEZONE=Europe/Berlin
   STRICHLISTE_ACCOUNT_BOUNDARY_LOWER=-5000
   STRICHLISTE_PAYMENT_DEPOSIT_STEPS=[100,500,1000]
   ```

2. Run `docker compose up -d`.

> **Installed before 3.1.0?** Your `docker-compose.yml` doesn't pass these
> variables on yet. Keep a copy of it, download the
> [new one](https://github.com/strichliste/strichliste-backend/releases/latest/download/docker-compose.yml)
> once and repeat your own changes in it. It needs Docker Compose 2.24 or newer.

Good to know:

* Where the tables below say `false` = no limit, use a very high number like
  `2000000000`. To allow undo forever, leave
  `STRICHLISTE_PAYMENT_UNDO_TIMEOUT=` empty.
* **Bare metal**: put the variables in `.env.local`.
* All names and defaults are in the
  [README](https://github.com/strichliste/strichliste-backend#environment-variables).

## With a settings file

This is the old way and will be removed in a future version. Until then, plain
values in this file win over variables, so an older `strichliste.yaml` keeps
working.

* **Docker**:
  1. Download
     [`strichliste.yaml`](https://github.com/strichliste/strichliste-backend/releases/latest/download/strichliste.yaml)
     into the folder with your `docker-compose.yml` and edit it.
  2. Uncomment the `strichliste.yaml` line in `docker-compose.yml`.
  3. Run `docker compose up -d --force-recreate`. Do this after every change.
* **Bare metal**: edit `config/strichliste.yaml`, then run
  `php bin/console cache:clear`.

`GET /api/settings` shows the values in use.

## Types

* **money** — always integer **cents**: `1000` = 10.00 €. There is no
  floating-point money anywhere.
* **timeperiod** — a PHP relative date string like `'5 minute'`,
  `'10 day'`, `'2 week'`
  ([format reference](https://www.php.net/manual/en/datetime.formats.relative.php)).

## article

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `enabled` | bool | `true` | `STRICHLISTE_ARTICLE_ENABLED`<br>Master switch for the article system. Off: no *Buy* tab on user pages, no article routes in the UI. |
| `autoOpen` | bool | `false` | `STRICHLISTE_ARTICLE_AUTO_OPEN`<br>When on, a user's page opens on the *Buy* tab instead of *Cash*. |
| `perPage` <span class="since">since 3.0.4</span> | int or `false` | `20` | `STRICHLISTE_ARTICLE_PER_PAGE`<br>How many articles the *Buy* tab shows. *Show more* reveals the next ones, the search always finds all. `0` or `false` shows everything. The user's own most bought articles come first <span class="since">since 3.1.2</span>, then everyone's. |
| `favorites` <span class="since">since 3.0.4</span> | int or `false` | `3` | `STRICHLISTE_ARTICLE_FAVORITES`<br>How many of a user's most bought articles are shown as buttons on the *Cash* tab. `0` or `false` hides them. |

## common

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `idleTimeout` | int (ms) | `30000` | `STRICHLISTE_COMMON_IDLE_TIMEOUT`<br>After this many milliseconds without input, the screen returns to the user list — so it is never left on someone's account page. `0` disables. (Needs JavaScript; without JS there is simply no auto-return.) |

## metrics

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `prometheus` <span class="since">since 3.1.0</span> | bool | `false` | `STRICHLISTE_METRICS_PROMETHEUS`<br>Serves numbers for [Prometheus](/docs/prometheus/) at `/metrics`. There is no login: everyone in your network can read them. |

## paypal

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `enabled` | bool | `false` | `STRICHLISTE_PAYPAL_ENABLED`<br>Show a PayPal top-up option on user pages. **Change `recipient` before enabling** — the shipped placeholder is a stranger's address. |
| `sandbox` | bool | `true` | `STRICHLISTE_PAYPAL_SANDBOX`<br>Uses PayPal's test system, so no real money moves. Set it to `false` for real payments. |
| `recipient` | string | `foo@bar.de` (placeholder!) | `STRICHLISTE_PAYPAL_RECIPIENT`<br>The receiving PayPal account (e-mail address). |
| `fee` | int (percent) | `0` | `STRICHLISTE_PAYPAL_FEE`<br>Percentage added **on top** of the chosen amount and paid by the user, so PayPal's cut doesn't drain the cash box. Example: top-up 10 €, `fee: 3` → user pays 10.30 €, account is credited 10 €. |

Note: the account is credited when the member returns from PayPal via a
signed, single-use return link. strichliste does **not** verify with PayPal
that the money arrived — reconcile your PayPal account against the books.

## user

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `stalePeriod` | timeperiod | `'10 day'` | `STRICHLISTE_USER_STALE_PERIOD`<br>Users with no transaction within this period are moved to the *inactive* tab (they are hidden, not deleted, and return on their next booking). |

## i18n

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `dateFormat` | string | `'YYYY-MM-DD HH:mm:ss'` | `STRICHLISTE_I18N_DATE_FORMAT`<br>How dates look in the UI. Today and yesterday are shown as words. |
| `timezone` | string | `'auto'` | `STRICHLISTE_I18N_TIMEZONE`<br>Timezone for times in the UI, e.g. `'Europe/Berlin'`. `auto` uses the server's timezone, which is **UTC in Docker**. |
| `language` | string | `'en'` | `STRICHLISTE_I18N_LANGUAGE`<br>UI language. Shipped: `en`, `de`, and `fr`, `es` <span class="since">since 3.2.0</span>. |
| `currency.name` | string | `'Euro'` | `STRICHLISTE_I18N_CURRENCY_NAME`<br>Currency name. |
| `currency.symbol` | string | `'€'` | `STRICHLISTE_I18N_CURRENCY_SYMBOL`<br>Symbol shown next to every amount. |
| `currency.alpha3` | string | `'EUR'` | `STRICHLISTE_I18N_CURRENCY_ALPHA3`<br>ISO 4217 code (used e.g. for PayPal). |

## account.boundary

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `upper` | money or `false` | `20000` | `STRICHLISTE_ACCOUNT_BOUNDARY_UPPER`<br>Maximum balance (200 €). Transactions that would exceed it are rejected. `false` = no limit. |
| `lower` | money or `false` | `-20000` | `STRICHLISTE_ACCOUNT_BOUNDARY_LOWER`<br>Minimum balance (−200 €) — i.e. **the credit line you extend to every member**. Decide this consciously before go-live. `false` = no limit. |

## payment

`transactions`, `splitInvoice`, `deposit` and `dispense` only change what the
UI shows. The API ignores them. To limit amounts everywhere, use
`payment.boundary` and `account.boundary`.

## payment.undo

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `enabled` | bool | `true` | `STRICHLISTE_PAYMENT_UNDO_ENABLED`<br>Allow undoing recent transactions. |
| `delete` | bool | `false` | `STRICHLISTE_PAYMENT_UNDO_DELETE`<br>`false`: the undone transaction stays in the history, marked as reverted. `true`: undo removes it from the database entirely — **bad for auditability; leave it off if a treasurer ever has to check the books.** |
| `timeout` | timeperiod or `false` | `'5 minute'` | `STRICHLISTE_PAYMENT_UNDO_TIMEOUT`<br>How long a transaction stays undoable. `false` = forever. |

Note: this policy applies to the web UI **and** the API — once a transaction
falls outside it, `DELETE …/transaction/{id}` is refused with
`TransactionNotDeletableException`.

## payment.boundary

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `upper` | money or `false` | `15000` | `STRICHLISTE_PAYMENT_BOUNDARY_UPPER`<br>Largest single transaction (150 €) — guards against an accidental extra zero. `false` = no limit. |
| `lower` | money or `false` | `-2000` | `STRICHLISTE_PAYMENT_BOUNDARY_LOWER`<br>Largest single deduction (−20 €). `false` = no limit. |

## payment.transactions

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `enabled` | bool | `true` | `STRICHLISTE_PAYMENT_TRANSACTIONS_ENABLED`<br>Allow user-to-user transfers (with optional comment). |

## payment.splitInvoice

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `enabled` | bool | `true` | `STRICHLISTE_PAYMENT_SPLIT_INVOICE_ENABLED`<br>Enable the *Split invoice* page (divide one amount across several users). |

## payment.deposit / payment.dispense

Deposit = putting money in; dispense = taking money out. Both share the same
shape:

| key | type | default | variable and what it does |
| --- | --- | --- | --- |
| `enabled` | bool | `true` | `STRICHLISTE_PAYMENT_DEPOSIT_ENABLED`<br>`STRICHLISTE_PAYMENT_DISPENSE_ENABLED`<br>Show this action on user pages. |
| `custom` | bool | `true` | `STRICHLISTE_PAYMENT_DEPOSIT_CUSTOM`<br>`STRICHLISTE_PAYMENT_DISPENSE_CUSTOM`<br>Allow free-form amounts (off: only the step buttons). |
| `steps` | money[] | `[50, 100, 200, 500, 1000]` | `STRICHLISTE_PAYMENT_DEPOSIT_STEPS`<br>`STRICHLISTE_PAYMENT_DISPENSE_STEPS`<br>The one-tap amount buttons (in cents: 0.50 € … 10 €). |
