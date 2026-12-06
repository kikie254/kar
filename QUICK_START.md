# 🚀 QUICK START GUIDE

## Thomas Kipkoech Karamai Website

---

## ⚡ View the Website Now

The development server is currently running!

**Open in your browser:**
```
http://localhost:5173
```

---

## 📱 Navigate the Site

### Six Pages Available:

1. **Home** (`/`) - Main landing page
2. **Biography** (`/biography`) - Educational and professional background
3. **Public Record** (`/public-record`) - Timeline of experience
4. **Policy Positions** (`/policy-positions`) - Policy framework categories
5. **News & Media** (`/news`) - News articles and media gallery
6. **Contact** (`/contact`) - Contact information and form

---

## 🛠 Basic Commands

### View the Website
```bash
# If server is not running, start it:
npm run dev

# Then open: http://localhost:5173
```

### Stop the Server
```
Press Ctrl+C in the terminal
```

### Build for Production
```bash
npm run build
```
Creates optimized files in `dist/` folder

### Preview Production Build
```bash
npm run preview
```

---

## 📝 Update Content

All content is in easy-to-edit TypeScript files:

### Candidate Information
```typescript
// File: src/data/candidate.ts
export const candidateData = {
  name: "Thomas Kipkoech Karamai",
  county: "Elgeyo Marakwet",
  // ... update here
}
```

### Biography
```typescript
// File: src/data/biography.ts
export const biographyData = [
  {
    title: "Education",
    content: "...",
    // ... update here
  }
]
```

### News Items
```typescript
// File: src/data/news.ts
export const newsData = [
  {
    title: "News Title",
    excerpt: "...",
    // ... update here
  }
]
```

### Policy Areas
```typescript
// File: src/data/policies.ts
export const policyData = [
  {
    title: "Agriculture",
    description: "...",
    // ... update here
  }
]
```

### Timeline Events
```typescript
// File: src/data/publicRecord.ts
export const publicRecordData = [
  {
    year: "2021",
    title: "Event",
    // ... update here
  }
]
```

---

## 🎨 Customize Design

### Colors
Edit `src/index.css`:

```css
@theme {
  --color-forest-green: #173D2E;  /* Change here */
  --color-dark-green: #102C22;
  --color-warm-ivory: #F5F2E9;
  --color-muted-gold: #C8AD70;
  --color-charcoal: #252A26;
}
```

### Fonts
Edit `src/index.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=YourFont&display=swap');

@theme {
  --font-family-serif: 'Your Font', serif;
  --font-family-sans: 'Your Font', sans-serif;
}
```

---

## 📸 Add Images

### Step 1: Add Image File
Place your image in the `public/` folder:
```
public/
  candidate-photo.jpg
  event-photo.jpg
```

### Step 2: Use in Code
Reference the image in your components:

```tsx
<img src="/candidate-photo.jpg" alt="Description" />
```

---

## 🌐 Deploy the Website

### Option 1: Netlify (Recommended)
1. Build the site: `npm run build`
2. Drag the `dist/` folder to netlify.com/drop
3. Done! You have a live URL

### Option 2: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow prompts
4. Done!

### Option 3: GitHub Pages
1. Build: `npm run build`
2. Push `dist/` contents to `gh-pages` branch
3. Enable GitHub Pages in repo settings

---

## ❓ Troubleshooting

### Server won't start?
```bash
# Reinstall dependencies
npm install

# Try again
npm run dev
```

### Build errors?
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port 5173 in use?
```bash
# Vite will automatically use next available port
# Or specify a different port:
npm run dev -- --port 3000
```

---

## 📚 More Information

- **Full Documentation:** See `README.md`
- **Project Summary:** See `PROJECT_SUMMARY.md`
- **Complete Report:** See `FINAL_REPORT.md`

---

## ✅ Quick Checklist

Before presenting to client:

- [ ] Website loads at http://localhost:5173
- [ ] All 6 pages are accessible
- [ ] Navigation works (click through all links)
- [ ] Mobile menu works (resize browser window)
- [ ] No console errors (press F12 to check)
- [ ] Content is accurate and professional
- [ ] Disclaimers are visible

---

## 🎯 Ready to Present!

Your website is running and ready to show.

**URL:** http://localhost:5173

Navigate through each page and showcase the design, functionality, and content structure.

---

**Need Help?**
- Check the documentation files
- Review the source code comments
- All code is well-structured and commented

**Have feedback?**
- Content updates: Edit files in `src/data/`
- Design changes: Edit `src/index.css`
- Structure changes: Edit component files in `src/components/` and `src/pages/`

---

**Website Status:** ✅ Running and Ready
**Documentation:** ✅ Complete
**Next Step:** Open http://localhost:5173 in your browser!
