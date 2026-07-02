# PlantShop – Frontend Internship Test

A responsive product listing page built with Next.js and Tailwind CSS, replicating the provided Figma design.

## Tech Stack

- **Next.js 14** – App Router, server components
- **Tailwind CSS** – Utility-first styling
- **Lucide React** – Icon library

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone <your-repo-url>
cd plant-shop
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles + Tailwind directives
│   ├── layout.js         # Root layout with metadata
│   └── page.js           # Home page
├── components/
│   ├── ui/
│   │   ├── SectionTitle.js
│   │   └── StarRating.js
│   ├── sections/
│   │   ├── HeroBanner.js
│   │   ├── TrendingPlants.js
│   │   ├── TopSelling.js
│   │   ├── CustomerReviews.js
│   │   └── O2Plants.js
│   ├── Navbar.js
│   ├── PlantCard.js
│   ├── TestimonialCard.js
│   └── Footer.js
└── lib/
    └── data.js           # Plant and review data
```

## Features

- Responsive layout (320px – 1440px)
- Mobile hamburger navigation with drawer
- Hover animations on plant cards
- Floating cart/deal badges on hero
- Star rating display
- Newsletter subscription form in footer
- Accessible: semantic HTML, alt text, keyboard navigation

## Deployment

Deployed on Vercel: [Live URL here]
