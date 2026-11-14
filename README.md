# Abhin — Developer Portfolio

A minimal, responsive React + Vite portfolio built with reusable components and plain CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build:

```bash
npm run build
npm run preview
```

## Personalise the portfolio

1. **Profile image:** add `profile.png` to `public/images/`. The hero uses a neutral initials fallback if the file is missing.
2. **Resume:** add your PDF as `public/resume.pdf`. The resume links point to that path; keep the file name or update `resumeUrl` in `src/data/personalInfo.js`.
3. **Personal links:** edit `src/data/personalInfo.js`. Leave a URL as an empty string until you have the real link; the related link will be hidden.
4. **Projects:** edit `src/data/projects.js`. Add real `liveUrl` and `githubUrl` values. Leave either blank to hide that action. Replace the local SVG thumbnail in `public/images/` if you have a real screenshot.
5. **Skills:** edit `src/data/skills.js`.
6. **Experience:** add real roles to `src/data/experience.js`. The section stays hidden while the array is empty.
7. **Contact email:** set `email` in `src/data/personalInfo.js`. The contact form opens the visitor's email app with a prefilled message; it does not send mail itself.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the repository.
4. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
5. Select **Deploy**. No environment variables are required.

You can also deploy with the Vercel CLI after installing it: `vercel` for a preview deployment and `vercel --prod` for production.

## Notes

- No fake project URLs, employment history, testimonials, or form-success states are included.
- The included project illustrations are local SVG placeholders. Replace them with genuine project screenshots when available.
