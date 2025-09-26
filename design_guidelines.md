# Design Guidelines: Giridhar K Portfolio Website

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern tech portfolios like Linear's design system and GitHub's dark theme, creating a futuristic, premium developer experience that emphasizes technical expertise.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary:**
- Background: 240 5% 6% (Deep matte black #101010)
- Surface: 240 5% 9% (Elevated surfaces)
- Text Primary: 0 0% 95% (High contrast white)
- Text Secondary: 0 0% 70% (Muted text)

**Accent Colors:**
- Primary Accent: 195 100% 50% (Electric neon blue #00D4FF)
- Success: 142 76% 36% (For skills/achievements)
- Warning: 48 96% 53% (Sparingly for highlights)

**Interactive States:**
- Hover glow effects using the neon blue with 20% opacity
- Focus rings using 195 100% 50% with blur effects

### B. Typography
**Primary Font:** Inter (Google Fonts) - Modern, highly readable sans-serif
**Display Font:** JetBrains Mono (For code snippets and technical elements)

**Hierarchy:**
- Hero Heading: text-6xl font-bold (60px)
- Section Headings: text-4xl font-semibold (36px)
- Body Text: text-base (16px)
- Technical Labels: text-sm font-mono (14px)

### C. Layout System
**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 24
- Component padding: p-6, p-8
- Section margins: my-16, my-24
- Element spacing: gap-4, gap-6, gap-8

**Grid System:**
- Container max-width: max-w-6xl
- Section padding: px-6 lg:px-8
- Grid layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### D. Component Library

**Navigation:**
- Fixed header with blur backdrop
- Minimal logo/name on left
- Clean navigation links with underline hover effects

**Hero Section:**
- Full viewport height with animated particle background
- Glitch effect on main heading using CSS animations
- Subtitle with typewriter effect
- CTA button with neon glow hover state

**Experience Timeline:**
- Vertical timeline with glowing connector lines
- Interactive nodes that expand on hover
- Company logos in circular containers
- Date badges with accent color backgrounds

**Project Cards:**
- Grid layout with 3D tilt hover effects
- Dark surface backgrounds with subtle borders
- Technology tags with pill-shaped styling
- Modal overlay for detailed project views

**Skills Visualization:**
- Constellation map layout with connected dots
- Skill categories as glowing nodes
- Animated connections between related skills
- Hover effects revealing skill proficiency levels

**Contact Form:**
- Floating label inputs with glow focus states
- Minimalist styling with sharp corners
- Submit button with loading animation
- Success/error states with smooth transitions

**Interactive Elements:**
- Custom cursor with trailing light effect
- Scroll-triggered fade-in animations
- Smooth scrolling between sections
- Parallax effects on background elements

### E. Animations
**Entrance Animations:**
- Hero text: Glitch effect on page load
- Sections: Fade up on scroll intersection
- Timeline: Sequential reveal of experience items
- Skills: Constellation formation animation

**Micro-interactions:**
- Button hover: Glow expansion
- Card hover: 3D transform and shadow increase
- Link hover: Underline slide effect
- Form focus: Input glow and label float

**Scroll Effects:**
- Parallax background particles
- Progressive section reveals
- Timeline progress indicator
- Smooth anchor link transitions

## Images
**Background Elements:**
- Animated particle system (code-generated, no static images)
- Subtle geometric patterns for section dividers
- No large hero image - focus on animated text and particles

**Project Thumbnails:**
- Placeholder mockup images for DocuQuery AI and Finance Tracker
- Screenshots or interface previews in device mockups
- Consistent aspect ratio (16:9) for grid layout

**Technical Icons:**
- Use Heroicons for general UI elements
- Devicons or similar for technology stack visualization
- Company logos for experience timeline (small, circular format)

This design creates a premium, developer-focused portfolio that balances technical sophistication with visual appeal, using the dark aesthetic to highlight Giridhar's technical expertise and modern development skills.