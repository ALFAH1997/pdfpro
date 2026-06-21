# 📄 PDFPro Tools — Free Online PDF Tools Website

A complete, modern PDF tools website built with **React + Vite + TypeScript**, styled with pure CSS (no Tailwind conflicts), featuring Google AdSense placeholders, RTL/Arabic support, and 16 PDF tool pages.

---

## 🚀 Features

- **16 PDF Tools** with individual tool pages and drag-and-drop file upload
- **Bilingual Support** — English & Arabic (RTL) with live language toggle
- **Google AdSense Ready** — 5 ad placements with clearly marked placeholder comments
- **Responsive Design** — Desktop, tablet, and mobile optimized
- **Animated Stats** counter with live count-up animation
- **Category Filtering** for the tools grid
- **FAQ Accordion** on each tool page
- **Cookie Banner** with localStorage persistence
- **Back-to-Top** button
- **Announcement Bar**

---

## 📦 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI Framework |
| Vite 7 | Build Tool |
| TypeScript | Type Safety |
| Custom CSS | Styling (no framework dependency) |
| Google Fonts | Inter (EN) + Cairo (AR) |

---

## 🏗️ Project Structure

```
src/
├── App.tsx                  # Root component & routing
├── index.css                # Base reset
├── styles/
│   └── main.css             # Full CSS (variables, layout, components)
└── components/
    ├── Header.tsx           # Sticky header with nav & language toggle
    ├── HeroSection.tsx      # Hero with search bar & quick chips
    ├── AdBanner.tsx         # AdSense placeholder component
    ├── StatsSection.tsx     # Animated statistics
    ├── ToolsGrid.tsx        # 16 tools with category filtering
    ├── ToolIcon.tsx         # Custom SVG icons per tool
    ├── FeaturesSection.tsx  # 3-column features
    ├── HowItWorks.tsx       # 3-step guide
    ├── ToolPage.tsx         # Individual tool page with file upload
    └── Footer.tsx           # Full footer with newsletter
```

---

## 💰 Google AdSense Integration

### Step 1 — Add AdSense Script
In `index.html`, replace the commented block with your Publisher ID:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```

### Step 2 — Replace Ad Placeholders
Open `src/components/AdBanner.tsx` and replace each placeholder comment block with your actual AdSense `<ins>` tags.

### Ad Placement Map

| Location | Type | Size | CSS Class |
|----------|------|------|-----------|
| Below header | Horizontal Leaderboard | 728×90 | `ad-banner` (position="top") |
| Right sidebar | Wide Skyscraper | 160×600 | `ad-banner-sidebar` |
| Every 6 tools | In-Feed | Responsive | `in-feed-ad` |
| Before footer | Horizontal Leaderboard | 728×90 | `ad-banner` (position="bottom") |
| Tool page body | In-Article | Responsive | `in-feed-ad` (in ToolPage) |

---

## 🌍 RTL / Arabic Support

Toggle the language button in the header. The site automatically:
- Switches `dir="rtl"` on `<html>`
- Loads **Cairo** font for Arabic text
- Mirrors all directional CSS (arrows, paddings, flex directions)
- Translates all UI text including tool names and descriptions

---

## 🛠️ Local Development

```bash
npm install
npm run dev
```

## 🏗️ Production Build

```bash
npm run build
```

Output: `dist/index.html` (single-file, self-contained)

---

## 🚀 Deploy to GitHub Pages

1. Install `gh-pages`:
   ```bash
   npm install -D gh-pages
   ```

2. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. Add to `vite.config.ts`:
   ```ts
   base: '/your-repo-name/',
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

---

## 🎨 Color Palette

| Variable | Hex | Usage |
|---------|-----|-------|
| `--primary` | `#2196F3` | Main blue |
| `--secondary` | `#FF5722` | Orange accent |
| `--success` | `#4CAF50` | Success green |
| `--bg` | `#F5F5F5` | Page background |
| `--text` | `#333333` | Body text |

---

## 📋 Available PDF Tools

1. 🔴 PDF to Word
2. 🔵 Word to PDF
3. 🟠 Compress PDF
4. 🟢 Merge PDF
5. 🟣 Split PDF
6. 🟡 Edit PDF
7. 🩷 PDF to JPG
8. 🩵 JPG to PDF
9. ⚫ Protect PDF
10. ⚪ Unlock PDF
11. 🥇 eSign PDF
12. 🔮 Rotate Pages
13. 🟤 Page Numbers
14. 🩹 Watermark PDF
15. 🟧 PDF to PowerPoint
16. 🌲 Excel to PDF

---

## 📄 License

MIT License — Free to use and modify for personal and commercial projects.
