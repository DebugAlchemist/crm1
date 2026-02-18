# Deployment Guide (Render)

This guide will show you how to deploy your Full Stack CRM to **Render** (easiest option).

## Prerequisites
1.  **GitHub Account**: You need to upload your code to GitHub.
2.  **Render Account**: Create a free account at [render.com](https://render.com).

---

## Step 1: Push to GitHub
1.  Initialize a git repo (if not already done):
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a **New Repository** on GitHub.
3.  Follow the instructions to push your code:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git branch -M main
    git push -u origin main
    ```

---

## Step 2: Deploy on Render
1.  Go to your **Render Dashboard**.
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub account and select your repository.
4.  Configure the service:
    *   **Name**: `antigravity-crm` (or whatever you want)
    *   **Region**: Closest to you (e.g., Singapore)
    *   **Branch**: `main`
    *   **Root Directory**: `.` (leave blank)
    *   **Runtime**: `Node`
    *   **Build Command**: `npm run build`
    *   **Start Command**: `npm run start`
    *   **Plan**: `Free`

5.  **Environment Variables** (Click "Advanced"):
    Add the following variables:
    *   `NODE_ENV`: `production`
    *   `JWT_SECRET`: `some_super_secret_random_string`
    *   `DATABASE_URL`: `file:./data/dev.db` (See note below!)

6.  Click **Create Web Service**.

---

## ⚠️ Important Note on Database (SQLite)
Since we are using **SQLite** (a file), and Render's free tier starts fresh on every deploy, **your data will reset every time you redeploy**.

To fix this on Render, you have two options:
1.  **Add a Disk** (Paid): Go to "Disks" tab in Render service, add a disk at `/opt/render/project/src/server/prisma`, and point SQLite there.
2.  **Use PostgreSQL** (Recommended): 
    *   Create a "New PostgreSQL" database on Render.
    *   Copy the `Internal Database URL`.
    *   Update your `server/prisma/schema.prisma` provider to `postgresql`.
    *   Set `DATABASE_URL` in environment variables to the Postgres URL.
    *   This keeps data safe forever!

---

## Troubleshooting
*   If the build fails, check the "Logs" tab in Render.
*   Ensure `npm run build` runs locally without errors before pushing.
