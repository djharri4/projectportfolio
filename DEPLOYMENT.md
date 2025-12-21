# Deployment Guide

This portfolio website is ready to deploy on various platforms. Here are the recommended deployment options:

## Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

## Netlify

1. Build command: `npm run build`
2. Publish directory: `.next`
3. Add environment variables if needed

## Custom Server

1. Build the project: `npm run build`
2. Start the server: `npm start`
3. The app will run on port 3000 by default

## Environment Variables

No environment variables are required for basic functionality, but you may want to add:

- Analytics IDs
- Contact form endpoint URLs
- Social media links

## Post-Deployment Checklist

- [ ] Update contact email in `app/contact/page.tsx`
- [ ] Add actual GitHub/LinkedIn URLs in `components/navigation.tsx`
- [x] Resume PDF added at `public/Devonte_Resume_pe.pdf`
- [ ] Replace placeholder images with actual project screenshots
- [ ] Update project data in `lib/projects.ts` with real projects
- [ ] Test all links and navigation
- [ ] Verify responsive design on mobile devices
- [ ] Test theme toggle functionality
- [ ] Check accessibility with screen readers


