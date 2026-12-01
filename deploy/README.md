# Deploying harshdesai.in

Docker Compose on an Oracle Cloud instance, with Nginx in front and Let's Encrypt certificates.

```
Internet ─► proxy (nginx, ports 80/443, HTTPS) ─► portfolio (nginx, static site)
                                               └► later: release radar, e-xerox
            certbot (renews certificates twice a day)
```

| File | What it does |
|---|---|
| `../Dockerfile` | Builds the site with Node, serves `dist/` from a small Nginx image |
| `portfolio.nginx.conf` | Nginx inside the portfolio container: caching and SPA fallback |
| `docker-compose.yml` | The three containers: `portfolio`, `proxy`, `certbot` |
| `nginx/conf.d/harshdesai.in.conf` | Edge proxy: HTTP→HTTPS, www→apex, TLS, security headers |
| `init-certs.sh` | One-time: gets the first certificate, then starts everything |
| `update.sh` | Pulls the latest code and rebuilds the site |

Commands below assume Oracle's **Ubuntu** image. Oracle Linux differences are at the end.

## 1. Oracle Cloud: open ports 80 and 443

Oracle blocks traffic in two places. Open both.

**Security List** (console → Networking → Virtual Cloud Networks → your VCN → subnet →
Default Security List → Add Ingress Rules): source `0.0.0.0/0`, TCP, destination port `80`;
same again for `443`.

**Instance firewall** (Oracle's Ubuntu image rejects everything except SSH):

```bash
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT
sudo netfilter-persistent save
```

Also make the public IP a **Reserved Public IP** (Networking → IP Management), so it never changes.

## 2. Hostinger DNS

hPanel → Domains → harshdesai.in → DNS. Delete the existing `A` record for `@` and any record
for `www` (the parking page), then add:

| Type | Name | Points to | TTL |
|---|---|---|---|
| A | `@` | your Oracle public IP | 300 |
| A | `www` | your Oracle public IP | 300 |

Wait until `nslookup harshdesai.in` returns your IP before step 5. Let's Encrypt checks DNS.

## 3. Install Docker

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
```

Log out and back in so `docker` works without `sudo`, then check: `docker compose version`.

## 4. Get the code

```bash
sudo mkdir -p /srv && sudo chown $USER:$USER /srv
git clone https://github.com/imdesai00/portfolio /srv/portfolio
cd /srv/portfolio/deploy
```

## 5. First start (certificate + stack)

```bash
./init-certs.sh you@example.com
```

Use a real email: Let's Encrypt warns you there if renewal ever fails. The script gets the
certificate, builds the site and starts all three containers. Open https://harshdesai.in.

## Everyday commands (run in `/srv/portfolio/deploy`)

| Task | Command |
|---|---|
| Deploy the latest `main` | `./update.sh` |
| Status | `docker compose ps` |
| Proxy logs | `docker compose logs -f proxy` |
| Test certificate renewal | `docker compose run --rm --entrypoint certbot certbot renew --dry-run --webroot -w /var/www/certbot` |
| Reload Nginx after editing config | `docker compose exec proxy nginx -t && docker compose exec proxy nginx -s reload` |

Containers restart on their own after a reboot (`restart: unless-stopped`).

## Adding a subdomain later (releaseradar / e-xerox)

1. Hostinger: add an `A` record (`releaseradar` or `e-xerox`) pointing at the same IP.
2. Run the app in this compose project (or attach its containers to the `harshdesai_default` network).
3. Get its certificate while the stack is running:
   ```bash
   docker compose run --rm --entrypoint certbot certbot certonly --webroot -w /var/www/certbot -d e-xerox.harshdesai.in --email you@example.com --agree-tos --no-eff-email
   ```
4. Add `e-xerox.harshdesai.in` to the `server_name` of the port-80 block, uncomment and adjust the
   example block at the bottom of `nginx/conf.d/harshdesai.in.conf`, then reload Nginx.

e-QR ships its own Caddy proxy: don't start it (leave out `--profile proxy`). This Nginx replaces it.

## Oracle Linux instead of Ubuntu

Firewall: `sudo firewall-cmd --permanent --add-service=http --add-service=https && sudo firewall-cmd --reload`.
Docker: `get.docker.com` does not support Oracle Linux; follow Docker's CentOS/RHEL instructions
(`dnf config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo`, then
`dnf install docker-ce docker-ce-cli containerd.io docker-compose-plugin`, then `systemctl enable --now docker`).
Check which one you have with `cat /etc/os-release`.
