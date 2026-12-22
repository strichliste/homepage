---
title: Console commands
description: "Command-line tools: enable or disable users, clean up accounts, delete old data."
order: 3
---

Run with `php bin/console …` — inside Docker:

```bash
docker compose exec app php bin/console …
```

| Command | Purpose |
| --- | --- |
| `app:user:status <user> <true\|false>` | Deactivate (`true`) or reactivate (`false`) an account, by name or id. |
| `app:user:cleanup` | Bulk-disable accounts inactive for longer than an interval. |
| `app:retire-data` | **Delete** transactions older than an interval — the data-privacy tool. |
| `cache:clear` | Apply `strichliste.yaml` changes (bare metal; the Docker entrypoint does this on boot). |
| `doctrine:migrations:migrate` | Apply schema migrations (automatic in Docker). |

## Importing users and data

The import commands for strichliste 1 and LDAP were removed in 3.0.0.

* **strichliste 1**: import with the old version 1.8.2 first, see
  [Coming from strichliste 1](/docs/migrate-from-strichliste2/#coming-from-strichliste-1).
* **LDAP, CSV or a paper list**: write a small script against the
  [API](/docs/api/). `POST /api/user` creates a member,
  `POST /api/user/{id}/transaction` books the opening balance.

## User status

Deactivates or reactivates a user account by id or name. Note the second
argument is `disable`, so the sense is inverted: **`true` deactivates** the
account, `false` brings it back.

```bash
php bin/console app:user:status <userId> <disable>
```

| argument | description |
| --- | --- |
| userId | username or id |
| disable | `true` deactivates the account, `false` reactivates it |

## Cleanup accounts

Bulk-disable accounts that have been unused for a while:

```bash
php bin/console app:user:cleanup --days=3 --months=10 --maxBalance=300 --confirm
```

| option | description |
| --- | --- |
| days / months / years | Inactivity interval |
| minBalance / maxBalance | Only touch accounts within this balance range (cents) |
| delete | Delete the accounts instead of deactivating them |
| confirm | Skip the confirmation question |

## Retire data

Deletes transactions older than the given interval — useful for data
privacy (GDPR retention). Check your bookkeeping retention duties before
deleting financial records.

```bash
php bin/console app:retire-data --days=3 --months=10 --confirm
```

| option | description |
| --- | --- |
| days / months / years | Age threshold |
| confirm | Skip the confirmation question |

## Getting data out

For backups and exports, see the backup commands in the
[README](https://github.com/strichliste/strichliste-backend#readme) (SQL
dump / SQLite file) — or read everything as JSON via the
[API](/docs/api/). There is no dedicated export command.
