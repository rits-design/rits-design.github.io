import { useEffect, useRef, useState } from 'react'
import {
  breakpoints,
  buildDesignMarkdown,
  colors,
  layout,
  spacing,
  typography,
  visual,
} from './tokens.js'
import {
  Banner,
  ComponentMatrix,
  Footer,
} from './components/index.js'
import StatesSections from './catalog/StatesSections.jsx'
import ResponsiveSections from './catalog/ResponsiveSections.jsx'

function copyText(text) {
  return navigator.clipboard.writeText(text)
}

function ChevronDown({ open }) {
  return <svg className={`spec-chevron${open ? ' is-open' : ''}`} aria-hidden="true" viewBox="0 0 12 12" width="12" height="12"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function downloadMarkdown(markdown) {
  const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'design.md'
  a.click()
  URL.revokeObjectURL(url)
}

function TokenRow({ token, value, note, swatch }) {
  const [copied, setCopied] = useState(false)
  const copyTarget = token.startsWith('--') ? token : value

  async function handleCopy() {
    await copyText(copyTarget)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }

  return (
    <button
      type="button"
      className={swatch ? 'token-row has-swatch' : 'token-row'}
      onClick={handleCopy}
    >
      {swatch ? (
        <span className="swatch" style={{ background: value }} aria-hidden="true" />
      ) : null}
      <span className="token-name">{token}</span>
      <span className="token-value">{value}</span>
      <span className="token-note">{copied ? 'Copied' : note}</span>
    </button>
  )
}

function TokenGroup({ title, rows, swatch }) {
  return (
    <div className="token-group">
      {title ? <h3>{title}</h3> : null}
      <div className="token-list">
        {rows.map((row) => (
          <TokenRow key={row.token} {...row} swatch={swatch} />
        ))}
      </div>
    </div>
  )
}

const specSteps = [
  ['02', 'Layout'],
  ['03', 'Components'],
  ['04', 'States'],
  ['05', 'Responsive'],
  ['06', 'Implementation'],
]

function SpecificationView() {
  return (
    <div className="specification-view">
      <div className="spec-masthead">
        <div className="spec-masthead-inner">
          <div className="spec-brand"><span className="spec-slash" aria-hidden="true" />RITS / Design Language</div>
          <nav aria-label="Design specification sections">
            <a href="#spec-foundation">Foundation</a>
            {specSteps.map(([number, title]) => <a key={number} href={`#spec-step-${number}`}>{title}</a>)}
          </nav>
        </div>
      </div>
      <header className="spec-shell spec-hero">
        <h1>Design<br /><em>Specification</em></h1>
        <p className="spec-hero-lead">The current RITS Design Language foundation tokens, organized as a design specification.</p>
        <div className="spec-hero-meta"><span className="spec-pill">Foundation tokens</span><span className="spec-pill">Current</span></div>
      </header>
      <main className="spec-shell">
        <section className="spec-section" id="spec-foundation">
          <div className="spec-section-head">
            <span className="spec-section-no">01 / Foundation</span>
            <h2>Foundation</h2>
            <p className="spec-section-intro">Shared color, typography, spacing, layout, and visual property tokens used across the RITS Design Language.</p>
          </div>
          <div className="spec-section-body">
            <h3 className="spec-subhead">Color tokens</h3>
            <div className="spec-color-grid">
              {colors.map((row) => <SpecColor key={row.token} {...row} />)}
            </div>

            <h3 className="spec-subhead spec-subhead-spaced">Typography</h3>
            <SpecTokenList title="Families" rows={typography.families} />
            <SpecTokenList title="Scale" rows={typography.scale} />
            <SpecTokenList title="Leading" rows={typography.leading} />
            <SpecTokenList title="Weights" rows={typography.weights} />
            <SpecTokenList title="Letter-spacing conventions" rows={typography.letterSpacing} />
            <h3 className="spec-subhead spec-subhead-spaced">Typography examples</h3>
            <p className="spec-note-text">Role specimens are mapped to the typography scale, leading, weight, and tracking tokens used in the Components catalog.</p>
            <div className="spec-type-list">
              <SpecTypeRow role="Display" sample={<>RITS <em>Design Language</em></>} className="spec-type-display" meta="--text-2xl · 700 · --leading-tight · headlines" />
              <SpecTypeRow role="Index title" sample="Community Resources" className="spec-type-index" meta="--text-xl · 700 · --leading-tight · headlines" />
              <SpecTypeRow role="Section title" sample="Tools & Services" className="spec-type-section-title" meta="--text-lg · 700 · --leading-tight · headlines" />
              <SpecTypeRow role="Reading copy" sample="Workshops, podcasts, videos, and guides created by NYU Shanghai units." className="spec-type-body" meta="--text-base · 400 · --leading-body" />
              <SpecTypeRow role="Label" sample="INDEX — 04 SECTIONS" className="spec-type-label" meta="--text-xs · --weight-medium · labels" />
              <SpecTypeRow role="Metadata" sample="NYU SHANGHAI · UPDATED 2026" className="spec-type-metadata" meta="--text-xs · 600 · labels · muted" />
            </div>

            <h3 className="spec-subhead spec-subhead-spaced">Spacing &amp; layout</h3>
            <p className="spec-note-text">Spacing uses a 4px base.</p>
            <SpecTokenList title="Spacing" rows={spacing} />
            <SpecTokenList title="Layout" rows={layout} />
            <SpecTokenList title="Breakpoints" rows={breakpoints} />

            <h3 className="spec-subhead spec-subhead-spaced">Visual properties</h3>
            <SpecTokenList rows={visual} />
          </div>
        </section>
        {specSteps.map(([number, title]) => (
          <section className="spec-section spec-section-placeholder" id={`spec-step-${number}`} key={number}>
            <div className="spec-section-head">
              <span className="spec-section-no">{number} / {title}</span>
              <h2>{title}</h2>
            </div>
            {number === '02' ? <LayoutIllustration /> : number === '03' ? <ComponentSections /> : number === '04' ? <StatesSections /> : number === '05' ? <ResponsiveSections /> : <div className="spec-section-body" aria-label={`${title} placeholder`} />}
          </section>
        ))}
      </main>
      <footer className="spec-shell spec-footer"><span>RITS Design Language</span><span>Design Specification</span></footer>
    </div>
  )
}

function LayoutIllustration() {
  return <div className="spec-section-body spec-layout-body">
    <p className="spec-section-intro">Across the three HTML mocks, the common system is a centered 1120px maximum-width container with 16px mobile gutters, increasing to 24px from 768px upward. Layouts use a 4px-based spacing scale; 12px, 16px, and 24px are the most repeated component gaps.</p>
    <h3 className="spec-subhead spec-subhead-spaced">Shared container &amp; gutters</h3>
    <div className="spec-layout-diagram">
      <div className="spec-layout-caption"><span>Viewport</span><span>Centered content · max 1120px</span><span>Viewport</span></div>
      <div className="spec-layout-bar"><span className="spec-layout-gutter">Gutter<br />16–24px</span><span className="spec-layout-content">Fluid content area<br /><b>max-width: 70rem / 1120px</b></span><span className="spec-layout-gutter">Gutter<br />16–24px</span></div>
      <div className="spec-layout-breakpoint">At 48em / 768px: gutter steps from 16px to 24px</div>
    </div>
    <h3 className="spec-subhead spec-subhead-spaced">Common spacing rhythm</h3>
    <p className="spec-note-text">Most repeated inter-element gaps in the mocks are 12px, 16px, and 24px. Larger 32px and 48px gaps separate groups and sections.</p>
    <div className="spec-spacing-rhythm">
      {[['4', '4px', 'micro'], ['8', '8px', 'compact'], ['12', '12px', 'common'], ['16', '16px', 'common'], ['24', '24px', 'common'], ['32', '32px', 'group'], ['48', '48px', 'section']].map(([n, px, label]) => <div className="spec-spacing-step" key={n}><span className="spec-spacing-label">{px}<small>{label}</small></span><span className="spec-spacing-block" style={{ height: `${Math.max(8, Number(n) * 2)}px` }} /></div>)}
    </div>
    <h3 className="spec-subhead spec-subhead-spaced">Listed items</h3>
    <p className="spec-note-text">
      General guide for stacked linked rows — title, description, and trailing arrow.
      Index numbers and meta labels are optional; omit them when the list does not need ordering or secondary labels.
    </p>
    <div className="air-commons-specimen spec-listed-items">
      <nav className="air-index" aria-label="Listed items example">
        <div className="air-index-label">Listed items</div>
        {[1, 2, 3, 4].map((n) => (
          <a className="air-row" href={`#item-${n}`} key={n}>
            <span className="air-row-num">{String(n).padStart(2, '0')}</span>
            <span className="air-row-main">
              <span className="air-row-title">Item {n} header</span>
              <span className="air-row-desc">Item {n} description — short supporting line under the header.</span>
            </span>
            <span className="air-row-meta">Item {n} meta</span>
            <span className="air-row-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
          </a>
        ))}
      </nav>
    </div>
    <p className="spec-pad-note">grid: [optional index] · main · [optional meta] · 40px arrow · row pad 20×12 · hover: lilac bg + num violet + title underline + arrow fill/nudge</p>
    <SpecTokenList title="Shared layout tokens" rows={layout} />
    <SpecTokenList title="Spacing tokens" rows={spacing} />
  </div>
}

const searchOptions = ['All categories', 'AI', 'Emerging Technologies', 'Workshops']
function CategoryDropdown() {
  const [open, setOpen] = useState(false)
  const [category, setCategory] = useState('')
  const dropdownRef = useRef(null)
  useEffect(() => {
    function closeOutside(event) { if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setOpen(false) }
    document.addEventListener('mousedown', closeOutside)
    return () => document.removeEventListener('mousedown', closeOutside)
  }, [])
  return <div className="custom-dropdown-specimen" ref={dropdownRef}><label id="spec-category-label">Category</label><button type="button" className="custom-dropdown-trigger" aria-labelledby="spec-category-label" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((value) => !value)}><span>{category || 'All categories'}</span><ChevronDown open={open} /></button>{open && <div className="custom-dropdown-menu" role="listbox" aria-labelledby="spec-category-label">{['All categories', 'AI', 'Emerging Technologies', 'Workshops'].map((option) => <button type="button" role="option" aria-selected={(category || 'All categories') === option} key={option} onClick={() => { setCategory(option === 'All categories' ? '' : option); setOpen(false) }}>{option}</button>)}</div>}</div>
}

function NewsSearch() {
  const [query, setQuery] = useState('')
  return <div className="custom-search-specimen"><label htmlFor="spec-search">Search news</label><div className="custom-search"><input id="spec-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title, content, or source" /></div></div>
}

function SearchDropdown() {
  const [open, setOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef(null)
  const filteredOptions = searchOptions.filter((option) => option.toLowerCase().includes(searchQuery.trim().toLowerCase()))
  useEffect(() => {
    function closeOutside(event) { if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setOpen(false) }
    document.addEventListener('mousedown', closeOutside)
    return () => document.removeEventListener('mousedown', closeOutside)
  }, [])
  return <div className="custom-dropdown-specimen spec-added-search" ref={dropdownRef}><label htmlFor="spec-resource-search">Search dropdown</label><div className="custom-search"><input id="spec-resource-search" type="search" role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls="spec-search-results" value={searchQuery} placeholder="Search or select an option" onFocus={() => setOpen(true)} onChange={(event) => { setSearchQuery(event.target.value); setOpen(true) }} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); if (event.key === 'Enter' && filteredOptions.length) { event.preventDefault(); setSearchQuery(filteredOptions[0]); setOpen(false) } }} /></div>{open && <div className="custom-dropdown-menu custom-search-results" id="spec-search-results" role="listbox" aria-label="Options">{filteredOptions.map((option) => <button type="button" role="option" aria-selected={searchQuery === option} key={option} onClick={() => { setSearchQuery(option); setOpen(false) }}>{option}</button>)}</div>}</div>
}

function SpecServiceArrow() {
  return (
    <span className="service-link-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12h14" />
        <path d="M13 5l7 7-7 7" />
      </svg>
    </span>
  )
}

function ComponentSections() {
  return (
    <div className="spec-section-body spec-components-body">
      <section className="spec-component-section">
        <h3>Breadcrumbs</h3>
        <p className="spec-note-text">Trail links with slash separators. Padding-top 16px (--space-4); 13px muted text; gap 4×8px.</p>
        <div className="spec-component-examples n2-spec">
          <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ paddingTop: 0 }}>
            <ol>
              <li><a href="#parent">Parent section</a></li>
              <li><a href="#section">Current section</a></li>
              <li><a href="#page" aria-current="page">Current page</a></li>
            </ol>
          </nav>
        </div>
        <p className="spec-pad-note">padding-top: 16px · font-size: 13px · separator “/”</p>
      </section>

      <section className="spec-component-section">
        <h3>Buttons</h3>
        <p className="spec-note-text">Primary, Secondary, and Tertiary button variants.</p>
        <div className="spec-button-group">
          <h4>Light background</h4>
          <div className="spec-component-examples">
            <a className="btn btn-primary" href="#primary">Primary</a>
            <a className="btn btn-secondary" href="#secondary">Secondary</a>
            <a className="btn btn-black" href="#black">Tertiary</a>
          </div>
        </div>
        <div className="spec-button-group spec-button-group-brand">
          <h4>Purple background</h4>
          <div className="spec-component-examples">
            <a className="btn btn-light" href="#light">Primary</a>
            <a className="btn btn-ghost" href="#ghost">Secondary</a>
            <a className="btn btn-white" href="#white-on-purple">Tertiary</a>
          </div>
        </div>
      </section>

      <section className="spec-component-section">
        <h3>Dropdowns &amp; search bar</h3>
        <p className="spec-note-text">Category dropdown, news search, and searchable dropdown are separate components.</p>
        <div className="spec-controls-example n2-spec">
          <CategoryDropdown />
          <NewsSearch />
          <SearchDropdown />
        </div>
      </section>

      <section className="spec-component-section">
        <h3>Base Anchor</h3>
        <p className="spec-note-text">Default inline link: brand color, 1px underline, 0.18em offset; hover thickens to 2px.</p>
        <div className="spec-component-examples spec-component-examples--plain v3-spec">
          <p className="spec-base-anchor-copy">
            Inline text with a <a href="#base">default base link</a> in the middle of a sentence.
          </p>
        </div>
      </section>

      <section className="spec-component-section">
        <h3>Header navigation links</h3>
        <p className="spec-note-text">Site nav on strong violet. Padding 0.5rem 0; 2px transparent bottom border — white on hover and active.</p>
        <div className="spec-component-examples spec-component-examples--plain v3-spec v3-stage v3-stage--brand spec-header-nav-stage">
          <div className="legacy-atom" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a className="dqctpZ" href="#home">Home</a>
            <a className="dqctpZ" href="#news" style={{ borderBottomColor: '#fff' }}>Section (hover)</a>
            <a className="dqctpZ" href="#contact" aria-current="page">Current (active)</a>
            <a className="dqctpZ" href="#about">About</a>
          </div>
        </div>
        <p className="spec-pad-note">padding: 0.5rem 0 · font-weight: 600 · border-bottom: 2px · stage #57068C</p>
      </section>

      <section className="spec-component-section">
        <h3>Pagination</h3>
        <p className="spec-note-text">Page controls: default, current, disabled, and ellipsis. Tap target 44×44; cell padding 0 12px; dots 0 4px.</p>
        <div className="spec-component-examples n2-spec">
          <nav className="pagination" aria-label="Pagination example">
            <ul>
              <li><span className="page" aria-disabled="true">««</span></li>
              <li><span className="page" aria-disabled="true">«</span></li>
              <li><a href="#p1" aria-current="page">1</a></li>
              <li><a href="#p2">2</a></li>
              <li><a href="#p3">3</a></li>
              <li><span className="dots" aria-hidden="true">…</span></li>
              <li><a href="#p51">51</a></li>
              <li><a href="#next">»</a></li>
              <li><a href="#last">»»</a></li>
            </ul>
          </nav>
        </div>
        <p className="spec-pad-note">min 44×44 · padding 0 12px (--space-3) · dots padding 0 4px</p>
      </section>

      <section className="spec-component-section">
        <h3>Pills / tags / badges</h3>
        <p className="spec-note-text">Compact status pill (`.badge`). Padding 0.125rem × 8px; brand fill; small radius.</p>
        <div className="spec-component-examples v3-spec">
          <span className="kicker"><span className="badge">Featured</span></span>
          <span className="kicker"><span className="badge">Status</span></span>
        </div>
        <p className="spec-pad-note">padding: 0.125rem var(--space-2) · border-radius: var(--radius)</p>
      </section>

      <section className="spec-component-section">
        <h3>CTA Band</h3>
        <p className="spec-note-text">Darker violet contact band with four element types: CTA_desc, Header, Description, and Buttons.</p>
        <div className="air-commons-specimen spec-cta-band-wrap">
          <section className="air-contact">
            <div>
              <span className="air-eyebrow spec-cta-role" data-role="CTA_desc">
                <span className="air-slash" aria-hidden="true" />
                Help &amp; Contact
              </span>
              <h3 className="spec-cta-role" data-role="Header">Not sure where to start?</h3>
              <p className="spec-cta-role" data-role="Description">
                Point people to the right resource, workshop, or specialist. Keep the supporting line short.
              </p>
            </div>
            <div className="air-contact-buttons spec-cta-role" data-role="Buttons">
              <a className="air-btn" href="#contact">Primary action</a>
              <a className="air-btn air-btn-inverse" href="#secondary">Secondary action</a>
            </div>
          </section>
        </div>
        <ul className="spec-cta-roles">
          <li><code>CTA_desc</code> — eyebrow / kicker</li>
          <li><code>Header</code> — band headline</li>
          <li><code>Description</code> — supporting copy</li>
          <li><code>Buttons</code> — primary (solid white) + secondary (outline)</li>
        </ul>
        <p className="spec-pad-note">band padding 32×24px · grid gap 24px · header margin-bottom 8px · Perstare btn min-height 48px, pad 13×24px, border 2px, radius 0</p>
      </section>

      <section className="spec-component-section">
        <h3>Thumbnails</h3>
        <p className="spec-note-text">Image size tokens by context — from compact service icons through full article figures.</p>
        <div className="spec-thumb-scale">
          <div className="spec-thumb-item">
            <div className="spec-thumb-label"><code>thumbnail_sm</code><span>Service media / compact icon · 4–5rem square</span></div>
            <div className="v3-spec">
              <div className="service-media spec-media-slot" aria-hidden="true" />
            </div>
          </div>
          <div className="spec-thumb-item">
            <div className="spec-thumb-label"><code>thumbnail_md</code><span>Sidebar / latest list · 16:9, max-height ~7.5rem</span></div>
            <div className="v3-spec spec-thumb-md">
              <div className="thumb">
                <img src="/assets/news/openai-decisions-api-1.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="spec-thumb-item">
            <div className="spec-thumb-label"><code>thumbnail_lg</code><span>Story card / related news · 16:9 card width</span></div>
            <div className="n2-spec spec-thumb-lg">
              <div className="thumb">
                <img src="/assets/news/nvidia-openshell-agent-sandbox-2.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="spec-thumb-item spec-thumb-item-xl">
            <div className="spec-thumb-label"><code>thumbnail_xl</code><span>Article figure in prose · full width + caption</span></div>
            <div className="n2-spec spec-thumb-xl">
              <figure>
                <img src="/assets/news/deepseek-harness.webp" alt="" />
                <figcaption>Caption sits 8px below the image; figure margin-block 24px in article prose.</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


function SpecTokenList({ title, rows = [] }) {
  return (
    <div className="spec-token-group">
      {title ? <h4>{title}</h4> : null}
      <div className="spec-token-list">
        {rows.map((row) => <SpecTokenRow key={row.token} {...row} />)}
      </div>
    </div>
  )
}

function SpecTokenRow({ token, value, note }) {
  const [copied, setCopied] = useState(false)
  async function handleCopy() {
    await copyText(token.startsWith('--') ? token : value)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }
  return <button type="button" className="spec-token-row" onClick={handleCopy} title="Click to copy token">
    <span className="spec-token-name">{token}</span>
    <span className="spec-token-value">{value}</span>
    <span className="spec-token-note">{copied ? 'Copied' : note || '—'}</span>
  </button>
}

function SpecColor({ token, value, note }) {
  const [copied, setCopied] = useState(false)
  async function handleCopy() {
    await copyText(token)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1200)
  }
  return <button type="button" className="spec-color" onClick={handleCopy} title="Click to copy token">
    <span className="spec-swatch" style={{ background: value }} aria-hidden="true" />
    <span><span className="spec-color-name">{token}</span><span className="spec-color-value">{value}</span><span className="spec-color-use">{copied ? 'Copied' : note}</span></span>
  </button>
}

function SpecTypeRow({ role, sample, className, meta }) {
  return <div className="spec-type-row">
    <span className="spec-type-role">{role}</span>
    <span className={`spec-type-sample ${className}`}>{sample}</span>
    <span className="spec-type-meta">{meta}</span>
  </div>
}

function ComponentsView() {
  return (
    <main className="page page--components">
      <section id="banner" className="component-block component-block--banner">
        <header className="component-block-head">
          <h2>Banner</h2>
          <p className="section-note">
            Site header with top bar, Library logo, and nav — matched to <code>rits.shanghai.nyu.edu</code> homepage chrome.
          </p>
        </header>
        <div className="component-preview">
          <Banner />
        </div>
      </section>

      <ComponentMatrix />

      <section id="footer" className="component-block">
        <header className="component-block-head">
          <h2>Footer</h2>
          <p className="section-note">
            Global footer, social, legal, and copyright — matched to <code>shanghai.nyu.edu</code>.
          </p>
        </header>
        <div className="component-preview">
          <Footer />
        </div>
      </section>
    </main>
  )
}

const serviceMediaFiles = [
  'data-services.png',
  'digital-learning.png',
  'digital-scholarship.png',
  'digital-studio.png',
  'emerging-technologies.png',
  'ai-guidance.png',
  'interactive-spaces.png',
]

const DESIGN_VER_KEY = 'rits-designs-ver'

const designPageVersions = {
  home: {
    v1: '/mock_index.html',
    v2: '/local/rits_landing.html',
  },
  digitalStudio: {
    v1: '/digital-studio.html',
  },
  digitalLearning: {
    v1: '/digital-learning-design.html',
    v2: '/digital-learning-v2.html',
  },
  digitalScholarship: {
    v1: '/local/digital_scholarship.html',
    v2: '/local/digital_scholarship_v2.html',
    v3: '/local/digital_scholarship_v3.html',
  },
}

const designPages = [
  {
    id: 'home',
    title: 'Home page',
  },
  {
    id: 'digitalLearning',
    title: 'Digital Learning',
  },
  {
    id: 'digitalStudio',
    title: 'Digital Studio',
  },
  {
    id: 'digitalScholarship',
    title: 'Digital Scholarship',
  },
]

function resolveDesignHref(pageId) {
  const versions = designPageVersions[pageId]
  if (!versions) return '#'
  try {
    const saved = sessionStorage.getItem(DESIGN_VER_KEY)
    if (saved && versions[saved]) return versions[saved]
  } catch (_) {}
  return versions.v2 || versions.v1 || '#'
}

function DesignsView() {
  return (
    <main className="page page--designs">
      <header className="component-block-head designs-gallery-head">
        <h2>Page designs</h2>
        <p className="section-note">
          Open a page to explore the standalone mock. Switch versions from the floating control inside the mock.
        </p>
      </header>
      <ul className="designs-grid">
        {designPages.map((page) => (
          <li key={page.id} className="designs-grid-item">
            <a className="design-card" href={resolveDesignHref(page.id)}>
              <span className="design-card-title">{page.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}

function MediaView() {
  return (
    <main className="page page--media">
      <section id="media-thumbs" className="component-block">
        <header className="component-block-head">
          <h2>Image / thumbnail fallback</h2>
          <p className="section-note">
            News thumbs at 16:9 (sidebar max-height 7.5rem) and 16:10 (top story), plus <code>.thumb.is-empty</code> gradient fallback.
          </p>
        </header>
        <div className="component-preview media-preview">
          <div className="v3-spec media-thumb-grid">
            <div>
              <p className="media-label">16:9 sidebar</p>
              <div className="thumb" style={{ maxHeight: '7.5rem' }}>
                <img src="/assets/news/deepseek-harness.webp" alt="DeepSeek" />
              </div>
            </div>
            <div>
              <p className="media-label">16:9 card</p>
              <div className="thumb">
                <img src="/assets/news/openai-decisions-api-1.jpg" alt="OpenAI" />
              </div>
            </div>
            <div>
              <p className="media-label">16:10 top story</p>
              <div className="n2-spec">
                <div className="thumb" style={{ aspectRatio: '16 / 10' }}>
                  <img src="/assets/news/nvidia-openshell-agent-sandbox-2.jpg" alt="NVIDIA" />
                </div>
              </div>
            </div>
            <div>
              <p className="media-label">.thumb.is-empty fallback</p>
              <div className="thumb is-empty" style={{ maxHeight: '7.5rem' }} title=".thumb.is-empty fallback" />
            </div>
          </div>
        </div>
      </section>

      <section id="media-service-icons" className="component-block">
        <header className="component-block-head">
          <h2>Service media thumbnails</h2>
          <p className="section-note">
            Home service illustrations — <code>.service-media</code> at 5rem desktop, 4rem mobile (<code>.service-media--sm</code>).
          </p>
        </header>
        <div className="component-preview media-preview">
          <div className="v3-spec media-service-row">
            {serviceMediaFiles.map((file) => (
              <div key={file} className="service-media" style={{ border: '1px dashed #D9D6E0' }} title={`${file} (5rem)`}>
                <img src={`/assets/services/${file}`} alt={file.replace(/\.png$/, '')} />
              </div>
            ))}
            <div className="service-media service-media--sm" style={{ border: '1px dashed #57068C' }} title="Mobile size (4rem)">
              <img src="/assets/services/data-services.png" alt="4rem mobile size" />
            </div>
          </div>
        </div>
      </section>

      <section id="media-arrows" className="component-block">
        <header className="component-block-head">
          <h2>Inline icons</h2>
          <p className="section-note">
            Service-row SVG arrow, text-link Unicode arrow, All NYU torch, and topbar search glass.
          </p>
        </header>
        <div className="component-preview media-preview">
          <div className="v3-spec media-arrow-row">
            <div className="media-arrow-item">
              <p className="media-label">Service arrow</p>
              <span className="service-body" style={{ flexDirection: 'row', alignItems: 'center' }}>
                <SpecServiceArrow />
              </span>
            </div>
            <div className="media-arrow-item">
              <p className="media-label">Text-link arrow</p>
              <span className="text-link">
                Read more <span className="arrow" aria-hidden="true">→</span>
              </span>
            </div>
            <div className="media-arrow-item">
              <p className="media-label">All NYU torch</p>
              <span className="legacy-atom">
                <i className="hXTHVZ" style={{ fontSize: '1.125rem' }} aria-hidden="true" />
              </span>
            </div>
            <div className="media-arrow-item">
              <p className="media-label">Search glass</p>
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 512 512"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section id="media-logo" className="component-block">
        <header className="component-block-head">
          <h2>NYU logo</h2>
          <p className="section-note">
            Header wordmark and short footer mark from the RITS banner assets.
          </p>
        </header>
        <div className="component-preview media-preview">
          <div className="media-logo-grid">
            <div className="v3-spec v3-stage v3-stage--brand media-logo-panel">
              <p className="media-label media-label-on-dark">Header logo</p>
              <a href="#home" style={{ display: 'inline-block', maxWidth: '300px' }}>
                <img
                  src="/assets/banners/logo_white.webp"
                  alt="NYUSH Library Logo"
                  style={{ filter: 'brightness(0) invert(1)', width: '100%', height: 'auto' }}
                />
              </a>
            </div>
            <div className="v3-spec v3-stage v3-stage--footer-dark media-logo-panel">
              <p className="media-label media-label-on-dark">Footer logo (short)</p>
              <a href="#home" style={{ display: 'inline-block', maxWidth: '240px' }}>
                <img
                  src="/assets/banners/logo_white_short.webp"
                  alt="NYU Shanghai"
                  width={1056}
                  height={250}
                  style={{ width: '100%', height: 'auto' }}
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

const catalogViews = ['specification', 'components', 'media', 'designs']

function readInitialView() {
  const param = new URLSearchParams(window.location.search).get('view')
  return catalogViews.includes(param) ? param : 'specification'
}

export default function App() {
  const [view, setView] = useState(readInitialView)
  const [barStatus, setBarStatus] = useState('')

  function switchView(next) {
    if (next === view) return
    const url = new URL(window.location.href)
    url.hash = ''
    url.searchParams.delete('ver')
    if (next === 'specification') url.searchParams.delete('view')
    else url.searchParams.set('view', next)
    window.history.replaceState(null, '', url.pathname + url.search)
    setView(next)
  }

  async function handleCopyAll() {
    await copyText(buildDesignMarkdown())
    setBarStatus('Copied')
    window.setTimeout(() => setBarStatus(''), 1200)
  }

  function handleExport() {
    downloadMarkdown(buildDesignMarkdown())
    setBarStatus('Exported')
    window.setTimeout(() => setBarStatus(''), 1200)
  }

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="top-bar-inner">
          <strong>RITS Design Language</strong>
          <nav className="view-tabs" aria-label="Catalog">
            <button
              type="button"
              className={view === 'specification' ? 'is-active' : undefined}
              aria-current={view === 'specification' ? 'page' : undefined}
              onClick={() => switchView('specification')}
            >
              Design specification
            </button>
            <button
              type="button"
              className={view === 'components' ? 'is-active' : undefined}
              aria-current={view === 'components' ? 'page' : undefined}
              onClick={() => switchView('components')}
            >
              Existing Components
            </button>
            <button
              type="button"
              className={view === 'media' ? 'is-active' : undefined}
              aria-current={view === 'media' ? 'page' : undefined}
              onClick={() => switchView('media')}
            >
              Media
            </button>
            <button
              type="button"
              className={view === 'designs' ? 'is-active' : undefined}
              aria-current={view === 'designs' ? 'page' : undefined}
              onClick={() => switchView('designs')}
            >
              Designs
            </button>
          </nav>
          <div className={`top-actions${view === 'specification' ? '' : ' is-hidden'}`} aria-hidden={view !== 'specification'}>
            {barStatus ? <span className="bar-status">{barStatus}</span> : null}
            <button type="button" onClick={handleCopyAll} tabIndex={view === 'specification' ? undefined : -1}>
              Copy
            </button>
            <button type="button" onClick={handleExport} tabIndex={view === 'specification' ? undefined : -1}>
              Export design.md
            </button>
          </div>
        </div>
      </header>

      <div className="app-views">
        <div
          className={`app-view${view === 'specification' ? ' is-active' : ''}`}
          aria-hidden={view !== 'specification'}
          {...(view !== 'specification' ? { inert: '' } : {})}
        >
          <SpecificationView />
        </div>
        <div
          className={`app-view${view === 'components' ? ' is-active' : ''}`}
          aria-hidden={view !== 'components'}
          {...(view !== 'components' ? { inert: '' } : {})}
        >
          <ComponentsView />
        </div>
        <div
          className={`app-view${view === 'media' ? ' is-active' : ''}`}
          aria-hidden={view !== 'media'}
          {...(view !== 'media' ? { inert: '' } : {})}
        >
          <MediaView />
        </div>
        <div
          className={`app-view${view === 'designs' ? ' is-active' : ''}`}
          aria-hidden={view !== 'designs'}
          {...(view !== 'designs' ? { inert: '' } : {})}
        >
          <DesignsView />
        </div>
      </div>
    </div>
  )
}
