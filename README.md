# Safari Hotel Hargeisa

A premium 5-star luxury resort website built with Next.js 16, TypeScript, and Tailwind CSS. Showcases accommodations, dining, wellness facilities, events, and booking experiences for Safari Hotel in Hargeisa.

## Features

- Responsive design with mobile-first approach
- Dynamic navigation with dropdown menus
- Client-side interactivity for forms and modals
- Optimized images with Next.js Image component
- Custom favicon and branding
- Professional gradient overlays and animations
- Contact forms with validation
- Event gallery and detail pages
- Room booking interface
- Services showcase with detailed sub-pages

## Pages

- `/` - Homepage with hero, accommodations overview, testimonials
- `/about` - About Us
- `/services` - Services overview (dining, swimming pool, gym, weddings)
- `/services/dining` - Fine dining menu and categories
- `/services/fitness` - Fitness & Swimming overview
- `/services/fitness/swimming-pool` - Swimming Pool details
- `/services/fitness/safari-gym` - Safari Gym details
- `/services/weddings` - Wedding halls showcase
- `/services/weddings/grand-savanna-lawn` - Grand Savanna Lawn details
- `/services/weddings/boma-sunset-lounge` - Boma Sunset Lounge details
- `/rooms/vip-side` - VIP Side accommodations (30 rooms, 2 suites)
- `/rooms/guest-house` - Guest House accommodations (13 rooms)
- `/rooms/old-side` - Old Side accommodations (29 rooms, 1 suite)
- `/events` - Past events gallery
- `/events/[id]` - Individual event detail pages
- `/book` - Room booking
- `/contact` - Contact page with form and map
- `/privacy` - Privacy Policy
- `/terms` - Terms of Service
- `/cookies` - Cookie Preferences
- `/accessibility` - Accessibility Statement

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd safarihotel
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
├── components/          # Reusable UI components
│   ├── Navbar.tsx      # Main navigation with dropdowns
│   ├── Footer.tsx      # Site footer
│   └── SectionHeading.tsx
├── services/           # Services pages
│   ├── dining/
│   ├── fitness/
│   └── weddings/
├── rooms/              # Accommodation pages
│   ├── vip-side/
│   ├── guest-house/
│   └── old-side/
├── events/             # Events pages
│   └── [id]/           # Dynamic event detail pages
├── layout.tsx          # Root layout
├── page.tsx            # Homepage
└── globals.css         # Global styles

public/
├── images/             # Static images
│   ├── Safari1.jpg
│   └── SafariLogo.svg
└── favicon_io/         # Favicon assets
```

## Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Contact

Safari Hotel Hargeisa  
JigJiga yar, Hargeisa, 07553  
Phone: 2 573333  
Email: safarihotelhargeisa@hotmail.com

## License

© 2026 Safari Hotel Hargeisa. All rights reserved.
