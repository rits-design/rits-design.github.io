# RITS Design Language TODO

## Shared design token package

The RITS design specifications, design previews, and Gatsby universal CSS currently share 47 foundation tokens. The design specifications own the approved values. Historical preview-specific overrides retain their existing colors, typography, and layout.

- [ ] Establish a versioned `@rits/design-tokens` package maintained in this repository.
- [ ] Keep the canonical token names, values, documentation, and responsive overrides in one machine-readable source. Generate the shared CSS and specification catalog data from it.
- [ ] Update the design catalog, standalone previews, and `rits-website2022` to consume the same package release. Include the stylesheet in the preview build so the static HTML files can load it locally.
- [ ] Publish token releases after reviewing the diff. Retain the five Gatsby-specific color additions in the foundation.
- [ ] Automate dependency-update pull requests so both projects receive approved releases without manually editing duplicate token declarations.
- [ ] Validate all consumers in CI, including token values, responsive overrides, builds, and visual regressions. Preserve existing component-specific styling and archive overrides.

## Component token adoption

- [ ] Replace hardcoded typography and spacing values with equivalent approved tokens where this preserves the existing design.
- [ ] Map matching AI Resources and Workshops component colors to the foundation. Audit differing colors before changing them or introducing additional tokens.
- [ ] Review CookieBanner purple shades and obtain approval for any palette change.

The cross-project package and component migration are proposed work. Any new token or rendered color change requires review before adoption.
