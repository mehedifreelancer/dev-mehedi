# dev-mehedi — portfolio

Personal portfolio of **Mehedi Hasan**, full-stack developer (React · Laravel).
Dark "midnight navy" design built with **Vite + React + Tailwind CSS v4** and **Motion** for animation.

## Run it

Requires Node 18+ (`.nvmrc` pins 22).

```bash
nvm use
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Contact form

The form sends through [Web3Forms](https://web3forms.com) (free). Get an access key, then:

```bash
cp .env.example .env
# set VITE_WEB3FORMS_KEY=your-key
```

Without a key the form is replaced by Email / WhatsApp buttons, so nothing breaks.
On Vercel/Netlify add `VITE_WEB3FORMS_KEY` as an environment variable.

## Editing content

Everything you see lives in `src/data/`:

| File | What it holds |
| --- | --- |
| `profile.js` | name, roles, pitch, about text, years, contact details, social links |
| `experience.js` | companies (timeline) and freelance marketplaces |
| `skills.js` | skill groups and icons |
| `projects.js` | projects — add one by copying an entry, give it a unique `slug`, put a WebP screenshot in `src/assets/projects/` |
| `testimonials.js` | client reviews |

Mark up to ~6 projects `featured: true` to show them on the home page.
Your photo is `src/assets/profile.webp`; the CV is `public/cv.pdf`.

## Deploy

Any static host works. `vercel.json` rewrites all routes to `index.html` so
`/projects/:slug` links work on refresh.
