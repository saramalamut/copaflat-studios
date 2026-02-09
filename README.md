# Copaflat Studios

A bilingual (Portuguese/English) publishing website for showcasing screenplays, books, and film/TV productions, featuring an audition submission system for the "Ovadia" screenplay.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Internationalization**: next-intl for Portuguese/English support
- **Forms**: Formspree for audition submissions
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

The development server will be available at [http://localhost:3000](http://localhost:3000)

## Site Structure

```
/en (or /pt)                                    → Homepage
/en/screenplays                                 → Screenplays listing
/en/screenplays/ovadia                          → Ovadia screenplay details + characters
/en/screenplays/ovadia/audition/[character]     → Audition form for specific character
/en/books                                       → Published books catalog
/en/productions                                 → Film & TV productions
```

## Project Structure

```
copaflat-studios/
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx              # Main layout with Header/Footer
│   │   │   ├── page.tsx                # Homepage
│   │   │   ├── loading.tsx             # Loading state
│   │   │   ├── not-found.tsx           # 404 page
│   │   │   ├── screenplays/
│   │   │   │   ├── page.tsx            # Screenplays listing
│   │   │   │   └── ovadia/
│   │   │   │       ├── page.tsx        # Ovadia details
│   │   │   │       └── audition/
│   │   │   │           └── [character]/
│   │   │   │               └── page.tsx # Audition form
│   │   │   ├── books/
│   │   │   │   └── page.tsx            # Books listing
│   │   │   └── productions/
│   │   │       └── page.tsx            # Productions listing
│   │   ├── globals.css                 # Global styles
│   │   └── layout.tsx                  # Root layout
│   ├── components/
│   │   ├── Header.tsx                  # Navigation header
│   │   ├── Footer.tsx                  # Site footer
│   │   ├── LanguageSwitcher.tsx        # PT/EN toggle
│   │   ├── Card.tsx                    # Reusable card component
│   │   ├── CharacterList.tsx           # Ovadia characters grid
│   │   ├── AuditionForm.tsx            # Audition submission form
│   │   └── OvadiaImage.tsx             # Ovadia poster image
│   ├── data/
│   │   ├── screenplays.json            # Screenplay data
│   │   ├── books.json                  # Books data
│   │   ├── productions.json            # Productions data
│   │   └── ovadia-characters.json      # Ovadia characters data
│   ├── i18n/
│   │   ├── request.ts                  # i18n configuration
│   │   ├── en.json                     # English translations
│   │   └── pt.json                     # Portuguese translations
│   └── middleware.ts                   # Locale routing middleware
├── public/
│   └── images/                         # Static images
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Features

### Bilingual Support
- Full Portuguese and English translations
- Language switcher in the header
- URL-based locale routing (`/en/...` or `/pt/...`)
- Automatic locale detection

### Screenplays Section
- Grid display of all screenplays
- Detailed view for each screenplay
- Status badges (In Development, Completed, etc.)

### Ovadia Screenplay
- Full synopsis and details
- Character list with descriptions
- Audition status for each role
- Main character marked as "casting confirmed"

### Audition System
- Individual form pages for each auditionable character
- Form fields:
  - Full Name (required)
  - Email (required)
  - Phone (required)
  - Address (required)
  - Portfolio/Resume upload (required)
  - Additional notes (optional)
- Formspree integration for submissions
- Success/error handling

### Books & Productions
- Grid displays with cards
- Status badges
- Buy/Watch links where applicable
- Production statistics

### Design
- Responsive design (mobile, tablet, desktop)
- Professional typography with serif headings
- Warm brown accent color scheme
- Smooth transitions and hover effects

## Configuration

### Formspree Setup

1. Create a form at [Formspree](https://formspree.io)
2. Copy your form ID
3. Update `src/components/AuditionForm.tsx`:

```typescript
const response = await fetch('https://formspree.io/f/YOUR_FORMSPREE_ID', {
```

### Adding Images

Place images in `public/images/` with the following names (or update the JSON data files):

- `ovadia-poster.jpg`
- `coastal-dreams.jpg`
- `last-letter.jpg`
- `roots-of-faith.jpg`
- `stories-coast.jpg`
- `writing-screen.jpg`
- `ovadia-production.jpg`
- `coastal-dreams-production.jpg`
- `hidden-letters.jpg`
- `voices-brazil.jpg`

### Updating Content

Edit the JSON files in `src/data/`:

- **screenplays.json**: Add/edit screenplays
- **books.json**: Add/edit books
- **productions.json**: Add/edit productions
- **ovadia-characters.json**: Add/edit Ovadia characters

Each entry supports both English (`en`) and Portuguese (`pt`) content.

### Updating Translations

Edit the translation files in `src/i18n/`:

- **en.json**: English UI text
- **pt.json**: Portuguese UI text

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy

### Other Platforms

The project can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- Railway
- Self-hosted with Node.js

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

All rights reserved. Copaflat Studios.
