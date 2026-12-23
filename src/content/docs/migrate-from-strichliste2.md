---
title: Upgrade from strichliste 2
description: Upgrade strichliste 2 to 3 and keep all users, balances and bookings. No export, no import.
order: 7
---

strichliste 3 starts directly on your strichliste 2 database. On the first start
it upgrades it and keeps all users, balances, articles and history. Plan about
30 minutes.

**What changes:** the separate web frontend is gone, strichliste 3 brings its
own. Barcode scanners and apps keep working, because the API stays the same.
Only undo via the API now follows the
[payment.undo](/docs/configuration/#paymentundo) window.

**Already running strichliste 2 with Docker from a git checkout?** You don't need
this guide. Back up, then run `git pull && make prod`.

## 1. Stop strichliste 2 and back up

Stop the old instance first. Bookings made from now on would be lost, and
nothing may write to the database while the schema is upgraded.

Then back up. The database credentials are in the old install's `.env`:

```bash
mysqldump -u strichliste -p strichliste > strichliste2-backup.sql   # MariaDB/MySQL
pg_dump -U strichliste strichliste > strichliste2-backup.sql        # Postgres
# SQLite: copy the database file
```

Don't skip this. On MySQL/MariaDB a failed migration cannot roll itself
back — restoring this dump and restarting strichliste 2 is your only way
back.

## 2. Point strichliste 3 at your database

On the machine that will run strichliste 3, create a folder and download
`docker-compose.yml` as shown in [Install](/install/#install),
but **don't start it yet**. A new machine is fine, it only needs to reach the
database.

**MySQL, MariaDB or Postgres:** create a file called `.env` in that folder:

```dotenv
DATABASE_URL="mysql://strichliste:secret@192.168.1.10:3306/strichliste?serverVersion=10.11.2-MariaDB&charset=utf8mb4"
```

* User, password and database name come from the old install's `.env`.
  Replace `10.11.2-MariaDB` with your server's version (`SELECT VERSION();`).
* Use the database server's LAN IP, not `localhost`: inside the container,
  localhost is the container. The database must accept connections from other
  machines (MariaDB: `bind-address` and the user's host grant).

**SQLite:** no `.env` needed. You copy the file in the next step.

## 3. Start it

```bash
docker compose up -d
```

Watch the database update finish with `docker compose logs -f app`. If it fails,
the app doesn't come up: restore your backup and restart strichliste 2.

**SQLite only:** the first start created an empty database. Replace it with your
file and restart:

```bash
docker compose cp ./your-old-data.db app:/app/var/data.db
docker compose exec -u root app chown www-data /app/var/data.db
docker compose restart app
```

Open `http://<server-ip>:8080`. Your users and balances are there.

## 4. Carry over your settings

Look up what you changed in the old install's `config/strichliste.yaml` and set the
same values as [variables](/docs/configuration/#with-variables) in `.env`.

In a hurry? Your old `strichliste.yaml` still works, see
[With a settings file](/docs/configuration/#with-a-settings-file). It will be removed
in a future version.

## Afterwards

The old strichliste 2 app and its web frontend can be removed. The
database stays where it is — strichliste 3 keeps using it.

## Coming from strichliste 1

strichliste 1 stored its data differently, and strichliste 3 no longer has an
importer. Version 1.8.2 still does, so use it once as a converter. It copies
users, balances and transactions. You add the articles by hand afterwards.

1. Get version 1.8.2 in an empty folder:

   ```bash
   mkdir convert && cd convert
   curl -L https://github.com/strichliste/strichliste-backend/releases/download/v1.8.2/strichliste-backend-v1.8.2.tar.gz | tar xz
   ```

2. Copy your old `database.sqlite` into that folder, then convert it:

   ```bash
   docker run --rm -v "$PWD":/app -w /app -e DATABASE_URL=sqlite:////app/data.db php:8.1-cli \
     sh -c "php bin/console doctrine:schema:create && php bin/console app:import database.sqlite"
   ```

3. You now have a `data.db`. Use it as the SQLite file in
   [step 3](#3-start-it) above.

Keep the original `database.sqlite` as your backup.
