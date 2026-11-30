# Local development and static hosting

## Development versus production

`npm run dev` starts a development server with live updates. It is for your laptop, not public hosting. `npm run build` creates optimised files inside `dist/`. `npm run preview` lets you inspect those built files locally.

## Afrihost or another static host

1. Confirm the client domain, hosting folder and approved contact details.
2. Run `npm ci`, then `npm run check`.
3. Upload the contents of `dist/` into the selected public web folder. Keep `index.html`, `assets/` and `fuel-prices.json` together.
4. Test the actual HTTPS address, including mobile layout, images, in-page navigation, dialogs and email-draft/copy behaviour.

The build uses relative asset URLs (`base: './'` in `vite.config.js`), so an ordinary subfolder deployment works. There is no client-side router and no server-side rewrite requirement for this single-page site. The default fuel JSON URL also follows that base.

Do not publish the root project directory. The large `design-reference/Final_Concept.svg` is reference material and is not imported into the bundle. Keep backups and source in Git, not in the public website directory.

## Before launch

- Confirm the proposed business model, settlement wording and all company claims.
- Confirm rights and intended public use of the illustrative images.
- Set the confirmed company email and test a draft with the intended email app. A draft still needs the visitor to send it.
- Connect and verify fuel data if numerical prices are to be advertised.
- Test on actual mobile Safari and Chrome, and test reduced motion and keyboard navigation.
- If adding server form delivery later, add server validation, rate limiting, spam protection and an approved privacy notice before collecting personal data.

No public deployment, account login or GitHub push was performed as part of preparing this ZIP.
