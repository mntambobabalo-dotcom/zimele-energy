# Zimele Energy — implementation design contract

Source of truth: `design-reference/Final_Concept.svg`, the final concept uploaded by the user on 21 October 2026. The earlier below-hero experiment was rejected; its connected journey, tank callouts, extra FAQ and contact form section are not adopted.

## Audience and job

Introduce the proposed diesel-access model to South African mining and transport stakeholders, explain the model and start a partnership conversation. This is a corporate marketing frontend, not a fuel trading, credit application or account-management system.

## Visual baseline

- Ponomar for display headings; Pontano Sans for body copy and interface labels. Both are self-hosted with their licences.
- Charcoal `#121717`, gold `#F5B800`, warm ivory `#F4F1E9`, body `#525A58`, muted `#BBC2BF`, dark gold `#826100`.
- Runtime token owner: `src/styles/tokens.css`. Components use these CSS custom properties.
- Full-screen photographic hero; headline, CTA and gradient remain fixed while three existing images crossfade.
- Four desktop navigation labels form an independently centred group. Logo and contact button are outside that group.
- The final upload shows Material Symbols beside mobile menu labels; the implementation uses leading gold symbols and retains the words.
- Preserve the model, four-step process, infrastructure, purpose, contact and footer sections. Keep the ivory/charcoal presentation backgrounds.
- SVG export tiling and clipped logos are export artefacts. Web photos render once with object-fit and the logo keeps its original aspect ratio.

## Responsive intent

Maximum content width 1280 px. Desktop gutters scale to 80 px at 1440 px. Mobile gutters are 24 px. Desktop sections use two columns; mobile sections stack. The process becomes a vertical numbered sequence. Infrastructure and purpose images are positioned between their heading/copy and supporting content on mobile.

## Motion and behaviour

Opening text reveals line by line, followed by the supporting copy and CTA. Hero changes every nine seconds; manual choice pauses autoplay. Focus, hover, background tabs and open dialogs suspend it. Reduced-motion preference disables automatic slides, transitions, entrance animation and ticker animation; images remain manually selectable. The infrastructure photo drifts vertically by 5 px without moving nearby content, and stays still under reduced motion.

Only one modal can be active. Native dialogs provide keyboard containment and Escape behaviour, with focus restoration and background scroll lock. All icon-only controls have accessible names. Labels remain present beside menu icons.

## Content and integration boundaries

All operations and the 60-day settlement facility remain proposed. Do not publish unverified credentials, clients, certifications, numeric fuel prices or contact details. The supplied imagery is illustrative.

The fuel strip refreshes a configured public JSON feed every fifteen minutes. The shipped file is empty because no current verified feed was supplied. Every displayed quote requires a grade, region, positive numeric price, effective date and HTTPS source. Old data is labelled as a previous published update. No claim of real-time market pricing.

The uploaded Website Update Concept supplied on 18 November places Work with Zimele directly after the hero. Its two rounded image cards open separate diesel enquiries for mines and trucking companies. The shared enquiry dialog uses a sunset tank photo on desktop and a logo strip on mobile. Buttons retain the 8 px radius, inputs 6 px and dialogs 12 px. Both actions open the shared enquiry dialog with the corresponding type selected. Until a company email is confirmed, the dialog copies an enquiry for the visitor to share. With a configured email it opens a reviewed email draft; it never claims server delivery. No enquiry is stored in a database or browser storage.
