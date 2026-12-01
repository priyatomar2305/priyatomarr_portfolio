# Priya Tomar — Developer Portfolio

A responsive, multi-page portfolio built with React, Vite, Tailwind CSS, React Router and Framer Motion.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production files are created in `dist/`.

## EmailJS contact form setup
The contact form validates its fields in the browser. To enable email delivery:

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Add and connect an email service in the EmailJS dashboard.
3. Create an email template. Use these template variables:
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{subject}}`
   - `{{message}}`
4. Copy the Service ID, Template ID and Public Key from EmailJS.
5. Copy `.env.example` to `.env` and fill in the three values:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```
6. Restart the development server after changing `.env`.

The form intentionally displays a configuration notice when these values are missing. It does not pretend an email was sent.

## Resume
The supplied resume is stored at `public/resume.pdf` and is linked from the navigation and hero section.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/).
3. Keep the build command as `npm run build` and output directory as `dist`.
4. Add the three EmailJS environment variables in Vercel project settings if you want the contact form enabled.
5. Deploy.

Vite's SPA routing fallback is handled by Vercel automatically for standard Vite projects.

## Push to GitHub
```bash
git init
git add .
git commit -m "Create Priya Tomar portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## Project visuals
The three local SVG covers are original illustrative visuals generated for the portfolio from the project descriptions in the supplied resume. They are presentation artwork, not screenshots of the deployed applications.
