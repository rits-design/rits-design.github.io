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
  PageMargins,
} from './components/index.js'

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
        <div className="spec-eyebrow"><span className="spec-slash" aria-hidden="true" />NYU Shanghai / Design System</div>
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
            {number === '02' ? <LayoutIllustration /> : number === '03' ? <ComponentSections /> : <div className="spec-section-body" aria-label={`${title} placeholder`} />}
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

function ComponentSections() {
  return <div className="spec-section-body spec-components-body">
    <section className="spec-component-section"><h3>Buttons</h3><p className="spec-note-text">Primary, Secondary, and Tertiary button variants.</p><div className="spec-button-group"><h4>Light background</h4><div className="spec-component-examples"><a className="btn btn-primary" href="#primary">Primary</a><a className="btn btn-secondary" href="#secondary">Secondary</a><a className="btn btn-black" href="#black">Tertiary</a></div></div><div className="spec-button-group spec-button-group-brand"><h4>Purple background</h4><div className="spec-component-examples"><a className="btn btn-light" href="#light">Primary</a><a className="btn btn-ghost" href="#ghost">Secondary</a><a className="btn btn-white" href="#white-on-purple">Tertiary</a></div></div></section>
    <section className="spec-component-section"><h3>Dropdowns &amp; search bar</h3><p className="spec-note-text">Category dropdown, news search, and searchable dropdown are separate components.</p><div className="spec-controls-example n2-spec"><CategoryDropdown /><NewsSearch /><SearchDropdown /></div></section>
  </div>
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
            Site header with top bar, logo, and nav — preserved as-is from <code>rits_home_v3.html</code>.
          </p>
        </header>
        <div className="component-preview">
          <Banner />
        </div>
      </section>

      <ComponentMatrix />

      <section id="page-margins" className="component-block">
        <header className="component-block-head">
          <h2>Page margins</h2>
          <p className="section-note">
            Left/right page margins around <code>max-width: 70rem</code> (<code>rits_home_v3 · rits_news_2 · article_v2</code>).
          </p>
        </header>
        <div className="component-preview">
          <PageMargins />
        </div>
      </section>

      <section id="footer" className="component-block">
        <header className="component-block-head">
          <h2>Footer</h2>
          <p className="section-note">
            Global footer, legal strip, copyright — preserved as-is from <code>rits_home_v3.html</code>.
          </p>
        </header>
        <div className="component-preview">
          <Footer />
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [view, setView] = useState('components')
  const [barStatus, setBarStatus] = useState('')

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
    <>
      <header className="top-bar">
        <div className="top-bar-inner">
          <strong>RITS Design Language</strong>
          <nav className="view-tabs" aria-label="Catalog">
            <button
              type="button"
              className={view === 'components' ? 'is-active' : undefined}
              aria-current={view === 'components' ? 'page' : undefined}
              onClick={() => setView('components')}
            >
              Components
            </button>
            <button
              type="button"
              className={view === 'specification' ? 'is-active' : undefined}
              aria-current={view === 'specification' ? 'page' : undefined}
              onClick={() => setView('specification')}
            >
              Design specification
            </button>
          </nav>
          <div className="top-actions">
            {barStatus ? <span className="bar-status">{barStatus}</span> : null}
            {view === 'specification' ? (
              <>
                <button type="button" onClick={handleCopyAll}>
                  Copy
                </button>
                <button type="button" onClick={handleExport}>
                  Export design.md
                </button>
              </>
            ) : null}
          </div>
        </div>
      </header>

      {view === 'components' ? <ComponentsView /> : <SpecificationView />}
    </>
  )
}
