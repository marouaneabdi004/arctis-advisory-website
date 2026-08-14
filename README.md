# 🏛️ Arctis Advisory — Modern Corporate Website

An elegant, high-performance website for **Arctis Advisory**, an M&A and financial advisory firm. Built with [Next.js 15](https://nextjs.org), [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org), and [Tailwind CSS](https://tailwindcss.com).

---

## ✨ Features

- **Modern & Premium Design**: Dark theme aesthetic with smooth animations, custom gradients, and luxury financial branding.
- **Client & Transaction Portfolio**: Showcasing key financial operations, advisory services, and sector focus.
- **Responsive Layout**: Fully optimized across desktop, tablet, and mobile devices.
- **SEO Ready**: Configured with metadata, OpenGraph cards, and semantic HTML structure.
- **Performance Optimized**: Fast page load times powered by Next.js App Router and Server Components.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI & Styling**: React 19, Tailwind CSS, Lucide Icons
- **Language**: TypeScript
- **Deployment**: Vercel / Netlify / Any Node.js host

---

## 🚀 Quick Start Guide

### 1. Prerequisites

Ensure you have Node.js 18.x or later installed:
```bash
node -v
```

### 2. Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/arctis-advisory-website.git
cd arctis-advisory-website
npm install
```

### 3. Environment Setup

Copy `.env.example` to create your local environment file:

```bash
cp .env.example .env.local
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 5. Build for Production

```bash
npm run build
npm run start
```

---

## 📤 How to Post / Push to GitHub

If you are uploading this project to GitHub for the first time, follow these simple steps:

### Option A: Using GitHub Web + Git Terminal

1. Go to [GitHub New Repository](https://github.com/new).
2. Name your repository (e.g. `arctis-advisory-website`) and click **Create repository**. *(Do NOT check "Initialize with a README")*.
3. Open your terminal in this project folder and run:

```bash
git add .
git commit -m "feat: initial commit for Arctis Advisory website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/arctis-advisory-website.git
git push -u origin main
```

### Option B: Using GitHub CLI (`gh`)

If you have GitHub CLI installed, you can create and push in one command:

```bash
git add .
git commit -m "feat: initial commit for Arctis Advisory website"
gh repo create arctis-advisory-website --public --source=. --remote=origin --push
```

---

## 📂 Project Structure

```
arctis-advisory-website/
├── app/                  # Next.js App Router pages & layouts
│   ├── layout.tsx        # Root layout & font configurations
│   ├── page.tsx          # Homepage
│   ├── nos-clients/      # Clients & Case Studies page
│   └── globals.css       # Global styles & Tailwind directives
├── components/           # Reusable UI components (Navbar, Footer, Hero, Cards...)
├── public/               # Static assets & images
├── .env.example          # Sample environment variables file
├── .gitignore            # Git exclusion rules
├── package.json          # Dependencies & npm scripts
└── tsconfig.json         # TypeScript configuration
```

---

## 📄 License

This project is proprietary and confidential to Arctis Advisory. All rights reserved.
