# Thomas Kipkoech Karamai - Website Concept

A sophisticated, editorially-designed frontend website demonstration for Thomas Kipkoech Karamai, associated with Elgeyo Marakwet County.

## Important Notice

This is an **independently developed demonstration concept** and is **not officially authorised** by Thomas Kipkoech Karamai or any political party. All content is pending candidate verification and approval.

## Design Philosophy

This website avoids generic AI-generated patterns and political website templates. Instead, it features:

- **Editorial sophistication** - Inspired by high-quality institutional websites
- **UDA-inspired palette** - Yellow (#F5C400), charcoal (#171717), and warm white (#FAF9F5)
- **Asymmetric layouts** - Each section has a unique composition
- **Refined typography** - Libre Baskerville serif + Inter sans-serif
- **Intentional whitespace** - Generous spacing and visual rhythm
- **Strategic accent color** - Yellow used purposefully, not overwhelmingly

### What This Design Avoids

✗ Purple gradients and AI color schemes  
✗ Excessive rounded cards  
✗ Glassmorphism effects  
✗ Generic three-card layouts  
✗ Repetitive section patterns  
✗ Oversized meaningless headings  
✗ Fake statistics and counters  
✗ Generic political graphics  

## Technology Stack

- **React 19.3.1** - UI library
- **TypeScript 7.0.2** - Type safety
- **Vite 8.4.1** - Build tool and dev server
- **Tailwind CSS 4.3.5** - Utility-first styling with custom theme
- **Framer Motion 15.0.1** - Purposeful animations
- **React Router DOM 7.18.7** - Client-side routing
- **Lucide React 1.88.0** - Icon system

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx       # Refined navigation with active states
│   ├── Footer.tsx       # Editorial footer with legal notice
│   ├── Hero.tsx         # Dual-variant hero (homepage + inner pages)
│   ├── SectionHeading.tsx  # Consistent section headers
│   ├── PolicyCard.tsx   # Policy area cards
│   ├── NewsCard.tsx     # News article cards
│   └── Timeline.tsx     # Linear timeline component
│
├── pages/               # Page components
│   ├── Home.tsx         # Editorial homepage with asymmetric grid
│   ├── Biography.tsx    # Split-layout biography
│   ├── PublicRecord.tsx # Timeline-based public record
│   ├── PolicyPositions.tsx # Policy framework grid
│   ├── News.tsx         # News listing + photo gallery
│   └── Contact.tsx      # Side-by-side contact layout
│
├── data/                # Structured content
│   ├── candidate.ts     # Candidate information
│   ├── biography.ts     # Biographical data
│   ├── publicRecord.ts  # Timeline events
│   ├── policies.ts      # Policy categories
│   └── news.ts          # News items
│
├── App.tsx              # Main app with routing
├── main.tsx             # Entry point
└── index.css            # Global styles and custom theme
```

## Design System

### Color Palette

```css
UDA Yellow:    #F5C400  /* Strategic accent */
Deep Charcoal: #171717  /* Primary dark */
Warm White:    #FAF9F5  /* Background */
Soft Grey:     #E9E7E1  /* Borders */
Dark Text:     #242424  /* Body text */
Muted Gold:    #C6A34A  /* Subtle accent */
```

### Typography

- **Display & Headings:** Libre Baskerville (serif, weight 700)
- **Body Text:** Inter (sans-serif, weights 300-800)
- **Tracking:** Tight on headings (-0.02em), wide on labels (0.1-0.15em)
- **Line Height:** 1.1 for headings, 1.6-1.75 for body

### Layout Principles

- **Editorial Grid:** 12-column grid system for asymmetric layouts
- **Whitespace:** Generous padding and section spacing
- **Alignment:** Strong horizontal alignment throughout
- **Responsive:** Mobile-first approach with deliberate breakpoints

## Website Sections

### 1. Home Page
- Asymmetric hero with portrait placeholder
- Editorial split introduction
- Featured sections in varied layouts (not uniform cards)
- Side-by-side professional background
- Important notice banner
- Call-to-action section

### 2. Biography
- Status notice banner with verification guidance
- Editorial two-column layout (labels + content)
- Verification status indicators
- Sources section with external links
- Clear attribution for verified information

### 3. Public Record
- Linear timeline with year badges
- Verification status on each entry
- Documentation notes section
- Sources and verification explanation

### 4. Policy Positions
- Status notice about pending content
- Grid of policy category cards
- Modal detail views
- Context section explaining categories
- Clear "pending approval" labels

### 5. News & Media
- Status notice distinguishing real from placeholder content
- News article cards with category badges
- Photo gallery grid with placeholders
- Photography note explaining placeholder status

### 6. Contact
- Status notice about pending verification
- Side-by-side layout (info + form)
- Contact information placeholders
- Social media links (pending)
- Demonstration-only form with clear notice

## Content Guidelines

### Verified Information
✓ Thomas Kipkoech Karamai name  
✓ Elgeyo Marakwet County association  
✓ Economics degree from Strathmore University (The Star, June 2021)  
✓ Gubernatorial aspirant identification (The Star, June 2021)  

### Pending Verification
⏳ Specific employment dates  
⏳ Employer names and departments  
⏳ Contact information  
⏳ Social media handles  
⏳ Policy positions  
⏳ Official photography  

### Strictly Prohibited
✗ Fabricated testimonials or endorsements  
✗ Invented statistics or achievements  
✗ Fake campaign promises  
✗ Made-up news articles  
✗ AI-generated candidate portraits  

## Running the Project

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Opens at: **http://localhost:5173**

### Production Build
```bash
npm run build
```
Output: `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## Responsive Breakpoints

- **Mobile:** 360px - 767px
- **Tablet:** 768px - 1023px
- **Desktop:** 1024px - 1439px
- **Large Desktop:** 1440px+

No horizontal overflow at any breakpoint.

## Accessibility

- Semantic HTML5 structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Sufficient color contrast (WCAG AA)
- Touch targets minimum 44x44px
- Descriptive alt text on images

## SEO

- Page-specific title and meta tags
- Open Graph metadata
- Semantic heading hierarchy (h1 → h6)
- Descriptive image alt attributes
- Clean URL structure

## Branding Notice

**Color Palette:** The yellow/black/white palette is inspired by publicly available UDA party branding for visual reference only. This does not constitute official party endorsement or affiliation.

**Logo:** No party logos or official campaign marks are included. All branding elements are placeholder-ready.

**Authorization:** The website explicitly disclaims official affiliation in the footer and throughout the site until formal authorization is obtained.

## Assets Required

To complete this website with official content:

### Photography
1. Official portrait photograph (high resolution)
2. Event and community engagement photos
3. Elgeyo Marakwet County landscape imagery
4. Professional headshots for team members (if applicable)

### Content
1. Verified contact information (email, phone, office)
2. Official social media handles
3. Confirmed biographical details with dates
4. Approved policy positions
5. Official statements and press releases

### Verification
1. Employment history confirmation
2. Educational credential verification
3. Public service record dates
4. Media appearance details

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## Performance

```
Build Size:
- HTML: 0.78 kB (gzipped: 0.39 kB)
- CSS: 32.91 kB (gzipped: 6.57 kB)
- JavaScript: 1,362.98 kB (gzipped: 367.63 kB)

Build Time: ~20 seconds
Dev Server: ~1.8 seconds startup
```

## Deployment

This static website can be deployed to:

- **Netlify** (recommended) - Drag & drop `dist/` folder
- **Vercel** - Connect Git repository
- **GitHub Pages** - Push `dist/` to gh-pages branch
- **AWS S3 + CloudFront** - Upload to S3 bucket
- Any static hosting service

## Development Notes

### Key Design Decisions

1. **No Generic Patterns:** Each page section has unique layout composition
2. **Strategic Yellow:** Used as accent, not overwhelming background
3. **Editorial Typography:** Serif for authority, sans-serif for readability
4. **Asymmetric Grids:** 12-column system allows flexible layouts
5. **Verification System:** Clear visual indicators throughout

### Component Architecture

- Components are purposefully designed, not generic
- Each component has specific use case
- Variants handle different contexts (homepage vs inner page)
- Motion is purposeful, not excessive

### Content Management

All content in `src/data/` files for easy updates:
- `candidate.ts` - Basic information
- `biography.ts` - Educational and professional background
- `publicRecord.ts` - Timeline events
- `policies.ts` - Policy categories
- `news.ts` - News and media items

## Legal & Compliance

### Independent Concept
This website is an independent demonstration concept. It is not:
- An official campaign website
- Endorsed by any political party
- Authorised by the candidate (pending approval)

### Content Accuracy
All historical information is cited with sources. Unverified details are clearly marked as "Awaiting confirmation."

### Visual Identity
The color palette references publicly available political branding for demonstration purposes only. This does not imply official affiliation or endorsement.

## Next Steps

1. **Present to Candidate:** Review all pages and design approach
2. **Obtain Authorization:** Get formal approval to proceed
3. **Collect Assets:** Gather official photography and content
4. **Verify Information:** Confirm biographical and professional details
5. **Update Content:** Replace placeholders with verified information
6. **Deploy:** Launch on production hosting

## Contact

For inquiries about this website concept, pending official contact information approval.

---

**Disclaimer:** This is an independent concept demonstration. Not officially affiliated with or authorised by Thomas Kipkoech Karamai or any political party until formal approval is obtained. The color palette used is inspired by public political branding and does not constitute an endorsement.

**Website Status:** ✅ Complete and Ready for Review  
**Current Version:** Development Preview  
**Last Updated:** December 2024
