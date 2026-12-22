---
title: "strichliste 3.1.0: settings in one file, graphs in Grafana"
date: 2026-12-22T15:00:00+01:00
description: "strichliste 3.1.0: change every setting with an environment variable, and watch your drinks list with Prometheus and Grafana."
---

You can now change every setting in the same `.env` file as port and database. And
if you like graphs, strichliste now talks to Prometheus.

<!--more-->

## Settings in `.env`

No more extra settings file with Docker. German, and at most 50 € of debt?

```dotenv
STRICHLISTE_I18N_LANGUAGE=de
STRICHLISTE_ACCOUNT_BOUNDARY_LOWER=-5000
```

[Configuration](/docs/configuration/#with-variables) explains the names. Your own
`strichliste.yaml` keeps working.

## Prometheus metrics

See how many Club-Mate went this week, or what should be in the cash box. User
names never appear. It is off by default:
[turn it on](/docs/prometheus/#turn-it-on).

## Small updates since then

* **3.1.2:** the Buy tab shows the articles *you* buy most first, then everyone's
  favorites.
* **3.1.1:** Prometheus metrics are now at `/metrics` instead of
  `/metrics/prometheus`. The old Metrics page is now called **Statistics** and
  lives at `/statistics`.

## How to update

1. [Make a backup](/install/#backup).
2. To use the new settings, get the new `docker-compose.yml` once. If you changed
   the old one, repeat your changes in the new one.

   ```bash
   cp docker-compose.yml docker-compose.old.yml
   curl -fLO https://github.com/strichliste/strichliste-backend/releases/latest/download/docker-compose.yml
   ```

3. Run `docker compose pull && docker compose up -d`.

All details are in the
[changelog](https://github.com/strichliste/strichliste-backend/blob/master/CHANGELOG.md).
