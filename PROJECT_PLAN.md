# I Am The Predictor - Website Project Plan

## Overview
A futuristic, modern sports predictions website for **I Am The Predictor** (iamthepredictor.com). The site showcases advanced sports analytics and predictions with a high-tech, data-driven aesthetic.

---

## Brand Details
- **Brand Name:** I Am The Predictor
- **Domain:** iamthepredictor.com
- **Logo:** Will be provided in the project folder (use this for the nav bar and favicon)
- **Tagline suggestion:** "Data-Driven Sports Predictions" or "The Future of Sports Predictions" (adjust as needed)

---

## Theme & Design

### Color Palette
- **Background:** Near-black / very dark navy (`#0a0a0f` or `#0d1117`)
- **Primary Accent:** Electric blue (`#00d4ff` or `#00f0ff`)
- **Secondary Accent:** Purple (`#8b5cf6`) or magenta (`#f0abfc`)
- **Text Primary:** White (`#ffffff`)
- **Text Secondary:** Gray (`#a1a1aa` or `#71717a`)

### Design Vibe
- Futuristic, sci-fi dashboard aesthetic
- Clean and modern
- Data-driven / analytics feel
- High-tech, premium look

### Fancy Effects (Include All)
1. **Animated stats/numbers counting up** - Use on the landing page for stats like win rate, picks made, etc.
2. **Glowing/neon effects** - Apply to buttons, borders, cards, and key UI elements (electric blue glow)
3. **Subtle particle effects or floating shapes** - In the hero section background (subtle, not distracting)
4. **Smooth scroll animations** - Elements fade/slide in as user scrolls down the page

---

## Site Structure

### Navigation
- Top navigation bar with logo on the left, links on the right
- Links: Home, Blog, Videos, Premium Picks, Contact
- Collapses to hamburger menu on mobile
- Nav bar should have a subtle glow or border effect matching the theme

### Pages

#### 1. Home (Landing Page)
**Hero Section:**
- Large headline (e.g., "I Am The Predictor")
- Subheadline (e.g., "Data-Driven Sports Predictions Powered by Modern Analytics")
- Call-to-action button with glow effect (e.g., "View My Picks" or "Join the Movement")
- Particle effect or floating geometric shapes in background
- Optional: subtle animated grid or data visualization in background

**Stats Section:**
- Animated counting numbers showing key stats
- Examples: "85% Win Rate" / "500+ Picks Made" / "10K+ Followers"
- These numbers should animate/count up when scrolled into view
- Use placeholder numbers that can be easily updated

**About/What I Do Section:**
- Brief explanation of what "I Am The Predictor" offers
- Emphasize: modern stats, data-driven approach, analytics
- Scroll animation: fade in when visible

**Social Proof / Featured Section (optional):**
- Testimonials or "As seen on" if applicable
- Or recent winning picks showcase

**Call-to-Action Section:**
- Push toward Premium Picks membership
- Glowing button linking to Premium Picks page

**Footer:**
- Social media links (YouTube, Twitter/X, Instagram, etc.)
- Copyright
- Quick nav links

#### 2. Blog Page
- Grid or list of article cards
- Each card shows: title, excerpt, date, optional thumbnail
- Cards should have hover effects (glow, lift, or scale)
- Clicking a card goes to the full article

**Individual Article Pages:**
- Articles stored as markdown files in a `/content/blog/` or `/posts/` folder
- Clean reading layout
- Date and title at top
- Easy to add new articles by adding new .md files

#### 3. Videos Page
- Grid of video cards/thumbnails
- Each links to or embeds YouTube videos
- YouTube channel link prominently displayed
- Cards have hover effects matching the theme

#### 4. Premium Picks Page
**Hero/Header:**
- Headline: "Get Premium Picks" or "Join the Inner Circle"
- Subheadline explaining the value

**Benefits Section:**
- List what members get, for example:
  - Daily premium picks
  - Detailed analysis and reasoning
  - Early access to predictions
  - Exclusive Discord access (if applicable)
  - Track record transparency
- Use icons or cards with glow effects

**Pricing/CTA Section:**
- Explain membership tiers if multiple (or single tier)
- Large glowing call-to-action button: "Become a Member"
- Button links to Buy Me a Coffee membership page (URL placeholder for now: `https://buymeacoffee.com/iamthepredictor`)

**Social Proof (optional):**
- Testimonials from members
- Recent wins or track record stats

#### 5. Contact Page
- Simple contact form (name, email, message)
- Or just display email/social links
- Keep it clean and minimal

---

## Technical Notes

### Framework
- Next.js with App Router
- Tailwind CSS for styling

### Blog System
- Markdown files for blog posts
- Store in `/content/blog/` or `/posts/` folder
- Use gray-matter for frontmatter parsing
- Use next-mdx-remote or similar for rendering

### Animations
- Use Framer Motion for scroll animations and effects
- Intersection Observer for triggering animations on scroll
- CSS animations for glowing effects

### Responsive Design
- Mobile-first approach
- Hamburger menu on mobile
- All sections stack nicely on smaller screens

---

## Placeholder Content Needed
Claude Code should create placeholder content for:
- 2-3 sample blog posts (markdown files)
- Sample stats numbers (win rate, picks count, etc.)
- Sample video entries (use placeholder YouTube URLs)
- Hero section copy
- About section copy
- Premium Picks benefits copy

---

## Files to Expect in Folder
- Logo file (will be added by user) - use as navbar logo and favicon
- This PROJECT_PLAN.md file

---

## Summary for Claude Code

Build a Next.js website for "I Am The Predictor" (iamthepredictor.com) - a sports predictions brand. The design should be dark and futuristic with electric blue and purple accents, featuring glowing effects, particle backgrounds, animated counting stats, and smooth scroll animations. 

Pages needed:
1. Landing page (hero, stats, about, CTA)
2. Blog (list + individual article pages from markdown)
3. Videos (YouTube embeds/links)
4. Premium Picks (membership benefits + link to Buy Me a Coffee)
5. Contact

Use the logo file in the project folder for branding. Make it look premium, high-tech, and data-driven.
