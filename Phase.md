PORTFOLIO WEBSITE BUILD SPECIFICATION

Project: Minimal Interactive Portfolio
Owner: Yuvraj Singh
Stack: Next.js + React + TailwindCSS + GSAP + ScrollTrigger

Design Style:
Light modern minimal portfolio with mostly monochrome colors (black, white, gray) and a subtle purple accent for interactive elements.

Accent Color:
#7C3AED

Fonts:
Headings → Space Grotesk
Body → DM Sans or Manrope

PHASE 1 — PROJECT SETUP

Create a Next.js project using the App Router.

Install dependencies:

* TailwindCSS
* GSAP
* ScrollTrigger
* Lucide React icons

Create folder structure:

/app
/components
/sections
/assets
/styles
/lib

Configure Tailwind and import fonts.

PHASE 2 — GLOBAL DESIGN SYSTEM

Define global color palette:

Background: #FFFFFF
Primary Text: #111111
Secondary Text: #6B6B6B
Borders: #EAEAEA
Accent Purple: #7C3AED

Create reusable UI components:

Button component
Container component
Section Title component
Card component
Tag component

Define consistent spacing and typography scale.

PHASE 3 — NAVIGATION SYSTEM

Create a floating navigation bar.

Features:

* Transparent background at top of page
* Becomes solid white when scrolling
* Active section highlight
* Smooth scroll to sections

Navbar items:

Home
Projects
Skills
Education
Certificates
Achievements
Contact
Resume (button style)

PHASE 4 — HERO SECTION

Layout:
Two column layout.

Left side:

* Title: "Hi, I'm Yuvraj Singh"
* Subtitle: "3D Artist & Engineering Student"
* Short description about product visualization, environment design, and Blender work
* Buttons:

  * Contact Me
  * View Resume

Right side:
Portrait image with interactive mouse-based tilt effect.

Animations:

* Stagger text animation
* Fade-in elements
* Subtle mouse parallax effect on portrait.

PHASE 5 — CREDIBILITY STRIP

Section appears after slight scroll.

Display small badge cards:

B.Tech Engineering Student
Blender Artist
Environment & Product Visualization
Open to Opportunities

Animate badges using staggered fade-in animation.

PHASE 6 — FEATURED PROJECT

Create a large highlighted project section before the main project gallery.

Content:

* Large preview image
* Project title
* Short description
* Button: View Case Study

Animation:
Scroll reveal animation.

PHASE 7 — PROJECT SHOWCASE (HORIZONTAL SCROLL)

Create a horizontal scrolling project gallery using GSAP ScrollTrigger.

Behavior:

* Section pins while scrolling
* Vertical scroll converts to horizontal motion
* Three large project cards slide across the screen.

Each project card must include:

Project image
Project title
Short description
Tool tags
View Project button

Hover interaction:

* Card lift
* Image zoom
* Button fade-in

Click interaction:
Open a modal containing:

Project description
Tools used
Highlights
GitHub link
Demo link
Button to open full case study page.

PHASE 8 — SKILLS SECTION

Create a grid of interactive cards.

Categories:

3D Tools
Modeling
Texturing
Rendering
Environment Design
Game Assets

Hover behavior:
Cards expand and reveal tools used.

Example tools:
Blender
Geometry Nodes
Substance Painter
Lighting
Topology

PHASE 9 — EDUCATION TIMELINE

Create a vertical timeline showing education milestones.

Example entries:

2022 — Started B.Tech
2023 — Began 3D Journey
2024 — Built Portfolio Projects

Animation:
Timeline line draws as user scrolls.

PHASE 10 — CERTIFICATIONS SECTION

Create certificate cards displaying:

Certificate name
Organization
Year
View Certificate button

Hover effect:
Card lifts slightly and reveals the button.

PHASE 11 — ACHIEVEMENTS SECTION

Display milestone blocks showing accomplishments.

Example items:

8+ Months Blender Experience
3 Portfolio Projects Completed
Large Environment Scenes Built

Animation:
Numbers count up when section enters viewport.

PHASE 12 — CONTACT SECTION

Create a minimal contact form with fields:

Name
Email
Message

Add quick contact buttons:

Email
LinkedIn
GitHub

Buttons should include hover animations.

PHASE 13 — FOOTER

Create a minimal footer containing:

© Yuvraj Singh
3D Artist | Engineering Student

Social links:
LinkedIn
GitHub
Email

PHASE 14 — BACKGROUND EFFECTS

Add soft abstract blob shapes in the background.

Behavior:

Slow floating movement
Very low opacity
Slight mouse interaction

Implementation:
SVG shapes animated using GSAP.

PHASE 15 — MICRO INTERACTIONS

Add small interactive animations across the site:

Button hover effects
Card hover effects
Image zoom on hover
Smooth section transitions
Scroll progress bar at top of page

PHASE 16 — PERFORMANCE OPTIMIZATION

Ensure:

Optimized images
Lazy loading
Mobile responsiveness
Smooth animations without lag
Good Lighthouse performance score.

PHASE 17 — DEPLOYMENT

Push project to GitHub.

Deploy using Vercel.

Connect custom domain.

END RESULT

A modern minimal interactive portfolio with:

Hero introduction
Interactive portrait
Horizontal scrolling projects
Skill cards
Education timeline
Certificates
Achievements
Contact form
Animated background
