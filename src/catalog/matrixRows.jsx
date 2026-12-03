import { useState } from 'react'
import footerHtml from '../components/footer.html?raw'
import './ritsHomeV3.css'
import './ritsNews2.css'
import './aiCommons.css'

const psbMatch = footerHtml.match(/src="(data:image\/png;base64,[^"]+)"/)
const PSB_ICON_SRC = psbMatch ? psbMatch[1] : ''

const noop = (e) => e.preventDefault()

function StageV3({ children, variant = 'light', className = '' }) {
  const variantClass = variant === 'light' ? '' : `v3-stage--${variant}`
  return (
    <div className={`v3-spec v3-stage ${variantClass} ${className}`.trim()}>
      {children}
    </div>
  )
}

function StageN2({ children, variant = 'light', className = '' }) {
  const variantClass = variant === 'light' ? '' : `v3-stage--${variant}`
  return (
    <div className={`n2-spec v3-stage ${variantClass} ${className}`.trim()}>
      {children}
    </div>
  )
}

function ServiceArrowIcon() {
  return (
    <span className="service-link-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 12h14" />
        <path d="M13 5l7 7-7 7" />
      </svg>
    </span>
  )
}

function HamburgerSpecimen() {
  const [open, setOpen] = useState(false)
  return (
    <div className="legacy-atom" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      <div
        className="Header__NavHamburgerCont-sc-954rq4-6 cmdyuk"
        onClick={() => setOpen((prev) => !prev)}
        role="button"
        tabIndex={0}
        aria-label="Toggle mobile menu"
        aria-expanded={open}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen((prev) => !prev)
          }
        }}
      >
        <div className={`Header__NavHamburger-sc-954rq4-5 jVUYoF${open ? ' open' : ''}`}>
          <span className="Header__NavHamburgerTopBar-sc-954rq4-3 lfEjNp" />
          <span className="Header__NavHamburgerBottomBar-sc-954rq4-4 cIdjlv" />
        </div>
      </div>
      <div className="Header__NavHamburgerCont-sc-954rq4-6 cmdyuk" aria-hidden="true">
        <div className="Header__NavHamburger-sc-954rq4-5 jVUYoF open">
          <span className="Header__NavHamburgerTopBar-sc-954rq4-3 lfEjNp" />
          <span className="Header__NavHamburgerBottomBar-sc-954rq4-4 cIdjlv" />
        </div>
      </div>
      <span style={{ fontSize: '0.75rem', color: '#E6D9F2' }}>
        {open ? 'Active (.open) — click to close' : 'Default — click to toggle .open'}
      </span>
    </div>
  )
}

function SearchTriggerSpecimen() {
  const [open, setOpen] = useState(false)
  return (
    <div className="legacy-atom">
      <div className="cFUiNM" style={{ justifyContent: 'flex-end', background: '#fff', border: '1px solid #D9D6E0' }}>
        {open ? (
          <form className="bWqSQr" onSubmit={noop}>
            <input placeholder="Search" autoComplete="off" name="query" />
          </form>
        ) : null}
        <button
          type="button"
          className="jsGBt"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle search input"
        >
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 512 512"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

function AllNyuOverlayPreview() {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="legacy-atom">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: expanded ? '0.75rem' : 0 }}>
        <nav className="kTxAEr" style={{ border: '1px solid #D9D6E0' }}>
          <button
            type="button"
            className="bHrgUf"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
          >
            <i className="hXTHVZ" />
            <span>All NYU</span>
          </button>
        </nav>
        <span style={{ fontSize: '0.75rem', color: '#55525F' }}>
          {expanded ? 'Showing overlay contents (.hIGVcu.open)' : 'Click "All NYU" to preview overlay contents'}
        </span>
      </div>
      {expanded ? (
        <div className="overlay-backdrop-sample">
          <div className="overlay-grid-sample" aria-hidden="true">
            <span /><span /><span /><span /><span />
            <span /><span /><span /><span /><span />
          </div>
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <div className="overlay-dash-h2">NYU Around the World</div>
              <a href="#nyu" className="overlay-campus-link" onClick={noop}>New York</a>
              <a href="#shanghai" className="overlay-campus-link" onClick={noop}>Shanghai</a>
              <a href="#abudhabi" className="overlay-campus-link" onClick={noop}>Abu Dhabi</a>
              <div style={{ marginTop: '0.5rem' }}>
                <a href="#accra" className="overlay-center-link" onClick={noop}>
                  Accra · Berlin · Buenos Aires · Florence · London · Madrid
                </a>
              </div>
            </div>
            <div>
              <div className="overlay-dash-h3">Schools</div>
              <a href="#as" className="overlay-center-link" onClick={noop}>Arts and Science</a>
              <a href="#cas" className="overlay-center-link" onClick={noop}>College of Arts and Science</a>
              <a href="#courant" className="overlay-center-link" onClick={noop}>Courant Institute of Mathematical Sciences</a>
              <a href="#tandon" className="overlay-center-link" onClick={noop}>Tandon School of Engineering</a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export const FILE_COLUMNS = [
  { id: 'rits_home_v3', label: 'rits_home_v3.html', status: 'populated' },
  { id: 'rits_news_2', label: 'rits_news_2.html', status: 'populated' },
  { id: 'rits_news_article_v2', label: 'rits_news_article_v2.html', status: 'populated' },
  { id: 'ai_commons', label: 'ai_commons', status: 'populated' },
]

export const CATEGORIES = [
  'All',
  'Buttons',
  'Hrefs / Links',
  'Texts & Headings',
  'Dropdowns & Overlays',
  'Divs, Cards & Paddings',
  'Badges, Media & Icons',
  'Header & Footer Atoms',
]

export const matrixRows = [
  // =========================================================================
  // BUTTONS
  // =========================================================================
  {
    id: 'btn-light',
    specCopied: true,
    category: 'Buttons',
    name: 'CTA Button — Light (`.btn.btn-light`)',
    selector: 'a.btn.btn-light',
    specs: [
      'min-height: 44px (--tap)',
      'padding: 0 24px (--space-5)',
      'border: 2px solid #fff · radius: 4px',
      'bg: #fff · color: #57068C · weight: 700',
      'hover: bg #F4EEF9 · color #3F0468',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="brand">
        <a className="btn btn-light" href="#book" onClick={noop}>
          Subscribe to RSS / Book a consultation
        </a>
      </StageV3>
    ),
  },
  {
    id: 'btn-ghost',
    specCopied: true,
    category: 'Buttons',
    name: 'CTA Button — Ghost (`.btn.btn-ghost`)',
    selector: 'a.btn.btn-ghost',
    specs: [
      'min-height: 44px (--tap)',
      'padding: 0 24px (--space-5)',
      'border: 2px solid #fff · radius: 4px',
      'bg: transparent · color: #fff · weight: 700',
      'hover: bg rgba(255,255,255,0.12)',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="brand">
        <a className="btn btn-ghost" href="#contact" onClick={noop}>
          Contact RITS
        </a>
      </StageV3>
    ),
  },
  {
    id: 'btn-primary-secondary-css',
    specCopied: true,
    category: 'Buttons',
    name: 'Button — Primary & Secondary (CSS-only in `<style>`)',
    selector: '.btn.btn-primary / .btn.btn-secondary',
    specs: [
      'Declared in rits_home_v3.html <style> L392–395 only',
      'min-height: 44px · padding: 0 24px · border: 2px',
      'primary: bg #57068C · hover #3F0468',
      'secondary: transparent · border/text #57068C · hover #F4EEF9',
    ],
    rits_home_v3: (
      <StageV3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a className="btn btn-primary" href="#primary" onClick={noop}>
            .btn-primary (CSS only)
          </a>
          <a className="btn btn-secondary" href="#secondary" onClick={noop}>
            .btn-secondary (CSS only)
          </a>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'btn-all-nyu',
    category: 'Buttons',
    name: 'Topbar Button — "All NYU"',
    selector: 'nav.kTxAEr > button.bHrgUf',
    specs: [
      'outer height: 36px · padding: 0 8px · bg: #fff',
      'button padding: 0 0.5rem',
      'hover: bg #57068c · color #fff',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="topbar">
        <div className="legacy-atom">
          <nav className="kTxAEr" style={{ border: '1px solid #D9D6E0' }}>
            <button type="button" className="bHrgUf"><i className="hXTHVZ" /><span>All NYU</span></button>
          </nav>
        </div>
      </StageV3>
    ),
    rits_home_v3: (
      <StageV3 variant="topbar">
        <div className="legacy-atom">
          <nav className="kTxAEr" style={{ border: '1px solid #D9D6E0' }}>
            <button type="button" className="bHrgUf">
              <i className="hXTHVZ" />
              <span>All NYU</span>
            </button>
          </nav>
        </div>
      </StageV3>
    ),
    rits_news_2: (
      <StageV3 variant="topbar">
        <div className="legacy-atom">
          <nav className="kTxAEr" style={{ border: '1px solid #D9D6E0' }}>
            <button type="button" className="bHrgUf">
              <i className="hXTHVZ" />
              <span>All NYU</span>
            </button>
          </nav>
        </div>
      </StageV3>
    ),
    rits_news_article_v2: <StageN2 variant="topbar"><nav className="kTxAEr"><button type="button" className="bHrgUf"><i className="hXTHVZ" /><span>All NYU</span></button></nav></StageN2>,
  },
  {
    id: 'btn-search-trigger',
    category: 'Buttons',
    name: 'Topbar Search Trigger (`.jsGBt`)',
    selector: 'div.SearchBar__SearchButton-sc-1js0zaz-3.jsGBt',
    specs: [
      'width: 36px · height: 36px (100% of bar)',
      'line-height: 2.4rem · text-align: center',
      'hover: bg #57068c · color #fff',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="topbar">
        <SearchTriggerSpecimen />
      </StageV3>
    ),
  },
  {
    id: 'btn-hamburger',
    category: 'Buttons',
    name: 'Mobile Hamburger Button (`.cmdyuk > .jVUYoF`)',
    selector: '.Header__NavHamburgerCont-sc-954rq4-6.cmdyuk > .jVUYoF',
    specs: [
      'width: 48px · height: 48px (<=1038px in Banner)',
      '2 spans (.lfEjNp / .cIdjlv): left 15px · 22px × 2px #fff · translateY(±3px)',
      'hover: bars #999 · .open: rotate(90deg) + rotate(±45deg)',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <HamburgerSpecimen />
      </StageV3>
    ),
  },
  {
    id: 'btn-overlay-close',
    category: 'Buttons',
    name: 'Overlay Close Buttons (`.bXDWgd` & `.cVVMxb`)',
    selector: '.bXDWgd (All NYU) / .cVVMxb (Search <=1038px)',
    specs: [
      'position: absolute · top: 20px · right: 50px',
      'font-size: 30px · line-height: 1 · color: #fff',
      'background: none · border: 0 · SVG 1em × 1em',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <button type="button" className="overlay-close-preview" aria-label="Close overlay preview">
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="15" y1="9" x2="9" y2="15" />
            <line x1="9" y1="9" x2="15" y2="15" />
          </svg>
        </button>
      </StageV3>
    ),
  },
  {
    id: 'n2-pagination-items',
    category: 'Buttons',
    name: 'Pagination Controls (`a`, `a[aria-current="page"]`, `span[aria-disabled]`, `span.dots`)',
    selector: '.pagination a / .pagination span.page / .pagination span.dots',
    specs: [
      'min-width: 44px · min-height: 44px · padding: 0 12px · radius: 4px',
      'default: 1px #8A8596 · #fff bg · #1B1A20 text · hover #57068C',
      'current: bg #57068C · #fff text · disabled: bg #F6F5F8 · border #D9D6E0',
      'dots: border 0 · padding 0 4px',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <nav className="pagination" aria-label="News pages preview">
          <ul>
            <li><span className="page" aria-disabled="true">««</span></li>
            <li><span className="page" aria-disabled="true">«</span></li>
            <li><a href="#p1" aria-current="page" onClick={noop}>1</a></li>
            <li><a href="#p2" onClick={noop}>2</a></li>
            <li><a href="#p3" onClick={noop}>3</a></li>
            <li><span className="dots" aria-hidden="true">…</span></li>
            <li><a href="#p51" onClick={noop}>51</a></li>
            <li><a href="#next" onClick={noop}>»</a></li>
            <li><a href="#last" onClick={noop}>»»</a></li>
          </ul>
        </nav>
      </StageN2>
    ),
  },

  // =========================================================================
  // HREFS / LINKS
  // =========================================================================
  {
    id: 'href-skip-link',
    category: 'Hrefs / Links',
    name: 'Skip Link (`a.skip-link`)',
    selector: 'a.skip-link',
    specs: [
      'top: -4rem (hidden) -> top: 12px on :focus',
      'bg: #1B1A20 · color: #fff · radius: 4px',
      'padding: 12px 16px · font-weight: 600',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3>
        <a className="skip-link is-preview-visible" href="#main" onClick={noop}>
          Skip to main content
        </a>
      </StageV3>
    ),
  },
  {
    id: 'href-base-anchor',
    category: 'Hrefs / Links',
    name: 'Base Anchor (`a` default rule)',
    selector: 'a (global base)',
    specs: [
      'color: #57068C · underline-thickness: 1px',
      'text-underline-offset: 0.18em',
      'hover: #3F0468 · underline-thickness: 2px',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3>
        <a href="#base" onClick={noop}>
          Default base link styling
        </a>
      </StageV3>
    ),
  },
  {
    id: 'href-header-library',
    category: 'Hrefs / Links',
    name: 'Header Topbar Library Link (`.gZvHVW`)',
    selector: 'a.Header__LibraryLink-sc-954rq4-12.gZvHVW',
    specs: [
      'font-family: Perstare · 16px · color: #656565',
      'margin-left: 30px · target="_blank"',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="topbar">
        <div className="legacy-atom bxFdKa" style={{ justifyContent: 'flex-start', alignItems: 'center' }}>
          <a className="gZvHVW" href="#library" onClick={noop}>
            Go to NYU Shanghai Library website
          </a>
        </div>
      </StageV3>
    ),
  },
  {
    id: 'href-header-nav-default',
    category: 'Hrefs / Links',
    name: 'Header Navigation Links — Default, Hover and Active',
    selector: 'a.dqctpZ (default / :hover / [aria-current="page"])',
    specs: [
      'font-family: Perstare · weight: 600 · color: #fff',
      'padding: 0.5rem 0 · border-bottom: 2px solid transparent',
      'hover and active: white 2px bottom border',
      'four site links shown together in one specimen',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <div className="legacy-atom" style={{ display: 'flex', gap: '1rem' }}>
          <a className="dqctpZ" href="#home" onClick={noop}>RITS Home</a>
          <a className="dqctpZ" href="#news" onClick={noop} style={{ borderBottomColor: '#fff' }}>News (hover)</a>
          <a className="dqctpZ" href="#contact" onClick={noop} aria-current="page">Contact (active)</a>
          <a className="dqctpZ" href="#about" onClick={noop}>About RITS</a>
        </div>
      </StageV3>
    ),
  },
  {
    id: 'href-overlay-campus',
    category: 'Hrefs / Links',
    name: 'All NYU Overlay — Campus Link (`.ivsDSa`)',
    selector: 'a.AllNYUOverlay__NyuLinksCampus-sc-uyrfjp-18.ivsDSa',
    specs: [
      'font-size: 21px · weight: 300 · color: #fff',
      'display: block · line-height: 2 (inherited from .bLozBb)',
    ],
    mergeAll: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <div className="overlay-backdrop-sample">
          <a href="#nyu" className="overlay-campus-link" onClick={noop}>New York</a>
          <a href="#shanghai" className="overlay-campus-link" onClick={noop}>Shanghai</a>
          <a href="#abudhabi" className="overlay-campus-link" onClick={noop}>Abu Dhabi</a>
        </div>
      </StageV3>
    ),
  },
  {
    id: 'href-overlay-center-school',
    category: 'Hrefs / Links',
    name: 'All NYU Overlay — Center & School Links (`.cCAHzg` & `.iKYnCK`)',
    selector: 'a.cCAHzg / a.iKYnCK',
    specs: [
      'font-size: 13px (<=500px .iKYnCK drops to 10px) · weight: 300 · color: #fff',
      '12 study-away centers (.cCAHzg) + 20 schools (.iKYnCK)',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <div className="overlay-backdrop-sample" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <a href="#accra" className="overlay-center-link" onClick={noop}>Accra (.cCAHzg)</a>
            <a href="#berlin" className="overlay-center-link" onClick={noop}>Berlin (.cCAHzg)</a>
          </div>
          <div>
            <a href="#as" className="overlay-center-link" onClick={noop}>Arts and Science (.iKYnCK)</a>
            <a href="#tandon" className="overlay-center-link" onClick={noop}>Tandon School of Engineering (.iKYnCK)</a>
          </div>
        </div>
      </StageV3>
    ),
  },
  {
    id: 'n2-href-breadcrumbs',
    category: 'Hrefs / Links',
    name: 'Breadcrumb Trail Links (`nav.breadcrumbs a`)',
    selector: 'nav.breadcrumbs ol li a',
    specs: [
      'padding-top: 16px · font-size: 13px · color: #55525F',
      'flex wrap · gap: 4px 8px · "/" separator (#8A8596)',
      'aria-current="page" on current item · .visually-hidden "(opens in a new tab)"',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <nav className="breadcrumbs" aria-label="Breadcrumb" style={{ paddingTop: 0 }}>
          <ol>
            <li><a href="#lib" onClick={noop}>NYU Shanghai Library</a></li>
            <li><a href="#home" onClick={noop}>RITS Home</a></li>
            <li><a href="#news" aria-current="page" onClick={noop}>News</a></li>
          </ol>
        </nav>
      </StageN2>
    ),
  },
  {
    id: 'n2-href-top-story-read',
    category: 'Hrefs / Links',
    name: 'Top Story Plain Read Link (`article.top-story > div > a`)',
    selector: 'article.top-story a (no .text-link, no arrow)',
    specs: [
      'Uses plain base <a> instead of .text-link "→" from rits_home_v3',
      'color: #57068C · underlined · includes .visually-hidden story title',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <a href="#top-read" onClick={noop}>
          Read the story<span className="visually-hidden">: DeepSeek Harness v0.2</span>
        </a>
      </StageN2>
    ),
  },

  // =========================================================================
  // TEXTS & HEADINGS
  // =========================================================================
  {
    id: 'text-kicker-hero',
    category: 'Texts & Headings',
    name: 'Kicker — Hero (`p.kicker` w/ `.source` + plain)',
    selector: '.home-hero .kicker',
    specs: [
      'font-size: 13px (0.8125rem) · weight: 600 · uppercase',
      'letter-spacing: 0.06em · gap: 4px 12px · margin-bottom: 8px',
      '.source: #57068C · secondary span: #55525F',
    ],
    rits_home_v3: (
      <StageV3>
        <p className="kicker">
          <span className="source">NYU Shanghai Library</span>
          <span>RITS</span>
        </p>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'text-kicker-featured',
    category: 'Texts & Headings',
    name: 'Kicker — Featured News (`.badge` + `.source` + `time`)',
    selector: '.kicker (featured)',
    specs: [
      '13px · weight: 600 · uppercase · tracking: 0.06em',
      'gap: 4px 12px · includes purple .badge pill',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3>
        <p className="kicker">
          <span className="badge">Featured</span>
          <span className="source">DeepSeek</span>
          <time dateTime="2026-09-30">September 30, 2026</time>
        </p>
      </StageV3>
    ),
  },
  {
    id: 'text-kicker-standard',
    category: 'Texts & Headings',
    name: 'Kicker — Standard News (`.source` + `time`)',
    selector: '.kicker',
    specs: [
      '13px · weight: 600 · uppercase · tracking: 0.06em',
      '.source: #57068C · time: #55525F',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3>
        <p className="kicker">
          <span className="source">OpenAI</span>
          <time dateTime="2026-09-30">September 30, 2026</time>
        </p>
      </StageV3>
    ),
  },
  {
    id: 'text-hero-h1',
    category: 'Texts & Headings',
    name: 'Hero H1 (`h1#hero-h`)',
    selector: '.home-hero h1',
    specs: [
      'font-size: clamp(1.75rem, 3vw, 2.25rem) (28px–36px)',
      'line-height: 1.2 · letter-spacing: -0.01em',
      'weight: 700 · max-width: 28ch · color: #1B1A20',
    ],
    rits_home_v3: (
      <StageV3>
        <h1 className="home-hero-h1">Research and Instructional Technology Services</h1>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'text-hero-lead',
    category: 'Texts & Headings',
    name: 'Hero Lead Paragraph (`.home-hero-lead`)',
    selector: 'p.home-hero-lead',
    specs: [
      'font-size: 1.0625rem (17px) · line-height: 1.6',
      'color: #55525F · margin-top: 12px · max-width: 36rem',
    ],
    rits_home_v3: (
      <StageV3>
        <p className="home-hero-lead" style={{ marginTop: 0 }}>
          RITS supports teaching, learning, and research at NYU Shanghai with consultations, workshops, digital tools, and bookable spaces.
        </p>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'text-services-h2',
    category: 'Texts & Headings',
    name: 'Services Inline Heading (`h2.services-inline-h`)',
    selector: 'h2.services-inline-h',
    specs: [
      'font-size: 0.9375rem (15px) · weight: 700 · leading: 1.2',
      'padding-bottom: 8px · margin-bottom: 12px',
      'border-bottom: 1px solid #D9D6E0',
    ],
    rits_home_v3: (
      <StageV3>
        <h2 className="services-inline-h" style={{ marginBottom: 0 }}>Services</h2>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'text-sidebar-h2',
    category: 'Texts & Headings',
    name: 'Sidebar Panel Heading (`h2.hero-feature-h`)',
    selector: 'h2.hero-feature-h',
    specs: [
      'font-size: 0.9375rem (15px) · weight: 700',
      'margin-bottom: 12px · NO border-bottom',
    ],
    rits_home_v3: (
      <StageV3>
        <h2 className="hero-feature-h" style={{ marginBottom: 0 }}>Latest news</h2>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'text-service-h3-p',
    category: 'Texts & Headings',
    name: 'Service Title (`h3`) & Description (`p`)',
    selector: '.service-body h3 / .service-body p',
    specs: [
      'h3: 20px (1.25rem) · weight: 700 · leading: 1.35 · gap: 0.4rem',
      'p: 15px (0.9375rem) · leading: 1.6 · color: #55525F',
      'container gap: 8px · max-width: 42rem',
    ],
    rits_home_v3: (
      <StageV3>
        <div className="service-body">
          <h3>
            <span className="service-title-text">Digital Scholarship</span>
            <ServiceArrowIcon />
          </h3>
          <p>Support for digital publishing, scholarly projects, and research workflows.</p>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'text-overlay-dash-headings',
    category: 'Texts & Headings',
    name: 'Overlay Dash Headings (`.iMOvxx` & `.hmToZr` + `.jVknek`)',
    selector: '.iMOvxx > .jVknek / .hmToZr > .jVknek',
    specs: [
      '.iMOvxx: 1.5em (24px) · bold · margin-block: 0.95238em',
      '.hmToZr: 1.17em (~18.7px) · bold · margin-block: 1.221em',
      '.jVknek: padding-left: 18px · ::before 12px × 1px white dash',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <div className="overlay-backdrop-sample" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div className="overlay-dash-h2">NYU Around the World</div>
          <div className="overlay-dash-h3">Schools</div>
        </div>
      </StageV3>
    ),
  },
  {
    id: 'n2-text-page-head',
    category: 'Texts & Headings',
    name: 'Page Head (`header.page-head h1` & `.meta`)',
    selector: '.page-head h1 / .page-head .meta',
    specs: [
      'padding-block: 24px (--space-5)',
      'h1: 39px (2.4375rem) · leading 1.2 · tracking -0.01em',
      '.meta: 15px (0.9375rem) · margin-top 8px · #55525F · inline link',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <header className="page-head" style={{ paddingBlock: 0 }}>
          <h1>All News</h1>
          <p className="meta">
            Showing 1–12 of 607 posts (page 1 of 51) · Curated by{' '}
            <a href="#curator" onClick={noop}>Utku Ege Tuluk</a>
          </p>
        </header>
      </StageN2>
    ),
  },
  {
    id: 'n2-text-section-title',
    category: 'Texts & Headings',
    name: 'Section Title (`h2.section-title`)',
    selector: 'h2.section-title',
    specs: [
      'font-size: 20px (1.25rem) · leading: 1.2 · padding-bottom: 12px · margin-bottom: 24px',
      'border-bottom: 2px solid #1B1A20',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <h2 className="section-title" style={{ marginBottom: 0 }}>Top story</h2>
      </StageN2>
    ),
  },
  {
    id: 'n2-text-top-story-copy',
    category: 'Texts & Headings',
    name: 'Top Story Title & Excerpt (`.top-story .story-title` & `.excerpt`)',
    selector: '.top-story .story-title / .top-story .excerpt',
    specs: [
      '.story-title: 31px (1.9375rem) · weight 700 · leading 1.35 · margin-block 12px',
      '.excerpt: 17px (1.0625rem) · #55525F · margin-bottom 16px (unclamped)',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <div className="top-story" style={{ display: 'block' }}>
          <h3 className="story-title" style={{ marginTop: 0 }}>
            <a href="#top-story" onClick={noop}>
              DeepSeek Harness v0.2 Ships as a Desktop App for macOS and Windows
            </a>
          </h3>
          <p className="excerpt" style={{ marginBottom: 0 }}>
            DeepSeek released DeepSeek Harness v0.2 on September 29, 2026, and with it the first official desktop installers for macOS (Apple silicon) and Windows.
          </p>
        </div>
      </StageN2>
    ),
  },
  {
    id: 'n2-text-card-clamped',
    category: 'Texts & Headings',
    name: 'Story Card & Latest Clamped Copy (3-line vs 2-line `.excerpt`)',
    selector: '.story-card .excerpt (3 lines) / .latest-item .excerpt (2 lines)',
    specs: [
      'Both titles: 20px (1.25rem) · weight 700',
      '.story-card .excerpt: 15px · -webkit-line-clamp: 3',
      '.latest-item .excerpt: 15px · -webkit-line-clamp: 2 · margin-bottom: 12px',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="story-card" style={{ gap: '0.25rem' }}>
            <h3 className="story-title"><a href="#c1" onClick={noop}>Story Card Title (20px)</a></h3>
            <p className="excerpt">
              3-line clamped excerpt: OpenAI introduced the Decisions API at DevDay on September 29, 2026 — an endpoint that does not write text at all. Developers define a question and a finite set of allowed answers, pass in text or an image as context, and get one of those answers back.
            </p>
          </div>
          <div className="latest-item" style={{ display: 'block', paddingBlock: 0, borderBottom: 0 }}>
            <h3 className="story-title" style={{ marginTop: 0 }}><a href="#l1" onClick={noop}>Latest Item Title (20px)</a></h3>
            <p className="excerpt" style={{ marginBottom: 0 }}>
              2-line clamped excerpt: Black Forest Labs released FLUX 3 Action on September 23, 2026 — a 7-billion-parameter, open-weight world action model that takes camera frames and returns motor commands.
            </p>
          </div>
        </div>
      </StageN2>
    ),
  },
  {
    id: 'n2-text-empty',
    category: 'Texts & Headings',
    name: 'Empty Filter State (`p.empty`)',
    selector: 'p.empty',
    specs: [
      'padding: 32px 0 (--space-6 0)',
      'color: #55525F (--color-text-muted)',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <p className="empty" style={{ paddingBlock: '0.5rem' }}>
          No stories match these filters. Try clearing the search or choosing another option.
        </p>
      </StageN2>
    ),
  },

  // =========================================================================
  // DROPDOWNS & OVERLAYS
  // =========================================================================
  {
    id: 'dd-nav-children',
    category: 'Dropdowns & Overlays',
    name: 'Header Nav Dropdown Menu (`.iaVGHB.children` CSS)',
    selector: 'ul.Header__NavMenuList-sc-954rq4-2.iaVGHB.children',
    specs: [
      'CSS in <style> (no nested children in DOM)',
      'bg: #fff · min-width: 10rem · border-top: 5px solid transparent',
      'box-shadow: 0 8px 8px rgba(0,0,0,0.75)',
      'item padding: 0.375rem 0.9375rem · hover bg #57068c + #fff text',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <div className="legacy-atom iaVGHB-preview">
          <span className="dqctpZ" aria-current="page">Hover Parent (CSS Pattern)</span>
          <ul className="iaVGHB-children-preview">
            <li><a href="#child-1" onClick={noop}>Submenu Item 1</a></li>
            <li><a href="#child-2" onClick={noop}>Submenu Item 2</a></li>
            <li><a href="#child-3" onClick={noop}>Submenu Item 3</a></li>
          </ul>
        </div>
      </StageV3>
    ),
  },
  {
    id: 'dd-search-input',
    category: 'Dropdowns & Overlays',
    name: 'Topbar Search Form & Overlay (`.bWqSQr input` / `.jghZLf`)',
    selector: 'form.SearchBar__SearchInput-sc-1js0zaz-1.bWqSQr > input',
    specs: [
      'input: height 26px · width 200px · padding 5px',
      'wrapper: padding 0 10px · radius 4px · opacity 0 -> 1 (.open)',
      '<=1038px: full-screen dark gradient overlay (.jghZLf), 1.5rem, transparent input',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3 variant="topbar">
        <div className="legacy-atom" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <form className="bWqSQr" onSubmit={noop} style={{ padding: 0 }}>
            <input placeholder="Search" autoComplete="off" name="query" />
          </form>
          <div className="overlay-backdrop-sample" style={{ padding: '1rem' }}>
            <div style={{ fontSize: '0.7rem', color: '#E6D9F2', marginBottom: '0.25rem' }}>Mobile Search Overlay (&lt;=1038px)</div>
            <input
              placeholder="Search"
              style={{ width: '100%', background: 'transparent', color: '#fff', border: 'none', borderBottom: '1px solid rgba(255,255,255,0.25)', fontSize: '1.5rem', padding: '0.25rem 0' }}
            />
          </div>
        </div>
      </StageV3>
    ),
  },
  {
    id: 'dd-all-nyu-overlay',
    category: 'Dropdowns & Overlays',
    name: 'All NYU Fullscreen Overlay (`.hIGVcu`)',
    selector: 'div.AllNYUOverlay__PopUpAllNyu1-sc-uyrfjp-2.hIGVcu',
    specs: [
      '100vh fixed · gradient #070411 -> #130407 (0.98) + map bg',
      '10-col grid: 10% width, border-left 1px rgba(255,255,255,0.07)',
      'headings (.jVknek): 12px white left dash · links: 21px campus / 13px centers & schools',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3 variant="topbar">
        <AllNyuOverlayPreview />
      </StageV3>
    ),
  },
  {
    id: 'n2-dropdown',
    specCopied: true,
    category: 'Dropdowns & Overlays',
    name: 'Custom Dropdown',
    selector: '.custom-dropdown / [aria-expanded] / .dropdown-menu',
    specs: ['custom trigger button with selected value and chevron', 'floating menu with selectable option rows and active state', 'replaces native select controls in the catalog specimen'],
    rits_home_v3: null,
    rits_news_2: <StageN2><div className="custom-dropdown-specimen"><button type="button" aria-expanded="true" className="custom-dropdown-trigger">Category <span>AI</span><span aria-hidden="true">⌄</span></button><div className="custom-dropdown-menu" role="listbox" aria-label="Category"><button type="button" role="option" aria-selected="true">AI</button><button type="button" role="option" aria-selected="false">Emerging Technologies</button><button type="button" role="option" aria-selected="false">Workshops</button></div></div></StageN2>,
  },
  {
    id: 'n2-search-bar',
    specCopied: true,
    category: 'Dropdowns & Overlays',
    name: 'Search Bar',
    selector: '.custom-search / input[type="search"] / button',
    specs: ['single search field with leading search icon and clear action', 'full-width responsive control with visible focus treatment', 'kept separate from the custom dropdown component'],
    rits_home_v3: null,
    rits_news_2: <StageN2><div className="custom-search-specimen"><label htmlFor="catalog-news-search">Search news</label><div className="custom-search"><span aria-hidden="true">⌕</span><input id="catalog-news-search" type="search" placeholder="Search by title, content, or source" /><button type="button" aria-label="Clear search">×</button></div></div></StageN2>,
  },

  // =========================================================================
  // DIVS, CARDS & PADDINGS
  // =========================================================================
  {
    id: 'div-hero-copy',
    category: 'Divs, Cards & Paddings',
    name: 'Hero Copy Container (`.home-hero-copy`)',
    selector: 'div.home-hero-copy',
    specs: [
      'max-width: 40rem (640px)',
      'Contains .kicker + h1 + .home-hero-lead',
    ],
    rits_home_v3: (
      <StageV3>
        <div className="home-hero-copy">
          <p className="kicker" style={{ marginBottom: '0.5rem' }}>
            <span className="source">NYU Shanghai Library</span>
            <span>RITS</span>
          </p>
          <h1 className="home-hero-h1">Research and Instructional Technology Services</h1>
          <p className="home-hero-lead">
            RITS supports teaching, learning, and research at NYU Shanghai with consultations, workshops, digital tools, and bookable spaces.
          </p>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'div-sidebar-article-variants',
    category: 'Divs, Cards & Paddings',
    name: 'Sidebar News Article Item — 3 Positional Variants',
    selector: '.hero-feature article (:first / middle / :last)',
    specs: [
      'grid · gap: 4px (--space-1)',
      '1st (:first-of-type): padding 0 0 12px · border-bottom 1px #D9D6E0',
      '2nd (middle): padding-block 12px · border-bottom 1px #D9D6E0',
      '3rd (:last-of-type): padding 12px 0 8px · border-bottom 0',
    ],
    rits_home_v3: (
      <StageV3>
        <div className="hero-feature" style={{ maxWidth: '20rem' }}>
          <div className="hero-feature-list">
            <article className="is-first">
              <a href="#a1" tabIndex={-1} aria-hidden="true" onClick={noop}>
                <div className="thumb"><img src="/assets/news/deepseek-harness.webp" alt="" /></div>
              </a>
              <p className="kicker"><span className="badge">Featured</span><span className="source">DeepSeek</span><time>September 30, 2026</time></p>
              <h3 className="story-title"><a href="#a1" onClick={noop}>DeepSeek Harness v0.2 Ships as a Desktop App for macOS and Windows</a></h3>
              <a className="text-link" href="#a1" onClick={noop}>Read the story <span className="arrow" aria-hidden="true">→</span></a>
            </article>
            <article>
              <a href="#a2" tabIndex={-1} aria-hidden="true" onClick={noop}>
                <div className="thumb"><img src="/assets/news/openai-decisions-api-1.jpg" alt="" /></div>
              </a>
              <p className="kicker"><span className="source">OpenAI</span><time>September 30, 2026</time></p>
              <h3 className="story-title"><a href="#a2" onClick={noop}>OpenAI’s Decisions API Picks Answers Instead of Writing Them</a></h3>
              <a className="text-link" href="#a2" onClick={noop}>Read the story <span className="arrow" aria-hidden="true">→</span></a>
            </article>
            <article className="is-last">
              <a href="#a3" tabIndex={-1} aria-hidden="true" onClick={noop}>
                <div className="thumb"><img src="/assets/news/nvidia-openshell-agent-sandbox-2.jpg" alt="" /></div>
              </a>
              <p className="kicker"><span className="source">NVIDIA</span><time>September 29, 2026</time></p>
              <h3 className="story-title"><a href="#a3" onClick={noop}>NVIDIA OpenShell Puts AI Agents in Kernel-Enforced Sandboxes</a></h3>
              <a className="text-link" href="#a3" onClick={noop}>Read the story <span className="arrow" aria-hidden="true">→</span></a>
            </article>
          </div>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'div-hero-feature-aside',
    category: 'Divs, Cards & Paddings',
    name: 'Latest News Sidebar Rail (`aside.hero-feature`)',
    selector: 'aside.hero-feature',
    specs: [
      'bg: #FFFFFF · border: 1px solid #D9D6E0 · radius: 4px',
      'padding: 12px (--space-3)',
      'Includes h2 + .hero-feature-list + .hero-feature-more',
    ],
    rits_home_v3: (
      <StageV3 variant="surface">
        <aside className="hero-feature" style={{ maxWidth: '20rem' }}>
          <h2 className="hero-feature-h">Latest news</h2>
          <div className="hero-feature-list">
            <article className="is-first is-last">
              <a href="#a1" tabIndex={-1} aria-hidden="true" onClick={noop}>
                <div className="thumb"><img src="/assets/news/deepseek-harness.webp" alt="" /></div>
              </a>
              <p className="kicker"><span className="badge">Featured</span><span className="source">DeepSeek</span><time>September 30, 2026</time></p>
              <h3 className="story-title"><a href="#a1" onClick={noop}>DeepSeek Harness v0.2 Ships as a Desktop App for macOS and Windows</a></h3>
              <a className="text-link" href="#a1" onClick={noop}>Read the story <span className="arrow" aria-hidden="true">→</span></a>
            </article>
          </div>
          <a className="text-link hero-feature-more" href="#news" onClick={noop}>
            All news <span className="arrow" aria-hidden="true">→</span>
          </a>
        </aside>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'div-services-section',
    category: 'Divs, Cards & Paddings',
    name: 'Services List Block (`div.services`) — All 7 Rows',
    selector: 'div.services#services > .service-list',
    specs: [
      'bg: transparent · padding: 0 · margin: 0',
      'h2.services-inline-h + 7 stacked a.service-row items',
      '1st row padding-top: 8px; rows 2–6 padding-block: 16px; row 7 border-bottom: 0',
    ],
    rits_home_v3: (
      <StageV3>
        <div className="services">
          <h2 className="services-inline-h">Services</h2>
          <div className="service-list">
            {[
              { href: '#data-services', img: 'data-services.png', title: 'Data Services', desc: 'Support for research data management, analysis, and visualization.', cls: 'is-first' },
              { href: '#digital-learning', img: 'digital-learning.png', title: 'Digital Learning', desc: 'Course design and instructional technology support for teaching and learning.', cls: '' },
              { href: '#digital-scholarship', img: 'digital-scholarship.png', title: 'Digital Scholarship', desc: 'Support for digital publishing, scholarly projects, and research workflows.', cls: '' },
              { href: '#digital-studio', img: 'digital-studio.png', title: 'Digital Studio', desc: 'Video, audio, and multimedia production from planning through final delivery.', cls: '' },
              { href: '#emerging-tech', img: 'emerging-technologies.png', title: 'Emerging Technologies', desc: 'Hands-on access to VR, 3D printing, and other tools in our innovation lab.', cls: '' },
              { href: '#genai', img: 'ai-guidance.png', title: 'GenAI', desc: 'Practical guidance and campus resources for using generative AI in teaching and research.', cls: '' },
              { href: '#interactive-spaces', img: 'interactive-spaces.png', title: 'Interactive Spaces', desc: 'Book immersive VR and XR rooms for classes, demos, and project work.', cls: 'is-last' },
            ].map((item) => (
              <a key={item.title} className={`service-row ${item.cls}`.trim()} href={item.href} onClick={noop}>
                <div className="service-media">
                  <img src={`/assets/services/${item.img}`} alt="" />
                </div>
                <div className="service-body">
                  <h3>
                    <span className="service-title-text">{item.title}</span>
                    <ServiceArrowIcon />
                  </h3>
                  <p>{item.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'div-home-hero-section',
    category: 'Divs, Cards & Paddings',
    name: 'Home Hero Section (`section.home-hero` + `.home-hero-grid`)',
    selector: 'section.home-hero > .container.home-hero-grid',
    specs: [
      'padding-block: 32px 48px (24px 32px <48em)',
      'border-bottom: 1px solid #D9D6E0',
      'grid: 1fr -> 1.55fr / 0.48fr at >=64em · gap: 32px -> 48px',
      'home-hero-main gap: 32px (24px <48em)',
    ],
    rits_home_v3: (
      <StageV3 variant="flush">
        <section className="home-hero" style={{ paddingInline: '1.5rem' }}>
          <div className="home-hero-grid">
            <div className="home-hero-main">
              <div className="home-hero-copy">
                <p className="kicker">
                  <span className="source">NYU Shanghai Library</span>
                  <span>RITS</span>
                </p>
                <h1 className="home-hero-h1">Research and Instructional Technology Services</h1>
                <p className="home-hero-lead">
                  RITS supports teaching, learning, and research at NYU Shanghai with consultations, workshops, digital tools, and bookable spaces.
                </p>
              </div>
              <div className="services">
                <h2 className="services-inline-h">Services</h2>
                <div className="service-list">
                  <a className="service-row is-first is-last" href="#data-services" onClick={noop}>
                    <div className="service-media">
                      <img src="/assets/services/data-services.png" alt="" />
                    </div>
                    <div className="service-body">
                      <h3>
                        <span className="service-title-text">Data Services</span>
                        <ServiceArrowIcon />
                      </h3>
                      <p>Support for research data management, analysis, and visualization.</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <aside className="hero-feature">
              <h2 className="hero-feature-h">Latest news</h2>
              <div className="hero-feature-list">
                <article className="is-first is-last">
                  <a href="#s1" tabIndex={-1} aria-hidden="true" onClick={noop}>
                    <div className="thumb"><img src="/assets/news/deepseek-harness.webp" alt="" /></div>
                  </a>
                  <p className="kicker"><span className="badge">Featured</span><span className="source">DeepSeek</span></p>
                  <h3 className="story-title"><a href="#s1" onClick={noop}>DeepSeek Harness v0.2</a></h3>
                  <a className="text-link" href="#s1" onClick={noop}>Read the story <span className="arrow" aria-hidden="true">→</span></a>
                </article>
              </div>
              <a className="text-link hero-feature-more" href="#news" onClick={noop}>
                All news <span className="arrow" aria-hidden="true">→</span>
              </a>
            </aside>
          </div>
        </section>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'div-cta-band',
    category: 'Divs, Cards & Paddings',
    name: 'CTA Band',
    selector: 'section CTA treatments · Home / News / AI Commons',
    specs: [
      'margin-top: 0 (overrides .cta 64px) · bg: #57068C',
      'padding-block: 48px (--space-7)',
      'grid: 1fr -> 1fr auto at >=48em · gap: 16px -> 32px',
    ],
    rits_home_v3: null,
    rits_news_2: null,
    rits_news_article_v2: null,
    ai_commons: null,
    mergeAllFiles: true,
    sharedSpecimen: (
      <div className="cta-treemap">
        <StageV3 variant="flush">
          <section className="cta-specimen">
            <div className="cta-specimen-grid"><div><p className="matrix-example-label">Example 1 · Home CTA</p><h2>Have a project in mind?</h2><p>RITS can help you find the right tool, space, or specialist.</p></div><div className="cta-actions"><a className="btn btn-light" href="#consult" onClick={noop}>Book a consultation</a><a className="btn btn-ghost" href="#contact" onClick={noop}>Contact RITS</a></div></div>
          </section>
        </StageV3>
        <StageN2 variant="flush">
          <section className="cta-news"><div className="cta-news-grid"><div><p className="matrix-example-label">Example 2 · News + Article CTA</p><h2>Never miss a RITS update</h2><p>Subscribe to the RSS feed for AI, emerging technology, and digital scholarship news curated for the NYU Shanghai community.</p></div><div className="cta-actions"><a className="btn btn-light" href="#rss" onClick={noop}>Subscribe to RSS</a><a className="btn btn-ghost" href="#contact" onClick={noop}>Contact RITS</a></div></div></section>
        </StageN2>
        <div className="air-commons-specimen"><p className="matrix-example-label">Example 3 · AI Commons Help and Contact</p><section className="air-contact"><div><span className="air-eyebrow"><span className="air-slash" />Help &amp; Contact</span><h3>Not sure where to start?</h3><p>RITS can point you to the right resource, workshop, or person. Questions about AI in a course are welcome.</p></div><div className="air-contact-buttons"><a className="air-btn air-btn-inverse" href="mailto:shanghai.genai@nyu.edu">Email shanghai.genai@nyu.edu</a></div></section></div>
      </div>
    ),
  },
  {
    id: 'n2-div-top-story',
    category: 'Divs, Cards & Paddings',
    name: 'Top Story Feature Block (`article.top-story`)',
    selector: 'article.top-story',
    specs: [
      'grid · 1fr -> 7fr 5fr at >=56em · gap: 20px -> 32px · align-items: start',
      'thumb: 16/10 aspect-ratio · order: -1 at >=56em (image left)',
      'content: .kicker + h3 (31px) + .excerpt (17px) + plain <a> + ul.tags',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <article className="top-story" style={{ gridTemplateColumns: '7fr 5fr', gap: '1.25rem' }}>
          <div>
            <p className="kicker"><span className="badge" style={{ color: '#fff', background: 'var(--color-brand)', padding: '0.125rem var(--space-2)', borderRadius: 'var(--radius)' }}>Featured</span><span className="source">DeepSeek</span><time>September 30, 2026</time></p>
            <h3 className="story-title" style={{ fontSize: '1.35rem' }}><a href="#top" onClick={noop}>DeepSeek Harness v0.2 Ships as a Desktop App</a></h3>
            <p className="excerpt" style={{ fontSize: '0.9375rem' }}>DeepSeek released DeepSeek Harness v0.2 with official desktop installers for macOS and Windows.</p>
            <a href="#top" onClick={noop}>Read the story</a>
            <ul className="tags"><li className="tag">Agents &amp; tooling</li></ul>
          </div>
          <a href="#top" tabIndex={-1} aria-hidden="true" style={{ order: -1 }} onClick={noop}>
            <div className="thumb"><img src="/assets/news/deepseek-harness.webp" alt="" /></div>
          </a>
        </article>
      </StageN2>
    ),
  },
  {
    id: 'n2-div-story-row',
    category: 'Divs, Cards & Paddings',
    name: 'Three-Story Card Row (`div.story-row > article.story-card`)',
    selector: '.story-row / .story-card',
    specs: [
      'grid: 1fr -> repeat(3, 1fr) at >=48em · gap: 32px 20px',
      '.story-card: flex column · gap: 12px · 16:9 thumb + kicker + h3 (20px) + 3-line excerpt',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <div className="story-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
          {[
            { img: 'openai-decisions-api-1.jpg', src: 'OpenAI', title: 'Decisions API' },
            { img: 'nvidia-openshell-agent-sandbox-2.jpg', src: 'NVIDIA', title: 'OpenShell Sandbox' },
            { img: 'deepseek-harness.webp', src: 'DeepSeek', title: 'Harness v0.2' },
          ].map((c) => (
            <article key={c.title} className="story-card">
              <a href="#c" tabIndex={-1} aria-hidden="true" onClick={noop}>
                <div className="thumb"><img src={`/assets/news/${c.img}`} alt="" /></div>
              </a>
              <p className="kicker"><span className="source">{c.src}</span></p>
              <h3 className="story-title" style={{ fontSize: '1rem' }}><a href="#c" onClick={noop}>{c.title}</a></h3>
              <p className="excerpt" style={{ fontSize: '0.8125rem' }}>Three-line clamped summary preview inside the 3-up curated story row.</p>
            </article>
          ))}
        </div>
      </StageN2>
    ),
  },
  {
    id: 'n2-div-latest-list',
    category: 'Divs, Cards & Paddings',
    name: 'Latest List Items (`article.latest-item` — First vs Standard)',
    selector: 'article.latest-item (:first-child vs subsequent)',
    specs: [
      'grid: 1fr -> 12rem 1fr at >=40em · gap: 16px -> 24px',
      ':first-child: padding-top: 0; others: padding-block: 24px',
      'border-bottom: 1px solid #D9D6E0 · thumb + kicker + h3 (20px) + 2-line excerpt + tags',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <div>
          <article className="latest-item is-first" style={{ gridTemplateColumns: '8rem 1fr', gap: '1rem' }}>
            <a href="#l1" tabIndex={-1} aria-hidden="true" onClick={noop}>
              <div className="thumb"><img src="/assets/news/openai-decisions-api-1.jpg" alt="" /></div>
            </a>
            <div>
              <p className="kicker"><span className="source">OpenAI</span><time>September 30, 2026</time></p>
              <h3 className="story-title" style={{ fontSize: '1.05rem' }}><a href="#l1" onClick={noop}>OpenAI’s Decisions API Picks Answers</a></h3>
              <p className="excerpt">2-line clamped excerpt inside the Latest feed list.</p>
              <ul className="tags"><li className="tag">Agents &amp; tooling</li></ul>
            </div>
          </article>
          <article className="latest-item" style={{ gridTemplateColumns: '8rem 1fr', gap: '1rem', borderBottom: 0, paddingBottom: 0 }}>
            <a href="#l2" tabIndex={-1} aria-hidden="true" onClick={noop}>
              <div className="thumb"><img src="/assets/news/nvidia-openshell-agent-sandbox-2.jpg" alt="" /></div>
            </a>
            <div>
              <p className="kicker"><span className="source">NVIDIA</span><time>September 29, 2026</time></p>
              <h3 className="story-title" style={{ fontSize: '1.05rem' }}><a href="#l2" onClick={noop}>NVIDIA OpenShell Sandboxes</a></h3>
              <p className="excerpt">2-line clamped excerpt on subsequent row with 24px top padding.</p>
              <ul className="tags"><li className="tag">Agents &amp; tooling</li></ul>
            </div>
          </article>
        </div>
      </StageN2>
    ),
  },
  // ARTICLE PAGE COMPONENTS — specimens transcribed from rits_news_article_v2.html
  {
    id: 'article-story-header', category: 'Texts & Headings', name: 'Article Header and Metadata', selector: '.story-head / .story-headline / .story-meta',
    specs: ['story-head max-width: 48rem', 'headline: 31px, 39px at 48em; line-height 1.2; tracking -0.015em', 'meta: top rule, 16px top padding, 15px text; byline weight 600'],
    rits_home_v3: null, rits_news_2: <StageN2><header className="page-head"><h1>News</h1><p className="meta">Research, technology and digital scholarship</p></header></StageN2>,
    rits_news_article_v2: <StageN2><article className="story"><header className="story-head"><p className="kicker"><span className="badge">Intermediate</span><span className="source">AI</span></p><h1 className="story-headline">DeepSeek Harness v0.2 Ships as a Desktop App for macOS and Windows</h1><div className="story-meta"><p><time dateTime="2026-09-30">September 30, 2026</time></p><p className="meta-sep" aria-hidden="true">·</p><p className="byline"><a href="#byline" onClick={noop}>Provided by Utku Ege Tuluk<span className="visually-hidden"> (opens in a new tab)</span></a></p></div><ul className="tags" aria-label="Tags"><li className="tag">agentic ai</li><li className="tag">ai agents</li><li className="tag">deepseek</li><li className="tag">open source</li></ul></header></article></StageN2>,
  },
  {
    id: 'article-body-prose', category: 'Texts & Headings', name: 'Article Prose — Lead, Headings, Lists and Inline Code', selector: '.story-body.prose',
    specs: ['body max-width 42rem; following siblings margin-top 16px', 'Heading 1: 39px/1.2; Subheading 1 lead: 20px/1.55', 'Body descriptions: 17px/1.7; section headings: 25px then 20px', 'lists use spaced rows; inline code: monospace 0.88em with surface, border and 4px radius'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><div className="story-body prose"><h1>Heading 1</h1><p className="lead">Subheading 1</p><p>Body 1 / description 1</p><h2>Heading 2</h2><p>Body 2 / description 2</p><ul><li>List item</li></ul><code>Inline code</code></div></StageN2>,
  },
  {
    id: 'article-figure-caption', category: 'Badges, Media & Icons', name: 'Article Figure, Image and Caption', selector: '.prose figure / figure img / figcaption',
    specs: ['figure margin-block 24px; images full width, auto height, 4px radius', 'caption margin-top 8px, 13px muted', '.is-empty figure hidden; image failure adds .is-empty'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><figure><img src="/assets/news/deepseek-harness.webp" alt="DeepSeek Harness plugin manager in dark theme, listing six official plugins and an Add plugin button." width="2560" height="1600" decoding="async" onError={noop} /><figcaption>Image credit: <a href="#source" onClick={noop}>DeepSeek Harness<span className="visually-hidden"> (opens in a new tab)</span></a></figcaption></figure><figure><img src="/assets/news/deepseek-harness.webp" alt="DeepSeek Harness trajectory view: a colour-coded timeline of turns and tool calls, entries below and a detail panel." width="2560" height="1600" loading="lazy" decoding="async" onError={noop} /><figcaption>The trajectory view logs every model turn and tool call in a session. Image credit: <a href="#source" onClick={noop}>DeepSeek Harness<span className="visually-hidden"> (opens in a new tab)</span></a></figcaption></figure></StageN2>,
  },
  {
    id: 'article-data-table', category: 'Divs, Cards & Paddings', name: 'Article Data Table and Caption', selector: '.prose .table-wrap / table / caption / th / td',
    specs: ['horizontal overflow wrapper; full width collapsed borders', 'cells: 12px padding, bottom border, top aligned', 'caption uppercase 13px; header bottom border 2px; final row no border'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><div className="table-wrap"><table><caption>Harness v0.2 at a glance</caption><thead><tr><th scope="col">Specification</th><th scope="col">Detail</th></tr></thead><tbody><tr><th scope="row">Default model</th><td>DeepSeek-V4.1-Flash</td></tr><tr><th scope="row">Install options</th><td>macOS <code>.dmg</code>, Windows <code>.exe</code>, or browser UI via <code>npx @deepseek-ai/dsh web</code></td></tr><tr><th scope="row">Third-party providers</th><td><code>anthropic</code>, <code>openai</code>, <code>moonshotai</code> for Kimi, and <code>zai</code> for GLM</td></tr><tr><th scope="row">License</th><td>MIT</td></tr><tr><th scope="row">Status</th><td>Developer preview</td></tr><tr><th scope="row">Level</th><td>Intermediate</td></tr></tbody></table></div></StageN2>,
  },
  {
    id: 'article-blockquote-sources', category: 'Divs, Cards & Paddings', name: 'Article Blockquote and Sources Box', selector: '.prose blockquote / .prose .sources',
    specs: ['quote: 24px block margin, 16px/24px padding, tint background, 4px violet left border', 'quote text 20px; cite 15px muted', 'sources: margin-top 32px, surface background, dash list'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><section className="sources" aria-labelledby="article-sources"><h2 id="article-sources">Sources</h2><ul><li><a href="#source" onClick={noop}>DeepSeek Harness product page and downloads<span className="visually-hidden"> (opens in a new tab)</span></a></li><li><a href="#releases" onClick={noop}>DeepSeek Harness GitHub releases (v0.1.7-rc.2, v0.2.0-rc.1, v0.2.0-rc.2)<span className="visually-hidden"> (opens in a new tab)</span></a></li><li><a href="#safety" onClick={noop}>DeepSeek Harness safety notice<span className="visually-hidden"> (opens in a new tab)</span></a></li><li><a href="#providers" onClick={noop}>DeepSeek Harness model configuration guide<span className="visually-hidden"> (opens in a new tab)</span></a></li><li><a href="#chaincatcher" onClick={noop}>ChainCatcher: DeepSeek Harness v0.2 preview version released<span className="visually-hidden"> (opens in a new tab)</span></a></li></ul></section></StageN2>,
  },
  {
    id: 'article-aside-toc-keypoints', category: 'Divs, Cards & Paddings', name: 'Article Aside — Table of Contents and Key Points', selector: '.story-aside / .toc / .keypoints',
    specs: ['aside grid gap 24px; sticky at 64em with 16px top offset', 'TOC bordered rounded box; active link violet with 2px left marker', 'keypoints surface panel, 3px top rule; circular bullets'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><aside className="story-aside" aria-label="Article tools"><nav className="toc" aria-labelledby="toc-h"><h2 className="aside-h" id="toc-h">On this page</h2><ol><li><a href="#what-shipped" onClick={noop}>What Shipped</a></li><li><a href="#still-a-developer-preview" onClick={noop}>Still a Developer Preview</a></li><li><a href="#what-this-means" onClick={noop}>What This Means</a></li></ol></nav><div className="keypoints"><h2 className="aside-h">Key points</h2><ul><li>The code is still MIT-licensed and still carries the developer-preview label, and the repository has passed 240,000 GitHub stars since it opened on August 13.</li><li>The desktop build bundles its own Node runtime.</li><li>According to DeepSeek’s product page, the default model is DeepSeek-V4.1-Flash.</li><li>OAuth sign-in providers such as Codex are not supported yet.</li><li>The agent reads and writes whatever folder it is given, so the safety notice’s advice to use a dedicated workspace applies to lab machines as much as to production servers.</li></ul></div></aside></StageN2>,
  },
  {
    id: 'article-related-nav', category: 'Divs, Cards & Paddings', name: 'Related Story Cards and Previous / Next Navigation', selector: '.story-row .story-card / .story-nav',
    specs: ['related cards: 2 columns at 48em, 4 at 64em; image 16:9', 'card kicker sentence case; title and excerpt follow story card atoms', 'prev/next: 2 columns at 40em; bordered cards with tinted hover; next aligned right'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><section aria-labelledby="related-h"><h2 className="section-title" id="related-h">Related stories</h2><div className="story-row"><article className="story-card"><a href="#related-1" tabIndex={-1} aria-hidden="true" onClick={noop}><div className="thumb"><img src="/assets/news/deepseek-harness.webp" alt="" loading="lazy" decoding="async" onError={noop} /></div></a><p className="kicker"><span className="tag">DeepSeek</span><time dateTime="2026-08-14">August 14, 2026</time></p><h3 className="story-title"><a href="#related-1" onClick={noop}>DeepSeek Open-Sources Harness, an All-Plugin Agent Runtime</a></h3><p className="excerpt">The v0.1 launch and the Cordis architecture underneath</p></article><article className="story-card"><a href="#related-2" tabIndex={-1} aria-hidden="true" onClick={noop}><div className="thumb"><img src="/assets/news/deepseek-harness.webp" alt="" loading="lazy" decoding="async" onError={noop} /></div></a><p className="kicker"><span className="tag">DeepSeek</span><time dateTime="2026-09-11">September 11, 2026</time></p><h3 className="story-title"><a href="#related-2" onClick={noop}>DeepSeek V4.1-Flash: 552B Params, 890 Bytes of KV Cache Per Token</a></h3><p className="excerpt">The default model in Harness</p></article><article className="story-card"><a href="#related-3" tabIndex={-1} aria-hidden="true" onClick={noop}><div className="thumb"><img src="/assets/news/nvidia-openshell-agent-sandbox-2.jpg" alt="" loading="lazy" decoding="async" onError={noop} /></div></a><p className="kicker"><span className="tag">NVIDIA</span><time dateTime="2026-09-29">September 29, 2026</time></p><h3 className="story-title"><a href="#related-3" onClick={noop}>NVIDIA OpenShell Puts AI Agents in Kernel-Enforced Sandboxes</a></h3><p className="excerpt">Another approach to the sandboxing problem Harness’s safety notice flags</p></article><article className="story-card"><a href="#related-4" tabIndex={-1} aria-hidden="true" onClick={noop}><div className="thumb"><img src="/assets/news/deepseek-harness.webp" alt="" loading="lazy" decoding="async" onError={noop} /></div></a><p className="kicker"><span className="tag">JetBrains</span><time dateTime="2026-08-25">August 25, 2026</time></p><h3 className="story-title"><a href="#related-4" onClick={noop}>JetBrains Ships Junie Local: A 27B Coding Agent That Runs Offline</a></h3><p className="excerpt">A desktop coding agent that runs entirely on-device</p></article></div></section><nav className="story-nav" aria-label="More stories"><a href="#previous" onClick={noop}><span className="nav-label">Previous story</span><span className="nav-title">OpenAI’s Decisions API Picks Answers Instead of Writing Them</span></a><a className="is-next" href="#next" onClick={noop}><span className="nav-label">Next story</span><span className="nav-title">OpenAI Launches Dots, Always-On Agents Powered by GPT-6 Astra</span></a></nav></StageN2>,
  },
  {
    id: 'article-progress-skip',
    category: 'Header & Footer Atoms',
    name: 'Reading Progress and Skip Link',
    selector: '.progress-track / .progress-bar / .skip-link',
    specs: ['fixed top reading indicator with data-progress hook', 'skip link targets #main and moves into view on focus'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><div className="progress-track" aria-hidden="true"><div className="progress-bar" data-progress="true" /></div><a className="skip-link" href="#main">Skip to main content</a></StageN2>,
  },
  {
    id: 'article-main-layout',
    category: 'Divs, Cards & Paddings',
    name: 'Article Main and Story Layout',
    selector: 'main#main > .container > article.story > .story-layout',
    specs: ['main receives keyboard focus target for skip link', 'container max-width with article body and tools aside grid', 'story layout combines .story-body.prose and .story-aside'],
    rits_home_v3: null, rits_news_2: null,
    rits_news_article_v2: <StageN2><main id="main" tabIndex={-1}><div className="container"><article className="story"><div className="story-layout"><div className="story-body prose"><p className="lead">Article body column</p></div><aside className="story-aside" aria-label="Article tools"><nav className="toc"><h2 className="aside-h">On this page</h2><ol><li><a href="#what-shipped" onClick={noop}>What Shipped</a></li></ol></nav></aside></div></article></div></main></StageN2>,
  },
  {
    id: 'air-preview-navigation',
    category: 'Header & Footer Atoms',
    name: 'AI Commons Preview Navigation',
    selector: 'nav.preview-bar',
    specs: ['sticky preview-only navigation bar', 'mono uppercase status label and Hub, Community, Open Resources, Tools & Services links'],
    rits_home_v3: null, rits_news_2: null, rits_news_article_v2: null,
    ai_commons: <div className="air-commons-specimen"><nav className="preview-bar"><span>V3-PERSTARE · NYU Perstare · preview only</span><a href="#hub" onClick={noop}>Hub</a><a href="#internal" onClick={noop}>Community</a><a href="#external" onClick={noop}>Open Resources</a><a href="#tools" onClick={noop}>Tools &amp; Services</a></nav></div>,
  },
  {
    id: 'air-commons-masthead',
    category: 'Texts & Headings',
    name: 'AI Commons Editorial Masthead',
    selector: '.air-top / .air-eyebrow / .air-display / .air-intro',
    specs: ['1200px max width; responsive 56–120px top spacing', 'oversized display type with violet emphasized word', 'monospace eyebrow with slash motif and muted intro'],
    rits_home_v3: null, rits_news_2: null, rits_news_article_v2: null,
    ai_commons: <div className="air-commons-specimen"><header className="air-top"><span className="air-eyebrow"><span className="air-slash" />NYU Shanghai</span><h1 className="air-display">AI <em>Commons</em></h1><p className="air-intro">Workshops, learning resources, policies, and tools for learning, teaching, and working with generative AI at NYU Shanghai — all in one place.</p></header></div>,
  },
  {
    id: 'air-commons-resource-index',
    category: 'Hrefs / Links',
    name: 'AI Resource Index Links',
    selector: 'nav.air-index > a.air-row',
    specs: ['four numbered destinations with title, description, metadata and arrow icon', 'responsive grid rows with hairline dividers and lilac hover background', 'Community Resources, Recommended Open Resources, AI Policy & Responsibility, Tools & Services'],
    rits_home_v3: null, rits_news_2: null, rits_news_article_v2: null,
    ai_commons: <div className="air-commons-specimen"><nav className="air-index" aria-label="AI resources sections"><div className="air-index-label">Index — 04 sections</div><a className="air-row" href="#internal" onClick={noop}><span className="air-row-num">01</span><span className="air-row-main"><span className="air-row-title">Community Resources</span><span className="air-row-desc">Workshops, podcasts, videos, and LibGuides created by NYU Shanghai units — RITS, the Library, CTL, and more.</span></span><span className="air-row-meta">NYU Shanghai</span><span className="air-row-arrow"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></span></a><a className="air-row" href="#external" onClick={noop}><span className="air-row-num">02</span><span className="air-row-main"><span className="air-row-title">Recommended Open Resources</span><span className="air-row-desc">Self-paced courses and platforms — NYU Shanghai Mini Course, LinkedIn Learning, and other vetted external material.</span></span><span className="air-row-meta">Online courses</span><span className="air-row-arrow"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></span></a><a className="air-row" href="#policy" onClick={noop}><span className="air-row-num">03</span><span className="air-row-main"><span className="air-row-title">AI Policy &amp; Responsibility</span><span className="air-row-desc">NYU’s policies and guidance on responsible AI use — academic integrity, classroom rules, and data privacy.</span></span><span className="air-row-meta">RITS policy page</span><span className="air-row-arrow"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></span></a><a className="air-row" href="#tools" onClick={noop}><span className="air-row-num">04</span><span className="air-row-main"><span className="air-row-title">Tools &amp; Services</span><span className="air-row-desc">AI tools and services available through NYU and RITS, plus what to know before setting up external tools on your own.</span></span><span className="air-row-meta">Directory</span><span className="air-row-arrow"><svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></span></a></nav></div>,
  },
  // =========================================================================
  // BADGES, MEDIA & ICONS
  // =========================================================================
  {
    id: 'media-badge',
    category: 'Badges, Media & Icons',
    name: 'Featured Badge (`span.badge`)',
    selector: 'span.badge / .top-story .badge',
    specs: [
      'bg: #57068C · color: #fff · radius: 4px',
      'padding: 2px 8px (0.125rem 0.5rem)',
      '13px · weight: 600 · uppercase · tracking: 0.06em',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3>
        <span className="kicker">
          <span className="badge">Featured</span>
        </span>
      </StageV3>
    ),
  },
  {
    id: 'media-service-icons',
    category: 'Badges, Media & Icons',
    name: 'Service Media Thumbnails (`.service-media` — Desktop 5rem vs Mobile 4rem)',
    selector: '.service-media (80px >=48em / 64px <48em)',
    specs: [
      'width: 5rem (80px) -> 4rem (64px) <48em',
      'aspect-ratio: 1 / 1 · radius: 2px · object-fit: contain',
      '7 PNG service illustrations',
    ],
    rits_home_v3: (
      <StageV3>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: '0.75rem' }}>
          {[
            'data-services.png',
            'digital-learning.png',
            'digital-scholarship.png',
            'digital-studio.png',
            'emerging-technologies.png',
            'ai-guidance.png',
            'interactive-spaces.png',
          ].map((file) => (
            <div key={file} className="service-media" style={{ border: '1px dashed #D9D6E0' }} title={`${file} (5rem)`}>
              <img src={`/assets/services/${file}`} alt={file} />
            </div>
          ))}
          <div className="service-media service-media--sm" style={{ border: '1px dashed #57068C' }} title="Mobile size (4rem)">
            <img src="/assets/services/data-services.png" alt="4rem mobile size" />
          </div>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'media-news-thumbs',
    category: 'Badges, Media & Icons',
    name: 'Sidebar News Thumbnail (`.hero-feature .thumb` — `16:9`, `max-height: 7.5rem`)',
    selector: '.hero-feature .thumb / .thumb.is-empty',
    specs: [
      'aspect-ratio: 16 / 9 · max-height: 7.5rem (120px)',
      'radius: 4px · bg: #2A1A3B · object-fit: cover',
      '.is-empty::after: linear-gradient(135deg, #57068C, #2A1A3B)',
    ],
    rits_home_v3: (
      <StageV3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(9rem, 1fr))', gap: '0.75rem' }}>
          <div className="thumb" style={{ maxHeight: '7.5rem' }}>
            <img src="/assets/news/deepseek-harness.webp" alt="DeepSeek" />
          </div>
          <div className="thumb" style={{ maxHeight: '7.5rem' }}>
            <img src="/assets/news/openai-decisions-api-1.jpg" alt="OpenAI" />
          </div>
          <div className="thumb is-empty" style={{ maxHeight: '7.5rem' }} title=".thumb.is-empty fallback" />
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'n2-media-thumbs',
    category: 'Badges, Media & Icons',
    name: 'News Feed Thumbnails (`.top-story .thumb` `16:10` & `.thumb` `16:9` unclipped)',
    selector: '.top-story .thumb (16/10) / .story-card .thumb & .latest-item .thumb (16/9)',
    specs: [
      '.top-story .thumb: aspect-ratio 16/10 · no max-height cap',
      '.story-card / .latest-item .thumb: aspect-ratio 16/9 · no max-height cap',
      'radius: 4px · fallback .is-empty gradient',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div>
            <div style={{ fontSize: '0.6875rem', color: '#55525F', marginBottom: '0.25rem' }}>16 / 10 (.top-story)</div>
            <div className="thumb" style={{ aspectRatio: '16 / 10' }}>
              <img src="/assets/news/deepseek-harness.webp" alt="16:10 top story" />
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.6875rem', color: '#55525F', marginBottom: '0.25rem' }}>16 / 9 (.story-card / .latest)</div>
            <div className="thumb">
              <img src="/assets/news/nvidia-openshell-agent-sandbox-2.jpg" alt="16:9 card" />
            </div>
          </div>
        </div>
      </StageN2>
    ),
  },
  {
    id: 'media-icons',
    category: 'Badges, Media & Icons',
    name: 'Inline Icons (Service Arrow SVG, Text Arrow, Torch, Search)',
    selector: '.service-link-icon svg / span.arrow / .hXTHVZ / .jsGBt svg',
    specs: [
      'Service arrow: 0.9em · strokeWidth 2.25 · #55525F -> #57068C (home only)',
      'Text-link arrow: Unicode "→" inside span.arrow (home only)',
      'Icomoon torch: \\e902 · Search glass: 1em SVG',
    ],
    rits_home_v3: (
      <StageV3>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1.25rem' }}>
          <span className="service-body" style={{ flexDirection: 'row', alignItems: 'center' }}>
            <ServiceArrowIcon />
          </span>
          <span className="text-link">
            <span className="arrow">→</span>
          </span>
          <span className="legacy-atom">
            <i className="hXTHVZ" style={{ fontSize: '1.125rem' }} />
          </span>
          <svg
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 512 512"
            height="1em"
            width="1em"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z" />
          </svg>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },

  // =========================================================================
  // HEADER & FOOTER ATOMS
  // =========================================================================
  {
    id: 'hf-header-logo',
    category: 'Header & Footer Atoms',
    name: 'Header Logo Link (`.fOvZxc`)',
    selector: 'a.Header__NavLogo-sc-954rq4-14.fOvZxc',
    specs: [
      'max-width: 400px (180px <=1038px) · max-height: 75px',
      'margin-left: 30px · img filter: brightness(0) invert(1)',
    ],
    mergeHomeAndNews: true,
    sharedSpecimen: (
      <StageV3 variant="header-dark">
        <a href="#home" onClick={noop} style={{ display: 'inline-block', maxWidth: '300px' }}>
          <img
            src="/assets/banners/logo_white.webp"
            alt="NYUSH Library Logo"
            style={{ filter: 'brightness(0) invert(1)', width: '100%', height: 'auto' }}
          />
        </a>
      </StageV3>
    ),
  },
  {
    id: 'hf-footer-logo-desc',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'Footer Logo & Description (`rits_home_v3` `#220337` Footer)',
    selector: 'a.footer-logo / .footer-desc p',
    specs: [
      'bg: #220337 + footer_map.png · logo max-width: 240px · margin-bottom: 20px',
      'p: 14px · weight: 500 · color: #fff',
    ],
    rits_home_v3: (
      <StageV3 variant="footer-dark">
        <div>
          <a href="#home" onClick={noop} style={{ display: 'inline-block', maxWidth: '240px', marginBottom: '20px' }}>
            <img src="/assets/banners/logo_white_short.webp" alt="NYU Shanghai" width={1056} height={250} style={{ width: '100%', height: 'auto' }} />
          </a>
          <p className="footer-desc-text">Connect with NYU Shanghai</p>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'hf-footer-social',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'Footer Social Icon Circles (`.footer-social a` — 5 Icons)',
    selector: '.footer-social li a',
    specs: [
      '32px × 32px · border: 1px solid #fff · radius: 100%',
      'margin-right: 5px · SVG 1em (16px) · hover scale(1.08)',
    ],
    rits_home_v3: (
      <StageV3 variant="footer-dark">
        <ul className="footer-social-atom">
          <li><a href="#tw" title="Twitter" onClick={noop}><svg viewBox="0 0 24 24"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.2 4.2 0 0 0 1.85-2.32 8.4 8.4 0 0 1-2.66 1.02A4.19 4.19 0 0 0 11.7 8.4c0 .33.04.65.1.96A11.9 11.9 0 0 1 3.15 5.15a4.18 4.18 0 0 0 1.3 5.59 4.17 4.17 0 0 1-1.9-.52v.05a4.2 4.2 0 0 0 3.36 4.11 4.2 4.2 0 0 1-1.89.07 4.2 4.2 0 0 0 3.92 2.91A8.4 8.4 0 0 1 2 19.54a11.86 11.86 0 0 0 6.43 1.88c7.72 0 11.95-6.4 11.95-11.95v-.54A8.5 8.5 0 0 0 22.46 6z" /></svg></a></li>
          <li><a href="#fb" title="Facebook" onClick={noop}><svg viewBox="0 0 24 24"><path d="M14 8.16V6.14c0-.57.12-.86 1-.86H16V3h-2.14C11.3 3 10 4.47 10 6.76v1.4H8v2.8h2V21h3.2v-9.24h2.14l.46-2.8H13.2z" /></svg></a></li>
          <li><a href="#wb" title="Weibo" onClick={noop}><svg viewBox="0 0 24 24"><path d="M10.1 18.7c-3.4.4-6.4-1.3-6.7-3.8-.3-2.5 2.2-4.9 5.6-5.3 3.4-.4 6.4 1.3 6.7 3.8.3 2.5-2.2 4.9-5.6 5.3zm1.1-7.2c-2.5.2-4.4 1.8-4.2 3.5.2 1.7 2.4 2.9 4.9 2.7 2.5-.2 4.4-1.8 4.2-3.5-.2-1.7-2.4-2.9-4.9-2.7zm8.3-2.2c-.2-.7-1-.9-1.4-.3-.2.2-.2.5-.1.8.5 1.4.3 2.6-.5 3.4-.4.4-.4 1 .1 1.3.4.3 1 .1 1.3-.3 1.3-1.5 1.5-3.5.6-4.9zm1.9-2.3c-.3-1.2-1.7-1.6-2.5-.6-.3.3-.2.8.1 1.1.9 1 .7 2.4.1 3.5-.3.5 0 1.1.5 1.2.5.2 1.1-.2 1.3-.7.9-2 .9-4.2.5-4.5zM15.7 8.1c.1-.5-.3-1-1-1.1-2.5-.3-5.2.8-7 2.8-.4.4-.1 1.1.5 1.1.1 0 .3 0 .4-.1 1.5-1.5 3.6-2.4 5.6-2.2.7.1 1.3-.2 1.5-.5z" /></svg></a></li>
          <li><a href="#yt" title="YouTube" onClick={noop}><svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" /></svg></a></li>
          <li><a href="#ig" title="Instagram" onClick={noop}><svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11.5 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7.5A4.5 4.5 0 1 1 12 16.5 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 12 14.5 2.5 2.5 0 0 0 12 9.5z" /></svg></a></li>
        </ul>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'hf-footer-directory',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'Footer Directory Column (`.footer-link-items ul` — `rits_home_v3`)',
    selector: '.footer-link-items li:first-child / li a',
    specs: [
      'Heading li: 14px · weight 600 · margin-bottom 15px · line-height 2em',
      'Link a: 14px · weight 400 · #fff · hover underline',
    ],
    rits_home_v3: (
      <StageV3 variant="footer-dark">
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <ul style={{ margin: 0, padding: 0 }}>
            <li className="footer-col-heading" style={{ marginBottom: '15px' }}>Portal Campuses</li>
            <li><a className="footer-col-link" href="#nyu" onClick={noop}>NYU</a></li>
            <li><a className="footer-col-link" href="#sh" onClick={noop}>Shanghai</a></li>
            <li><a className="footer-col-link" href="#ad" onClick={noop}>Abu Dhabi</a></li>
          </ul>
          <ul style={{ margin: 0, padding: 0 }}>
            <li className="footer-col-heading" style={{ marginBottom: '15px' }}>Quicklinks</li>
            <li><a className="footer-col-link" href="#students" onClick={noop}>Students</a></li>
            <li><a className="footer-col-link" href="#a11y" onClick={noop}>Accessibility</a></li>
            <li><a className="footer-col-link" href="#feedback" onClick={noop}>Website Feedback</a></li>
          </ul>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'hf-footer-legal',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'Footer Legal Statement & ICP/PSB Links (`.footer-icp`)',
    selector: '.footer-legal-statement / .footer-legal-extra a',
    specs: [
      'panel: rgba(0,0,0,0.5) · border-top: 1px solid #3a3843 · padding-block 24px',
      'statement: 13px · line-height 1.6 · #d8d6df · <strong> #fff · inline a underlined',
      'extra links: 13px · #fff · gap 0.5rem 1.5rem · PSB icon 16×16',
    ],
    rits_home_v3: (
      <StageV3 variant="footer-dark">
        <div style={{ background: 'rgba(0,0,0,0.5)', padding: '1.25rem', borderTop: '1px solid #3a3843' }}>
          <p className="footer-legal-statement-atom">
            <strong>New York University</strong> — Equal Opportunity and Non-Discrimination at NYU. Includes its{' '}
            <a href="#policy" onClick={noop}>Non-Discrimination and Anti-Harassment Policy</a>.
          </p>
          <p className="footer-legal-extra-atom" style={{ marginTop: '0.75rem' }}>
            <a href="#icp" onClick={noop}>沪ICP备15010846号-2</a>
            <a href="#psb" onClick={noop}>
              {PSB_ICON_SRC ? <img src={PSB_ICON_SRC} alt="" width={16} height={16} /> : null}
              沪公网安备31011502017015号
            </a>
          </p>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'hf-footer-copyright',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'Footer Copyright Bar (`.footer-copyright`)',
    selector: '.footer-copyright / .footer-copyright a',
    specs: [
      'bg: rgba(0,0,0,0.5) · padding: 10px 0 · font: 14px · weight: 500',
      'text color: #887d90 · link color: #a899b8 · hover: #fff + underline',
    ],
    rits_home_v3: (
      <StageV3 variant="footer-dark">
        <div className="footer-copyright-atom">
          © 2025 All rights reserved.
          <a href="#rits" onClick={noop}>Powered by NYU Shanghai RITS</a>
        </div>
      </StageV3>
    ),
    rits_news_2: null,
  },
  {
    id: 'n2-hf-footer-brand',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'News Footer Brand & Text Social Links (`.footer-brand` + `ul.social`)',
    selector: 'footer.site-footer > .footer-main > .footer-brand',
    specs: [
      'bg: #1B1A20 (--color-text) · color: #D8D6DF · font-size: 15px',
      '<strong>: 20px · #fff · margin-bottom: 12px (replaces logo img)',
      'ul.social: flex-wrap · gap 8px 16px · plain text links (#fff underlined)',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2 variant="flush">
        <div className="news-footer" style={{ padding: '1.5rem' }}>
          <div className="footer-brand">
            <strong>NYU Shanghai RITS</strong>
            <p>Connect with NYU Shanghai</p>
            <ul className="social" aria-label="NYU Shanghai on social media">
              <li><a href="#tw" onClick={noop}>Twitter</a></li>
              <li><a href="#fb" onClick={noop}>Facebook</a></li>
              <li><a href="#wb" onClick={noop}>Weibo</a></li>
              <li><a href="#yt" onClick={noop}>YouTube</a></li>
              <li><a href="#ig" onClick={noop}>Instagram</a></li>
            </ul>
          </div>
        </div>
      </StageN2>
    ),
    mergeNewsAndArticle: true,
    sharedNewsArticleSpecimen: (
      <StageN2 variant="flush">
        <div className="news-footer" style={{ padding: '1.5rem' }}>
          <div className="footer-brand">
            <strong>NYU Shanghai RITS</strong>
            <p>Connect with NYU Shanghai</p>
            <ul className="social" aria-label="NYU Shanghai on social media">
              <li><a href="#tw" onClick={noop}>Twitter</a></li><li><a href="#fb" onClick={noop}>Facebook</a></li>
              <li><a href="#wb" onClick={noop}>Weibo</a></li><li><a href="#yt" onClick={noop}>YouTube</a></li>
              <li><a href="#ig" onClick={noop}>Instagram</a></li>
            </ul>
          </div>
        </div>
      </StageN2>
    ),
  },
  {
    id: 'n2-hf-footer-links',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'News Footer Link Columns (`.footer-links`)',
    selector: '.footer-links > nav > h2 + ul',
    specs: [
      'grid: repeat(auto-fit, minmax(10rem, 1fr)) · gap: 24px',
      'h2: 15px · #fff · uppercase · tracking: 0.06em · margin-bottom: 8px',
      'li + li: margin-top: 4px · #fff underlined links',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2 variant="flush">
        <div className="news-footer" style={{ padding: '1.5rem' }}>
          <div className="footer-links">
            <nav aria-label="Portal Campuses">
              <h2>Portal Campuses</h2>
              <ul>
                <li><a href="#nyu" onClick={noop}>NYU</a></li>
                <li><a href="#sh" onClick={noop}>Shanghai</a></li>
                <li><a href="#ad" onClick={noop}>Abu Dhabi</a></li>
              </ul>
            </nav>
            <nav aria-label="Quicklinks">
              <h2>Quicklinks</h2>
              <ul>
                <li><a href="#st" onClick={noop}>Students</a></li>
                <li><a href="#ac" onClick={noop}>Accessibility</a></li>
                <li><a href="#fb" onClick={noop}>Website Feedback</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </StageN2>
    ),
    mergeNewsAndArticle: true,
    sharedNewsArticleSpecimen: (
      <StageN2 variant="flush">
        <div className="news-footer" style={{ padding: '1.5rem' }}>
          <div className="footer-links">
            <nav aria-label="Portal Campuses"><h2>Portal Campuses</h2><ul><li><a href="#nyu" onClick={noop}>NYU</a></li><li><a href="#shanghai" onClick={noop}>Shanghai</a></li><li><a href="#ad" onClick={noop}>Abu Dhabi</a></li></ul></nav>
            <nav aria-label="Get in Touch"><h2>Get in Touch</h2><ul><li><a href="#contact" onClick={noop}>Contact Us</a></li><li><a href="#tour" onClick={noop}>Campus Tour</a></li><li><a href="#jobs" onClick={noop}>Jobs</a></li></ul></nav>
            <nav aria-label="Quicklinks"><h2>Quicklinks</h2><ul><li><a href="#students" onClick={noop}>Students</a></li><li><a href="#accessibility" onClick={noop}>Accessibility</a></li><li><a href="#feedback" onClick={noop}>Website Feedback</a></li></ul></nav>
          </div>
        </div>
      </StageN2>
    ),
  },
  {
    id: 'n2-hf-footer-legal',
    hideFromMatrix: true,
    category: 'Header & Footer Atoms',
    name: 'News Footer Legal & Copyright Block (`.footer-legal`)',
    selector: 'div.footer-legal',
    specs: [
      'border-top: 1px solid #3A3843 · padding-block: 24px · font-size: 13px',
      'p + p: margin-top: 12px · .legal-extra: flex-wrap · gap 8px 24px',
      'Plain text ICP/PSB (no 16×16 badge img) + inline copyright paragraph',
    ],
    rits_home_v3: null,
    rits_news_2: (
      <StageN2 variant="flush">
        <div className="news-footer" style={{ paddingInline: '1.5rem' }}>
          <div className="footer-legal">
            <p>
              <strong>New York University</strong> — Equal Opportunity and Non-Discrimination at NYU. Includes its{' '}
              <a href="#policy" onClick={noop}>Non-Discrimination and Anti-Harassment Policy</a>.
            </p>
            <p className="legal-extra">
              <a href="#icp" onClick={noop}>沪ICP备15010846号-2</a>
              <a href="#psb" onClick={noop}>沪公网安备31011502017015号</a>
            </p>
            <p>
              © 2025 All rights reserved.{' '}
              <a href="#rits" onClick={noop}>Powered by NYU Shanghai RITS</a>
            </p>
          </div>
        </div>
      </StageN2>
    ),
    mergeNewsAndArticle: true,
    sharedNewsArticleSpecimen: (
      <StageN2 variant="flush">
        <div className="news-footer" style={{ paddingInline: '1.5rem' }}>
          <div className="footer-legal">
            <p><strong>New York University</strong> — Equal Opportunity and Non-Discrimination at NYU. See the <a href="#policy" onClick={noop}>Non-Discrimination and Anti-Harassment Policy</a>.</p>
            <p className="legal-extra"><a href="#icp" onClick={noop}>沪ICP备15010846号-2</a><a href="#psb" onClick={noop}>沪公网安备31011502017015号</a></p>
            <p>© 2025 All rights reserved. <a href="#rits" onClick={noop}>Powered by NYU Shanghai RITS</a></p>
          </div>
        </div>
      </StageN2>
    ),
  },
  {
    id: 'site-footer',
    category: 'Header & Footer Atoms',
    name: 'Site Footer — Brand, Directory and Legal',
    selector: 'footer > brand/social + directory navigation + legal/copyright',
    specs: [
      'One shared News + article footer specimen spans the full four-file matrix row',
      'The home footer cell is discarded per the requested matrix grouping',
      'Brand, social links, three directory groups, legal links and copyright',
    ],
    rits_home_v3: null,
    rits_news_2: null,
    rits_news_article_v2: null,
    ai_commons: null,
    mergeAllFiles: true,
    sharedSpecimen: (
      <StageN2 variant="flush">
        <footer className="site-footer">
          <div className="container footer-main">
            <div className="footer-brand"><strong>NYU Shanghai RITS</strong><p>Connect with NYU Shanghai</p><ul className="social" aria-label="NYU Shanghai on social media"><li><a href="#twitter" onClick={noop}>Twitter</a></li><li><a href="#facebook" onClick={noop}>Facebook</a></li><li><a href="#weibo" onClick={noop}>Weibo</a></li><li><a href="#youtube" onClick={noop}>YouTube</a></li><li><a href="#instagram" onClick={noop}>Instagram</a></li></ul></div>
            <div className="footer-links"><nav aria-label="Portal Campuses"><h2>Portal Campuses</h2><ul><li><a href="#nyu" onClick={noop}>NYU</a></li><li><a href="#shanghai" onClick={noop}>Shanghai</a></li><li><a href="#abudhabi" onClick={noop}>Abu Dhabi</a></li></ul></nav><nav aria-label="Get in Touch"><h2>Get in Touch</h2><ul><li><a href="#contact" onClick={noop}>Contact Us</a></li><li><a href="#tour" onClick={noop}>Campus Tour</a></li><li><a href="#jobs" onClick={noop}>Jobs</a></li></ul></nav><nav aria-label="Quicklinks"><h2>Quicklinks</h2><ul><li><a href="#students" onClick={noop}>Students</a></li><li><a href="#accessibility" onClick={noop}>Accessibility</a></li><li><a href="#feedback" onClick={noop}>Website Feedback</a></li></ul></nav></div>
          </div>
          <div className="container footer-legal"><p><strong>New York University</strong> — Equal Opportunity and Non-Discrimination at NYU. <a href="#policy" onClick={noop}>Non-Discrimination and Anti-Harassment Policy</a>.</p><p className="legal-extra"><a href="#icp" onClick={noop}>沪ICP备15010846号-2</a><a href="#psb" onClick={noop}>沪公网安备31011502017015号</a></p><p>© 2025 All rights reserved. <a href="#rits" onClick={noop}>Powered by NYU Shanghai RITS</a></p></div>
        </footer>
      </StageN2>
    ),
  },
]
