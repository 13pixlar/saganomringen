# Deployment runbook

`saganomringen` runs at <https://saganomringen.13pixlar.se> on the DigitalOcean droplet
`164.92.252.175` (hostname `apps`). Static Vite SPA served by nginx from `dist/`;
MP3 files under `/books/` are aliased to `episodes/` on disk.

## Layout

| Thing | Where |
| --- | --- |
| Code | `/var/www/saganomringen`, owned by `adam:www-data` |
| Build output | `/var/www/saganomringen/dist/` |
| MP3 assets | `/var/www/saganomringen/episodes/` (gitignored; **never** rsync over) |
| Secrets | `/var/www/saganomringen/.env.local` (VITE_* for build; **never** in git) |
| nginx | `/etc/nginx/sites-available/saganomringen.13pixlar.se` |
| TLS | shared lineage `/etc/letsencrypt/live/13pixlar.se/` |
| Deploy key | `saganomringen-github-actions-deploy` in `/home/adam/.ssh/authorized_keys` |

No systemd unit — nginx serves static files; a successful `npm run build` is live immediately.

## Continuous deployment

Push to `main` runs [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml):

1. `npm ci && npm run lint` (CI gate)
2. rsync source to `adam@13pixlar.se:/var/www/saganomringen/`
3. SSH: `npm ci && npm run build` on the server (uses server `.env.local`)
4. curl verify homepage + sample MP3

**Rsync exclusions** (must survive `--delete`):

- `episodes/` — 169 MP3 files live only on server
- `.env.local` — Supabase keys and `VITE_SITE_URL`
- `dist/` — rebuilt on server after sync
- `node_modules/` — reinstalled by `npm ci` on server

Build runs **on the server** so Vite picks up production `VITE_*` from `.env.local`
without storing those values in GitHub Secrets.

Manual deploy if Actions is unavailable:

```bash
rsync -az --delete \
  --exclude .git --exclude .github --exclude node_modules \
  --exclude dist --exclude episodes --exclude .env --exclude .env.local \
  ./ adam@13pixlar.se:/var/www/saganomringen/

ssh adam@13pixlar.se '
  export PATH=/home/adam/.nvm/versions/node/v22.15.0/bin:$PATH
  cd /var/www/saganomringen
  npm ci && npm run build
'
```

## Checks

```bash
curl -sS -o /dev/null -w '%{http_code}\n' https://saganomringen.13pixlar.se/
curl -sS -o /dev/null -w '%{http_code}\n' -r 0-1024 \
  https://saganomringen.13pixlar.se/books/episode1_skuggan_av_det_forflutna/01-0100_intro.mp3
```

## When it breaks

**502 or stale site** — check that `dist/index.html` exists and nginx is running:
`nginx -t && systemctl status nginx`.

**Build fails on server** — Node path in the workflow must match nvm:
`/home/adam/.nvm/versions/node/v22.15.0/bin`. After an nvm upgrade, update
`.github/workflows/deploy.yml` and this runbook.

**Empty catalog in UI** — Supabase issue or missing `.env.local` keys; rebuild alone
does not re-seed the database.

**MP3 404** — `episodes/` was accidentally deleted or rsync included it without
exclusion. Restore from backup; never deploy MP3s via git.

## Deploy key rotation

```bash
ssh-keygen -t ed25519 -f /tmp/saganomringen-github-actions-deploy -N "" \
  -C "saganomringen-github-actions-deploy"
ssh adam@13pixlar.se 'cat >> ~/.ssh/authorized_keys' < /tmp/saganomringen-github-actions-deploy.pub
gh secret set DEPLOY_SSH_KEY -R 13pixlar/saganomringen < /tmp/saganomringen-github-actions-deploy
rm /tmp/saganomringen-github-actions-deploy /tmp/saganomringen-github-actions-deploy.pub
```

Remove the old public key line from `authorized_keys` on the server after verifying
a successful deploy with the new key.
