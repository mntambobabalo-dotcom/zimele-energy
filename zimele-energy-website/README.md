# Zimele Energy Group website

A React + Vite implementation of your final desktop and mobile concept. Built for BALO. so you can open the source, understand the sections and keep improving it yourself.

## Start here — Windows / VS Code

1. Extract `zimele-energy-website.zip`. Do not run the project inside the ZIP.
2. Open the extracted folder in VS Code. The correct folder contains `package.json`.
3. Choose **Terminal → New Terminal**.
4. Use Node.js **22.12 or newer** (Node 24 works). Check your version:

```powershell
node -v
npm -v
```

Then run:

```powershell
npm ci
npm run dev
```

Open the local URL Vite prints, usually `http://localhost:5173`. Keep that terminal running. Press `Ctrl+C` to stop it. After the first installation, starting again only requires `npm run dev`.

`npm ci` installs the exact versions in the lockfile. You do not need to install React or Vite globally. If you intentionally add a package later, use `npm install package-name`, which updates both package files.

If PowerShell reports that `npm.ps1` cannot run, use `npm.cmd ci` and `npm.cmd run dev`, or select Command Prompt as the VS Code terminal. No execution-policy change is needed.

## Admin preview

With Vite running, open `http://localhost:5173/admin/` and choose a role under **Preview a role**. Use the port Vite prints if it differs. The sign-in form illustrates the proposed design. The demo opens with sample data and has no authentication, live records, uploads, or permission enforcement. Review it locally before planning a production rollout.

The public site remains at `/`. The sample admin has its own HTML entry point and styles in `src/features/admin/`.

## Commands

```powershell
npm test          # Data and enquiry validation tests
npm run build    # Creates the production website in dist/
npm run preview  # Serves the production build locally
npm run check    # Tests, then production build
npm run format   # Formats the editable source
```

If port 5173 is busy, Vite prints another port. Use the printed URL. To choose one yourself: `npm run dev -- --port 5174`.

## Where to work

| What you want to edit                          | File or folder                       |
| ---------------------------------------------- | ------------------------------------ |
| Page section order                             | `src/App.jsx`                        |
| Website copy, navigation labels, hero images   | `src/data/siteContent.js`            |
| Contact email, fuel-feed URL, slideshow timing | `src/config/siteConfig.js`           |
| Colours, fonts, background assets              | `src/styles/tokens.css`              |
| Shared typography, buttons, focus styles       | `src/styles/global.css`              |
| Navbar and mobile menu                         | `src/components/layout/`             |
| Slideshow and opening text animation           | `src/features/hero/`                 |
| Fuel strip and price dialog                    | `src/features/fuel/`                 |
| Partnership enquiry dialog                     | `src/features/contact/`              |
| Model, process, infrastructure and purpose     | `src/sections/`                      |
| Photos and self-hosted fonts                   | `src/assets/`                        |
| Original uploaded concept                      | `design-reference/Final_Concept.svg` |
| Development and launch walkthrough             | `docs/`                              |

Each feature has its own component and CSS. The project uses JavaScript/JSX and ordinary CSS, with no UI framework or animation library to learn first. See `docs/EDITING_GUIDE.md` for a guided first edit.

## Included

- Final approved section structure, full-screen hero, fixed gradients and centred desktop navigation.
- Three-image crossfade, manual controls, pause, accessible mobile menu and opening text animation.
- Ponomar and Pontano Sans, loaded locally; local Material Symbols vectors.
- Responsive desktop/mobile layouts and reduced-motion support.
- Working fuel panel, input validation and enquiry copying/email-draft behaviour.
- Original SVG reference, exact dependency lockfile and nine meaningful validation tests.

## Connections still needed before public launch

**Fuel prices:** the ticker and price panel work, but `public/fuel-prices.json` deliberately contains no prices. Connect a verified public feed or publish verified monthly data using `docs/FUEL_DATA.md`. The UI says when a price update is unavailable; no dummy price appears as real data.

**Contact:** enter Manga's confirmed company email in `src/config/siteConfig.js`. The current default copies the enquiry rather than pretending to send it. When an email is set, the button opens an email draft. A server-based contact form can be added later; an email draft is not confirmed delivery.

**Company approval:** confirm public copy, the proposed settlement terms, image usage and company credentials. No unverified client logos or certificates have been added.

## Deployment

Run `npm run build`, then upload the **contents of `dist/`** to the chosen hosting folder. Do not upload `src/`, `node_modules/`, the reference SVG or private `.env` files as the public website. See `docs/DEPLOYMENT.md` for Afrihost/static hosting notes.

This ZIP is source delivery, not a public deployment. No site was published or pushed to GitHub.
