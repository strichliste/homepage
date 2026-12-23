---
title: Install and update strichliste
description: "Install strichliste with Docker Compose in a few minutes, update it with one command, or upgrade from strichliste 2 and keep all your data."
---

What do you want to do?

<div class="choices">

* **[Install strichliste](#install)** You're new here.
* **[Update strichliste 3](#update)** You already run version 3 and want the
  latest one.
* **[Upgrade from strichliste 2](#upgrade-from-strichliste-2)** You keep all
  users, balances and bookings.

</div>

## Install

You need [Docker](https://docs.docker.com/engine/install/) with Compose v2.
Any recent Docker Desktop has it. A Raspberry Pi 4 or 5 with a 64-bit OS works
too.

1. Create a folder and download
   [`docker-compose.yml`](https://github.com/strichliste/strichliste-backend/releases/latest/download/docker-compose.yml):

   ```bash
   mkdir strichliste && cd strichliste
   curl -fLO https://github.com/strichliste/strichliste-backend/releases/latest/download/docker-compose.yml
   ```

2. Start it:

   ```bash
   docker compose up -d
   ```

3. Open **http://localhost:8080**, or `http://<server-ip>:8080` from a tablet
   or phone in your network.

That's all. The database is created on the first start.

> **Security first:** strichliste has no passwords, by design. Keep it inside
> your own network (LAN/VPN), or put a password-protecting proxy in front.
> **Do not port-forward strichliste to the internet.**

Next: [make your first booking](/docs/getting-started/#2-create-a-user),
[change the settings](#change-settings) and [set up a backup](#backup).

## Update

For strichliste 3. The [changelog](https://github.com/strichliste/strichliste-backend/blob/master/CHANGELOG.md)
shows what's new.

1. [Make a backup](#backup).
2. Run this in the folder with your `docker-compose.yml`:

   ```bash
   docker compose pull && docker compose up -d
   ```

Your data and settings stay, and database changes are applied on start. You
always get the latest version 3, never a surprise version 4.

**Installed from a git checkout?** Run `git pull && make prod` instead. You can
also [switch to the setup above](https://github.com/strichliste/strichliste-backend#switch-from-a-source-build),
unless you use the bundled Postgres.

**Something broke?** Put the version you had before into `.env`, for example
`STRICHLISTE_VERSION=3.0.2`, and run `docker compose up -d`. If it still doesn't
work, restore your backup.

## Upgrade from strichliste 2

There is nothing to import. strichliste 3 starts on your existing database and
upgrades it on the first start.

**Classic install (PHP and web server):**

1. Stop strichliste 2 and back up its database.
2. Download the new `docker-compose.yml` and enter your database.
3. Start strichliste 3 and copy your settings over.

The [upgrade guide](/docs/migrate-from-strichliste2/) has the commands for each
step.

**Docker install from a git checkout (2.1 or newer):** back up your database,
then run `git pull && make prod`.

**Still on strichliste 1?** Convert your data first:
[Coming from strichliste 1](/docs/migrate-from-strichliste2/#coming-from-strichliste-1).
If your install has an `/api`, you are already on 2 or newer.

## Backup

Set up a nightly backup *before* you use strichliste for real money. This works
while it is running:

```bash
docker compose exec app rm -f /app/var/backup.db
docker compose exec app php bin/console dbal:run-sql "VACUUM INTO '/app/var/backup.db'"
docker compose cp app:/app/var/backup.db strichliste-$(date +%F).db
```

In a cron job, use `docker compose exec -T`. With your own database server, use
`mysqldump` or `pg_dump` instead. For the Postgres bundled with a git checkout:

```bash
docker compose exec -T database pg_dump -U strichliste strichliste > strichliste-$(date +%F).sql
```

**To restore** an SQLite backup, copy the file back and restart:

```bash
docker compose cp ./your-backup.db app:/app/var/data.db
docker compose exec -u root app chown www-data /app/var/data.db
docker compose restart app
```

Try it once before you need it.

> `docker compose down` is safe. `docker compose down -v` **deletes all data**.

## Change settings

Settings go into a file called `.env`, next to your `docker-compose.yml`. If you
don't have one yet, download the example, edit it and start again:

```bash
curl -fL -o .env https://github.com/strichliste/strichliste-backend/releases/latest/download/example.env
docker compose up -d
```

* **Port, version, database or reverse proxy:** see the comments in the file.
* **Currency, language, timezone, limits and buttons:** add them to the same file
  <span class="since">since 3.1.0</span>, for example `STRICHLISTE_I18N_LANGUAGE=de`.
  [Configuration](/docs/configuration/) lists every setting and explains what to
  do if you installed an older version.

## HTTPS

Most installs inside a LAN don't need it. You do need it to
[scan barcodes with your phone](/docs/barcode-scanner/#scan-with-your-phone). Two ways:

* **You have a reverse proxy** (nginx, Traefik, Caddy): point it at port 8080
  and set `TRUSTED_PROXIES=private_ranges` in `.env`.
* **You have a public hostname:** set `SERVER_NAME=strichliste.example.com` and
  `HTTP_PORT=80` in `.env`, and uncomment the `443` line in
  `docker-compose.yml`. The certificate comes from Let's Encrypt, so the server
  must be reachable from the internet. Protect it with a password.

## Choosing a database

**SQLite**, **MySQL/MariaDB** and **PostgreSQL** are all supported — the
database is a connection-string choice, not a code change:

* **SQLite** — ideal for a single kiosk in a small space: zero
  administration, one file to back up.
* **PostgreSQL / MariaDB** — pick one when several devices write at once, or
  the instance is long-lived and busy.

**With Docker**, SQLite is the default and needs no setup. To use your own
MySQL/MariaDB or PostgreSQL server, set `DATABASE_URL` in `.env`:

```dotenv
DATABASE_URL="mysql://user:password@192.168.1.10:3306/strichliste?serverVersion=8.0.40&charset=utf8mb4"
```

Use the server's LAN IP, not `localhost`: inside the container, `localhost` is
the container itself.

**On bare metal**, for example with **mysql/mariadb** on the same host:

```
DATABASE_URL="mysql://strichliste:32YourPassWord42@localhost/strichliste?serverVersion=10.11.2-MariaDB"
```

Create a database and a separate user:

```sql
CREATE DATABASE strichliste;
CREATE USER 'strichliste'@'localhost' IDENTIFIED BY '32YourPassWord42';
GRANT ALL PRIVILEGES ON strichliste.* TO 'strichliste'@'localhost';
FLUSH PRIVILEGES;
```

Then apply the schema:

```bash
php bin/console doctrine:migrations:migrate
```

## When something breaks

Run `docker compose logs app`. It shows startup progress, requests and errors.
For uptime monitoring, check `GET /api/settings`: it returns 200 and JSON.
For numbers and graphs, use [Prometheus](/docs/prometheus/) <span class="since">since 3.1.0</span>.

## Common pitfalls

* Using SQLite? Check the folder owner/group — otherwise strichliste can't
  write to it.
* JSON API requests need a `Content-Type: application/json` header — without
  it the request is rejected.

## Bare metal (without Docker)

The classic setup still works:

1. **Requirements**: PHP ≥ 8.4 with `intl`, `ctype`, `iconv`, `json` and the
   PDO driver for your database (`pdo_sqlite`, `pdo_mysql` or `pdo_pgsql`);
   a web server with PHP-FPM.
2. **Get the code**: build from a git checkout:

```bash
composer install --no-dev --optimize-autoloader
php bin/console importmap:install
php bin/console asset-map:compile
```

3. **Configure the database** via environment (or `.env.local`) as shown
   above, then run the migrations.
4. **Configure the web server**: point the document root at `public/` and
   route every request that isn't a real file through `public/index.php`.
   For Apache, the repository ships a rewrite rule in
   [`public/.htaccess.example`](https://github.com/strichliste/strichliste-backend/blob/master/public/.htaccess.example)
   — enable `mod_rewrite` and rename it to `.htaccess`. A minimal nginx
   server block:

   ```nginx
   server {
       listen 80;
       server_name strichliste.example.com;
       root /var/www/strichliste/public;

       location / {
           try_files $uri /index.php$is_args$args;
       }

       location ~ ^/index\.php(/|$) {
           # adjust to your PHP-FPM socket or 127.0.0.1:9000
           fastcgi_pass unix:/run/php/php-fpm.sock;
           fastcgi_split_path_info ^(.+\.php)(/.*)$;
           include fastcgi_params;
           fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
           fastcgi_param DOCUMENT_ROOT $realpath_root;
       }

       location ~ \.php$ { return 404; }
   }
   ```

   This is the standard Symfony layout; the
   [Symfony web-server docs](https://symfony.com/doc/current/setup/web_server_configuration.html)
   cover the TLS variant and the full Apache config.
5. Set `APP_ENV=prod`, `APP_DEBUG=0` and a unique `APP_SECRET` in the
   environment, then warm the cache: `php bin/console cache:clear`.
   Errors land in your PHP-FPM/web-server error log — the app does not write
   log files of its own.

**To update**, back up, get the new code and repeat steps 2, 3 and 5.
