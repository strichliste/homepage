---
title: Prometheus metrics
description: "Watch strichliste with Prometheus and Grafana: users, balances, bookings and purchases per article."
order: 7
---

<span class="since">since 3.1.0</span> strichliste can hand its numbers to
[Prometheus](https://prometheus.io/), for example for a Grafana dashboard next to
the fridge.

## Turn it on

1. Add this to `.env`, next to your `docker-compose.yml`:

   ```dotenv
   STRICHLISTE_METRICS_PROMETHEUS=true
   ```

2. Run `docker compose up -d` and open
   `http://<server-ip>:8080/metrics`. You should see a list of numbers.

3. Add strichliste to your `prometheus.yml`:

   ```yaml
   scrape_configs:
     - job_name: strichliste
       static_configs:
         - targets: ["your-server:8080"]
   ```

**You see the Statistics page instead?** Then it is still off. An older `docker-compose.yml` doesn't pass the variable on,
see [Configuration](/docs/configuration/#with-variables). If you use your own
`strichliste.yaml`, add this line below `strichliste:` instead, indented like
`article:`:

```yaml
metrics: { prometheus: true }
```

**Still on 3.1.0?** There the address is `/metrics/prometheus`. When you update,
remove `metrics_path` from your `prometheus.yml`.

> There is no login, so everyone in your network can read the numbers. User names
> never appear.

## What you get

| metric | what it shows |
| --- | --- |
| `strichliste_users` | Users by `state`: `active`, `inactive` or `disabled`. |
| `strichliste_balance_cents` | Sum of all `positive` and all `negative` balances, by `sign`. Disabled users are left out. |
| `strichliste_transactions_total` | Bookings by `type`: `deposit`, `withdrawal`, `purchase` or `transfer`. |
| `strichliste_transaction_amount_cents_total` | Money moved, by the same `type`. |
| `strichliste_article_purchases_total` | Purchases by `article` name. |
| `strichliste_info` | The installed `version`. The value is always 1. |

* Amounts are in cents.
* Reverted bookings are still counted, because Prometheus counters must not go
  down. With `payment.undo.delete` turned on they are gone, and the numbers can
  drop.

## Queries to start with

What people bought in the last 7 days:

```promql
sort_desc(increase(strichliste_article_purchases_total[7d]))
```

What should be in the cash box, in euros:

```promql
sum(strichliste_balance_cents) / 100
```

What people owe, in euros:

```promql
strichliste_balance_cents{sign="negative"} / -100
```
