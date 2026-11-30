# Delivery verification

Checked with Node 24 and the exact dependency versions in package-lock.json.

- `npm test`: nine validation tests for enquiry completeness, email checks, copy content, malformed fuel quotes, provenance URLs, future/impossible dates, stale labels, duplicate history selection and currency formatting.
- `npm run build`: production build succeeded.
- `npm audit --omit=dev`: no known vulnerabilities reported in production dependencies at delivery time. This result can change as new advisories are published.
- Browser review: desktop at 1363 px, and narrow iframe viewports at 320, 390, 768 and 1024 px. No horizontal document overflow at those widths. The desktop four-link group centres independently of logo/CTA widths.
- Browser interactions: direct hero image selection pauses autoplay; carousel controls respond; mobile menu opens with labelled gold icons; menu-to-enquiry and menu-to-prices transitions work; Escape closes dialogs, restores the opener's focus and releases body scroll.
- Enquiry: empty inputs show associated errors and focus the first invalid field; a valid synthetic test enquiry copied successfully. No email was sent and no third-party personal data was used.
- Fuel panel: empty state is explicit, with a source link and enquiry action. No dummy price is shown as current. Live upstream delivery remains unconfigured.
- Reduced-motion paths are implemented in CSS and the media-query hook. An actual OS preference switch and physical iOS/Android testing remain part of the launch check; they were not claimed as completed here.

No live hosting deployment or GitHub push was performed. The source ZIP is the requested deliverable.
