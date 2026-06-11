# Deployment Guide

> **Before you start:** Replace `your.subdomain.com` everywhere in this document with your actual subdomain (e.g. `codading.yourdomain.com`).

**Stack:** Next.js static export → `out/` folder → nginx on Ubuntu/Debian VPS → HTTPS via certbot

---

## Prerequisites

Confirm all of the following before proceeding:

- [ ] VPS is running and you have SSH access (`ssh user@your-vps-ip`)
- [ ] DNS A record for `your.subdomain.com` points to your VPS IP address
- [ ] nginx is installed on VPS — verify: `nginx -v`
- [ ] certbot is installed on VPS — verify: `certbot --version`
- [ ] Node.js and npm are installed locally — verify: `node -v && npm -v`

---

## Section 1 — One-time VPS setup

Run these steps once. Skip entirely on subsequent deploys.

### 1.1 Create the web root directory

SSH into your VPS, then run:

```bash
sudo mkdir -p /var/www/codading-company
sudo chown -R www-data:www-data /var/www/codading-company
sudo chmod -R 755 /var/www/codading-company
```

### 1.2 Create the nginx server block

```bash
sudo nano /etc/nginx/sites-available/codading-company
```

Paste the following (replace `your.subdomain.com`):

```nginx
server {
    listen 80;
    server_name your.subdomain.com;

    root /var/www/codading-company;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }
}
```

Save and exit: `Ctrl+O` → `Enter` → `Ctrl+X`

### 1.3 Enable the site and test nginx

```bash
sudo ln -s /etc/nginx/sites-available/codading-company /etc/nginx/sites-enabled/
sudo nginx -t
```

Expected output from `nginx -t`:
```
nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

If the test passes, reload nginx:

```bash
sudo systemctl reload nginx
```

### 1.4 Get HTTPS certificate with certbot

```bash
sudo certbot --nginx -d your.subdomain.com
```

Follow the prompts. certbot will automatically rewrite your nginx config to redirect HTTP → HTTPS and add the SSL certificate.

After certbot finishes, verify:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

### 1.5 Verify the site loads

Open `https://your.subdomain.com` in a browser. You should see a blank page or nginx default — the web root is empty until you upload files in Section 2.

---

## Section 2 — Recurring deploy workflow

Run these steps every time you make changes and want to redeploy.

### 2.1 Build the site locally

From the project root on your local machine:

```bash
npm run build
```

This produces the `out/` folder containing all static files. The build takes ~10–15 seconds.

Verify the build succeeded — `out/index.html` should exist:

```powershell
# Windows PowerShell
Test-Path out/index.html
# Expected: True
```

### 2.2 Connect to your VPS in FileZilla

1. Open FileZilla
2. Go to **File → Site Manager** (or press `Ctrl+S`)
3. Click **New Site** and configure:
   - **Protocol:** SFTP – SSH File Transfer Protocol
   - **Host:** your VPS IP address
   - **Port:** 22
   - **Logon Type:** Normal
   - **User:** your SSH username (e.g. `ubuntu` or `root`)
   - **Password:** your SSH password (or leave blank if using key — set up key auth in Edit → Settings → SFTP)
4. Click **Connect**

FileZilla opens with two panels: **Local site** (your machine) on the left, **Remote site** (VPS) on the right.

### 2.3 Navigate to the right directories

**Remote panel (right side):**
Navigate to `/var/www/codading-company`

**Local panel (left side):**
Navigate to your project folder, then into the `out/` directory
(e.g. `D:\Codading Repo\codading-company\out`)

### 2.4 Delete old files from the server

In the **remote panel**:
1. Click on any file to focus the panel
2. Press `Ctrl+A` to select all files and folders
3. Right-click → **Delete**
4. Confirm deletion

This clears the old deploy so stale files don't linger.

### 2.5 Upload the new build

In the **local panel** (`out/` directory):
1. Press `Ctrl+A` to select all files and folders
2. Right-click → **Upload**

Wait for all transfers to complete (watch the transfer queue at the bottom — it should reach 0).

### 2.6 Verify the deployment

Open `https://your.subdomain.com` in your browser (hard-refresh with `Ctrl+Shift+R` to bypass cache).

The updated site should be live immediately — nginx serves the files directly with no restart required.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| `nginx -t` fails after certbot | Run `sudo nginx -t` and read the error — usually a duplicate `server_name` |
| Site shows nginx default page | Check `/etc/nginx/sites-enabled/` — make sure the symlink exists |
| FileZilla can't connect | Confirm port 22 is open: `sudo ufw allow 22` on VPS |
| Old content still showing | Hard-refresh (`Ctrl+Shift+R`) or clear browser cache |
| 404 on all pages | Check `root` path in nginx config matches `/var/www/codading-company` exactly |
