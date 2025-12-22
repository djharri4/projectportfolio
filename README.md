# Devonte's Portfolio Website

A high-energy, interactive personal portfolio website that blends clean engineering professionalism with playful motion and personality.

## Features

- 🎨 **Modern Design**: Clean, professional design with dark/light theme support
- ✨ **Smooth Animations**: Powered by Framer Motion for delightful micro-interactions
- 📱 **Fully Responsive**: Mobile-first approach with excellent UX across all devices
- ⚡ **Performance Optimized**: Built with Next.js 15 and optimized for speed
- ♿ **Accessible**: WCAG AA compliant with keyboard navigation support
- 🎯 **Interactive Projects**: Featured projects showcase with detailed views

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                  # Next.js app directory
│   ├── about/           # About page
│   ├── contact/         # Contact page
│   ├── projects/        # Projects listing and detail pages
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── navigation.tsx  # Navigation component
│   └── project-card.tsx # Project card component
├── lib/                # Utilities and data
│   ├── projects.ts     # Project data
│   └── utils.ts        # Utility functions
└── public/             # Static assets
```

## Customization

### Adding Projects

Edit `lib/projects.ts` to add or modify projects. Each project should follow the `Project` interface:

```typescript
{
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  techStack: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  // ... other optional fields
}
```

### Theme Customization

Edit `app/globals.css` to customize the color scheme. The project uses CSS variables for theming.

### Contact Information

Update the email in `app/contact/page.tsx` and add your actual social media links in `components/navigation.tsx`.

## Building for Production

```bash
npm run build
npm start
```

## License

MIT

## Contact

For questions or feedback, please reach out through the contact page.



