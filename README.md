<div align="center">

  # 🌴 HH GOA 2026 — Image ID Generator 🎟️

  <p align="center">
    <strong>The Official High-Vibe Badge & Poster Generator for Hacker House Goa 2026</strong>
  </p>

  <p align="center">
    <a href="#-features">Features</a> •
    <a href="#-poster-themes">Poster Themes</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-project-structure">Project Structure</a>
  </p>

  ---
</div>

## 🚀 Overview

**HH GOA 2026 Image ID Generator** is an interactive, browser-based generator built for **Hacker House Goa 2026** (Oct 28–31, 2026). It allows 500+ elite builders to generate, customize, preview, and download high-resolution personalized digital ID cards & posters for social media (#FRAMEINGOA).

Built with **Next.js 16 (App Router)**, **TypeScript**, and **HTML5 Canvas**, it delivers pixel-perfect rendering, instant live draft previews, custom image positioning (zoom, rotate, offset), auto-assigned Builder IDs, and high-speed PNG export.

---

## ✨ Features

- 📸 **Custom Photo Upload & Alignment**: Upload any photo with interactive zoom slider, 360° rotation, and X/Y offset controls.
- 🎨 **4 Unique Poster Themes**: Choose between Classic Polaroid, Action Hackathon Mode, 8-Bit Pixel Arcade, and Retro Sunset Vibes.
- 📐 **Pixel-Perfect Canvas Export**: Custom HTML5 Canvas rendering engine with support for curved masks (`roundRect`), baseline text alignment, and dynamic cover overlays.
- 🆔 **Auto-Generated Builder ID**: Unique `HHG26-XXXX` builder ID generator with optional one-click regeneration.
- ⚡ **Instant Live Draft Preview**: Real-time live overlay matching the exported output 1:1.
- 💬 **Custom Quotes & X Handle Support**: Add custom meme/coding quotes and Twitter handle to your badge.
- 🏎️ **Minimal HH GOA Loading Screen**: Clean, responsive loading animation tuned to `#FRAMEINGOA` brand colors (`#0b6839`, `#fee101`, `#ff0080`).

---

## 🖼️ Poster Themes

| Theme | Vibe | Features |
| :--- | :--- | :--- |
| **GOA BUILDER** | *Chill Goa Energy* | Classic Polaroid frame, header Builder ID, brown typography |
| **GAME ON** | *Full Hackathon Mode* | Action-focused layout, high contrast polaroid frame |
| **PIXEL ARCADE** | *Retro 8-Bit Mode* | Curved arcade frame (50px radius), pixelated 8-bit aesthetic |
| **SUNSET VIBE** | *Golden Hour Vibe* | Rounded polaroid (55px radius), yellow pill badges, custom meme quotes |

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Canvas Engine**: Native HTML5 Canvas 2D Context API (`roundRect`, aspect-fill cropping)
- **Deployment**: Ready for [Vercel](https://vercel.com/) / Netlify

---

## 📦 Getting Started

### Prerequisites

- **Node.js**: `v18.x` or higher
- **npm**: `v9.x` or higher

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Prathamwadiyar/HHGoa_ID-Card.git
   cd HHGoa_ID-Card
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 🏗️ Building for Production

To build the optimized production bundle:

```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```text
HHGoa_ID-Card/
├── public/                     # Static poster background assets
│   ├── hhgoa-poster-1.png     # Goa Builder poster asset
│   ├── hhgoa-poster-2.png     # Game On poster asset
│   ├── hhgoa-poster-3.png     # Pixel Arcade poster asset
│   └── hhgoa-poster-4.png     # Sunset Vibe poster asset
├── src/
│   ├── app/
│   │   ├── globals.css        # Global CSS & Tailwind setup
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Main application page
│   └── components/
│       ├── ImageIdGenerator.tsx # Main canvas engine & control panel
│       └── HypeLoadingAdvert.tsx # Minimal HH GOA loading transition
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check out the [issues page](https://github.com/Prathamwadiyar/HHGoa_ID-Card/issues).

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

<div align="center">
  <sub>Built with ❤️ for <strong>Hacker House Goa 2026</strong> · #FRAMEINGOA</sub>
</div>
