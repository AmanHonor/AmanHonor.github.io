# Amanulla A · Portfolio

An interactive portfolio built around one idea: **recruiters onboard people every day, so let them onboard me**.

- **3D hero:** my developer setup (Three.js): desk with RGB strip, three monitors (live code, payroll dashboard, CI/CD deploy terminal), a laptop, gaming PC with spinning RGB fans, headphones, a bookshelf, plants and a gaming chair pushed in at the desk. Floating glass panels react to the mouse; click a monitor to start onboarding.
- **Avatar:** an animated "AA" monogram that tilts in 3D toward the cursor, waves on hover and shows sound waves while it "talks" in the *Meet me* chat. A mini version guides visitors section by section.
- **Scroll animation:** progress bar, parallax hero, drifting glass orbs and cubes, staggered reveals.
- **At a glance:** a bento grid with the 10-second version: current role, live Dubai time, impact numbers, career path.
- **Onboard me:** five steps: flip the ID badge, verify employment (stamps), skills match for the role being hired, a systems tour, and an offer letter to sign.
- **Skills playground:** physics badges (Matter.js) to drag and throw; click one for proof of where it was used.
- **Case files:** 3D tilt cards with problem, approach and outcome.
- **Recruiter mode:** a plain, printable one-page résumé. **⌘K** opens a command menu.

All text lives in [`src/data/profile.ts`](src/data/profile.ts). Edit that file to update the site.
The downloadable CV is [`public/Amanulla_A_Resume.pdf`](public/Amanulla_A_Resume.pdf) (the public copy, without phone number).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build      # static site written to ./out
npx serve out      # preview the production build
```

## Host it (free options)

**Vercel (easiest)**
1. Push this folder to a GitHub repository.
2. On vercel.com, choose *Add New → Project*, import the repo, and click *Deploy*. No settings needed.
3. Optional: add your own domain under *Settings → Domains*.

**Netlify**
1. Push to GitHub, then *Add new site → Import an existing project*.
2. Build command `npm run build`, publish directory `out`.

**GitHub Pages**
1. Push to GitHub.
2. If the site lives at `https://<user>.github.io/<repo>/`, build with `NEXT_PUBLIC_BASE_PATH=/<repo> npm run build`.
3. Publish the `out` folder (for example with the `actions/deploy-pages` workflow), and add an empty `out/.nojekyll` file so the `_next` folder is served.

## Stack

Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, Motion, Three.js / React Three Fiber, Matter.js.
