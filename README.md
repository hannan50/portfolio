# Syed Hannan Shah — Portfolio

Cinematic personal portfolio for **Syed Hannan Shah**, Frontend Engineer, Web Developer and Project Manager.

Built with **Next.js 15** (static export), **Tailwind CSS v4**, **GSAP** and **Lenis**.
Inspired by the layout and motion style of `5araang/Nextjs-cinematic-portfolio`, rebuilt as a lightweight static site with personal content from my resume.

## Features

- Dark cinematic hero with animated name and generated background art
- About section with bio, skills from resume, core strengths
- Experience and education timeline
- 5 real-world project cards with tech stack, details and a **Demo** button
- Contact section with email, phone, location, GitHub and a validated contact form (opens mail client)
- Fully responsive for desktop and mobile
- No backend or database needed. Exports to plain HTML, CSS and JS.

## Project structure

```
portfolio/
├── .github/workflows/deploy.yml   # GitHub Pages build and deploy
├── nginx.conf                     # nginx config used in Docker
├── Dockerfile                     # multi-stage build → nginx image
├── public/                        # hero image, favicon
├── src/
│   ├── app/                       # layout, page, global styles, 404
│   ├── components/                # Navbar, Hero, About, Experience, Projects, Contact, Footer
│   └── data/portfolio.js          # all personal content in one place
└── next.config.mjs                # output: "export" (static site)
```

## 1. Run locally with Node.js

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site generated in ./out
```

## 2. Run with Docker on Ubuntu

Install Docker:

```bash
sudo apt update
sudo apt install -y docker.io
sudo systemctl enable --now docker
docker --version
sudo systemctl status docker
```

Optional: use Docker without `sudo`

```bash
sudo usermod -aG docker $USER
newgrp docker
```

Build the image and run the container:

```bash
docker build -t portfolio .
docker run -d --name portfolio -p 8080:80 portfolio
docker ps
docker images
```

Open **http://localhost:8080** in a browser.

Useful Docker commands:

```bash
docker logs portfolio        # view nginx access logs
docker stats portfolio       # live CPU / memory / network usage
docker stop portfolio        # stop the container
docker rm portfolio          # remove the container
```

## 3. Push the code with Git

```bash
git init
git add .
git commit -m "Initial commit: personal portfolio with Docker setup"
git branch -M main
git remote add origin https://github.com/hannan50/portfolio.git
git push -u origin main
```

## 4. GitHub Pages

The workflow `.github/workflows/deploy.yml` builds the site with
`NEXT_PUBLIC_BASE_PATH=/portfolio` and deploys `./out` to GitHub Pages on
every push to `main`.

Repository: <https://github.com/hannan50/portfolio>

Live site: <https://hannan50.github.io/portfolio/>

To enable Pages: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Credits

Design direction and motion inspiration from
[5araang/Nextjs-cinematic-portfolio](https://github.com/5araang/Nextjs-cinematic-portfolio).
All content, data and project details belong to Syed Hannan Shah.
