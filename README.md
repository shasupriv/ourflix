# OurFlix 🎬 - Romantic Netflix-style Birthday Surprise Site

OurFlix is a premium, Netflix-inspired romantic birthday surprise website built with React, Vite, Tailwind CSS, and Framer Motion. It acts as an interactive media stream of your relationship memories, custom games, love letters, and surprise videos.

---

## 🚀 Quick Start Guide

### 1. Installation
Clone or navigate to the directory and run:
```bash
npm install
```

### 2. Copy Ignored Large Media Assets
Due to GitHub's **100MB file size limit**, the largest video files are git-ignored. You must copy these files manually to the `/public/` directory before building or running the project:
* **`harinii.mp4`** -> Copy to `/public/harinii.mp4`
* **`child in her.mp4`** -> Copy to `/public/child_in_her.mp4`
* **`memory 1.mp4`** -> Copy to `/public/memory_1.mp4`

All other assets (photos, startup sound, surprise video, cards shuffle folder, and puzzle picture) are pre-loaded and tracked.

### 3. Local Development
To launch the hot-reloading development server locally:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Production Build
To compile the site into optimized production static files:
```bash
npm run build
```

---

## 🛠️ Main Features & Customizations

* **Lock Screen**: Guarded access using the code `love` (configured in `src/config.js`).
* **Netflix Intro**: Interactive Netflix TUDUM logo animation synchronized with the `netflix-sound.mp3` sound clip.
* **Hero Carousel**: Plays slides using your photos (`2.jpeg`, `5.jpeg`, `3.jpeg`).
* **Interactive Games**:
  - **Love Quiz**: Customized questions. If the score is 5+, it displays "i love you the hariinii". If below 4, it shows "try again hariniii!!".
  - **Memory Cards**: Match pairs of couple photos shuffled from `/shuffle` directory.
  - **Photo Puzzle**: Reassemble a scrambled 3x3 grid of `puzzle.jpg`.
* **Memory Gallery**: Chronological slideshow from `memories/` folder. It plays `happy-birthday.mp3` on loop. If you reach the last photo (32nd), a beautiful birthday popup appears with floating balloons, fireworks, and scrolling text: *"Happiest Birthday Haniee"*.
* **Reasons I Love You**: 100 heartfelt flip cards. You can mark up to 3 cards as favorites. Adding a 4th favorite automatically removes the oldest one.
* **Special Videos**: Features cinematic players for `Define her`, `surprise by her`, and `child in her` videos.
* **Love Letters**: Interactive 3D cards displaying the two main letters.

---

## ⚡ Deployment Guide

### Netlify & Vercel
1. Since we use `react-router-dom` for client-side routing, single page application redirects are required.
   - For **Netlify**, a `public/_redirects` file is pre-configured.
   - For **Vercel**, a Vercel configuration redirects route can be configured.
2. Push your code to GitHub.
3. Link your repository to Netlify or Vercel for automatic deployment.
4. **IMPORTANT**: Make sure to upload the git-ignored large video files (`harinii.mp4`, `child_in_her.mp4`, `memory_1.mp4`) directly to the deployment root under the `/public/` path (or host them on an external CDN like Google Drive/Cloud Storage and update links in `videos.json` / `Home.jsx` if needed).
