# Deploying the portfolio

The site runs in a Docker container. Nginx and Certbot run on the server itself, as normal system
services, and Nginx forwards the domain to the container.

```
Internet ──► Nginx (host service, ports 80/443, HTTPS via Certbot)
                └──► 127.0.0.1:8080 ──► portfolio container (Nginx serving the built site)
```

| File | What it does |
|---|---|
| `../Dockerfile` | Builds the site with Node 22, then serves `dist/` from a small Nginx image |
| `portfolio.nginx.conf` | Nginx **inside** the container: asset caching, gzip, page fallback |
| `nginx-site.conf` | Nginx **on the host**: forwards the domain to the container |
| `deploy.sh` | Pulls `main`, builds a new image, swaps the container, checks it answers. Also does rollbacks |

## Before you start

The server needs **Docker, Nginx, Certbot (with its Nginx plugin) and Git** installed and running.

```bash
docker --version && nginx -v && certbot --version && git --version
```

You also need:

- **Ports 80 and 443 open to the internet**, both in the cloud provider's firewall and in the
  server's own firewall. Oracle Cloud blocks both by default: open them in the subnet's Security
  List *and* in iptables (above the `REJECT` rule).
- **DNS**: an `A` record for the domain and for `www`, pointing at the server's public IP.
  `getent hosts harshdesai.in www.harshdesai.in` on the server must print that IP.
- **Your user in the `docker` group** (`sudo usermod -aG docker $USER`, then log out and back in),
  so the deploy script runs without `sudo`.

Using another domain? Replace `harshdesai.in` with it in every command below and in `nginx-site.conf`.

## First-time setup

**1. Get the code.**

```bash
sudo mkdir -p /srv && sudo chown $USER:$USER /srv
git clone https://github.com/imdesai00/portfolio /srv/portfolio
```

**2. Build and start the container.**

```bash
/srv/portfolio/deploy/deploy.sh
```

It ends with `Live: portfolio:<commit> on 127.0.0.1:8080`. The container only listens on the
server itself; nothing is public yet.

**3. Put Nginx in front of it.**

```bash
sudo cp /srv/portfolio/deploy/nginx-site.conf /etc/nginx/sites-available/harshdesai.in
sudo ln -sf /etc/nginx/sites-available/harshdesai.in /etc/nginx/sites-enabled/harshdesai.in
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

Check: `http://harshdesai.in` shows the portfolio. If you see "Welcome to nginx!", the default
site is still enabled (`ls /etc/nginx/sites-enabled/`).

**4. Turn on HTTPS.**

```bash
sudo certbot --nginx -d harshdesai.in -d www.harshdesai.in --redirect --hsts -m you@example.com --agree-tos --no-eff-email
sudo certbot renew --dry-run
```

Certbot adds the HTTPS block and the HTTP → HTTPS redirect to the Nginx config, and renews the
certificate automatically. Check: `https://harshdesai.in` loads with a padlock.

## Publishing changes

Push to `main` on GitHub, then on the server:

```bash
/srv/portfolio/deploy/deploy.sh
```

It pulls, builds a new image tagged with the commit, swaps the container (about a second of
downtime) and checks the site answers. If the build fails, the running site is left untouched.
Nginx and Certbot need nothing.

## Rolling back

Every deploy keeps its image, tagged with the short commit hash.

```bash
docker images portfolio
/srv/portfolio/deploy/deploy.sh <tag>
```

Old images are about 50 MB each. Remove ones you no longer need with `docker rmi portfolio:<tag>`.

## When something is wrong

| Symptom | Check |
|---|---|
| Site down, Nginx shows `502 Bad Gateway` | Container not running: `docker ps`, `docker logs portfolio`, then rerun `deploy.sh` |
| "Welcome to nginx!" | Default site still enabled: `ls /etc/nginx/sites-enabled/` |
| Timeout from outside, works with `curl http://localhost` on the server | Firewall: cloud Security List or iptables order |
| Certbot: `Timeout during connect` | Port 80 blocked (as above) |
| Certbot: `NXDOMAIN` / `unauthorized` | DNS does not point at this server yet |
| Build stops with `Killed` | Out of memory: add swap on small (1 GB) servers |

The container restarts on its own after a reboot (`--restart unless-stopped`); Nginx starts at boot.
