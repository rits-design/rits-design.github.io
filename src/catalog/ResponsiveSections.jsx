import './ritsHomeV3.css'
import './ritsNews2.css'
import './aiCommons.css'

const noop = (e) => e.preventDefault()

function BpFrame({ label, children, className = '' }) {
  return (
    <div className={`spec-bp-frame ${className}`.trim()}>
      <span className="spec-bp-label">{label}</span>
      <div className="spec-bp-specimen">{children}</div>
    </div>
  )
}

function BpStrip({ children }) {
  return <div className="spec-bp-strip">{children}</div>
}

const thumb = (
  <div className="thumb is-empty" aria-hidden="true" style={{ aspectRatio: '4 / 3', background: 'linear-gradient(135deg,#ece6f7,#d9d6e0)', borderRadius: 4 }} />
)

const rowArrow = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

function ServiceRowSample({ bpClass }) {
  return (
    <a className={`service-row ${bpClass}`.trim()} href="#svc" onClick={noop}>
      <div className="service-media" aria-hidden="true">
        <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#ece6f7,#c9b8e0)' }} />
      </div>
      <div className="service-body">
        <h3><span className="service-title-text">Service title</span></h3>
        <p>Short supporting line for the service.</p>
      </div>
    </a>
  )
}

function AirRowSample({ bpClass }) {
  const compact = bpClass === 'is-bp-md' || bpClass === 'is-bp-air-md'
  return (
    <a className={`air-row ${bpClass}`.trim()} href="#item" onClick={noop}>
      {!compact ? <span className="air-row-num">01</span> : null}
      <span className="air-row-main">
        <span className="air-row-title">Item header</span>
        <span className="air-row-desc">Supporting description.</span>
      </span>
      {!compact ? <span className="air-row-meta">Meta</span> : null}
      <span className="air-row-arrow" aria-hidden="true">{rowArrow}</span>
    </a>
  )
}

export default function ResponsiveSections() {
  return (
    <div className="spec-section-body spec-components-body spec-responsive-body">
      <p className="spec-section-intro">
        Breakpoint catalog for RITS surfaces. Foundation lists tokens; Layout shows the shared container;
        Components/States show anatomy and interaction. This section shows <strong>what changes when the viewport crosses a breakpoint</strong>.
        Forced <code>.is-bp-*</code> classes lock specimens side by side — the live viewport cannot be three widths at once.
      </p>
      <p className="spec-note-text">
        Product content uses the Foundation <code>em</code> ladder (<code>40 / 48 / 56 / 64em</code>).
        NYU banner chrome uses a separate <code>px</code> / <code>rem</code> scale (<code>1038px</code>, <code>62rem</code>, footer <code>991 / 770</code>).
        Layout across current home v3 / news / article mocks is <strong>CSS media-query only</strong> (legacy <code>rits_home.html</code> matchMedia is out of scope).
      </p>

      {/* 1. Lead-in: gutters */}
      <section className="spec-component-section">
        <h3>Dual scale &amp; gutters</h3>
        <p className="spec-note-text">
          <code>--gutter</code> steps from <code>16px</code> (<code>--space-4</code>) to <code>24px</code> (<code>--space-5</code>) at <code>48em</code>.
          Same step drives chrome padding on <code>.eOJUGD</code>, <code>.fFPnWf</code>, and <code>.footer-icp-inner</code>. Full container diagram lives in Layout.
        </p>
        <BpStrip>
          <BpFrame label="< 48em · 16px">
            <div className="spec-bp-gutter is-bp-sm"><span>Gutter 16</span><div className="spec-bp-gutter-core">Content</div><span>Gutter 16</span></div>
          </BpFrame>
          <BpFrame label="≥ 48em · 24px">
            <div className="spec-bp-gutter is-bp-md"><span>Gutter 24</span><div className="spec-bp-gutter-core">Content</div><span>Gutter 24</span></div>
          </BpFrame>
        </BpStrip>
        <p className="spec-pad-note">Foundation tokens · NYU chrome 1038 / 62rem documented below — not merged into the em ladder</p>
      </section>

      {/* 2. Header chrome */}
      <section className="spec-component-section">
        <h3>Header / topbar chrome (≤1038)</h3>
        <p className="spec-note-text">
          Hamburger show, desktop nav hide, logo shrink, and search overlay all share <code>max-width: 1038px</code>.
          Open panel morph is covered in States — here only show/hide and size.
        </p>
        <BpStrip>
          <BpFrame label="Desktop (>1038)">
            <div className="spec-bp-chrome is-bp-desktop v3-spec">
              <div className="spec-bp-chrome-bar">
                <div className="spec-bp-logo is-bp-desktop">Logo 400</div>
                <nav className="spec-bp-nav is-bp-desktop" aria-label="Desktop nav sample">Nav · Services · News</nav>
                <div className="spec-bp-search-field is-bp-desktop"><span>Search field 200</span></div>
                <div className="spec-bp-burger is-bp-desktop" aria-hidden="true">☰</div>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≤1038 chrome">
            <div className="spec-bp-chrome is-bp-chrome v3-spec">
              <div className="spec-bp-chrome-bar">
                <div className="spec-bp-logo is-bp-chrome">Logo 180</div>
                <nav className="spec-bp-nav is-bp-chrome" aria-hidden="true">Nav hidden</nav>
                <div className="spec-bp-burger is-bp-chrome" aria-hidden="true">☰</div>
              </div>
              <div className="spec-bp-search-overlay is-bp-chrome" role="presentation">
                <div className="spec-bp-search-field is-bp-chrome"><span>Full-width · transparent · white text</span></div>
              </div>
            </div>
          </BpFrame>
        </BpStrip>
        <p className="spec-pad-note">
          .cmdyuk show · .iQZpVb hide · .fOvZxc 400→180 · .jghZLf overlay shell + .bWqSQr input styles ·
          .fFPnWf height 75→50 @768 · .mdOEH 200→160 ≤1038 · .eOJUGD max-width 1390→1120 ≤1440
        </p>
        <p className="spec-note-text">
          <code>.iaVGHB</code> at <code>62rem</code> (~992px): flex row + font-size 100% — a <strong>third chrome rung</strong>, separate from 1038 show/hide. Do not fold into Foundation tokens.
        </p>
        <BpStrip>
          <BpFrame label="< 62rem · column">
            <ul className="spec-bp-iavghb is-bp-sm"><li>Item</li><li>Item</li><li>Item</li></ul>
          </BpFrame>
          <BpFrame label="≥ 62rem · row">
            <ul className="spec-bp-iavghb is-bp-chrome-row"><li>Item</li><li>Item</li><li>Item</li></ul>
          </BpFrame>
        </BpStrip>
      </section>

      {/* 3. Home grids */}
      <section className="spec-component-section">
        <h3>Home content grids</h3>
        <p className="spec-note-text">
          Hero H1 uses existing <code>clamp</code> (fluid — not a discrete strip). Padding tightens ≤47.99em.
        </p>

        <h4 className="spec-state-subhead">Hero grid · 1 → 1.55fr + rail @64em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="v3-spec">
              <div className="home-hero-grid is-bp-sm">
                <div className="home-hero-main"><div className="spec-bp-block">Copy</div></div>
                <aside className="spec-bp-block spec-bp-rail">Rail</aside>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≥ 64em">
            <div className="v3-spec">
              <div className="home-hero-grid is-bp-xl">
                <div className="home-hero-main"><div className="spec-bp-block">Copy</div></div>
                <aside className="spec-bp-block spec-bp-rail">Rail</aside>
              </div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Services · 4rem media ≤47.99em → 5rem @48em</h4>
        <BpStrip>
          <BpFrame label="≤ 47.99em">
            <div className="v3-spec"><ServiceRowSample bpClass="is-bp-sm" /></div>
          </BpFrame>
          <BpFrame label="≥ 48em">
            <div className="v3-spec"><ServiceRowSample bpClass="is-bp-md" /></div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Section head · 1 → title + intro @56em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="v3-spec">
              <div className="section-head is-bp-sm">
                <div><span className="kicker">Kicker</span><h2>Section title</h2></div>
                <p className="section-intro">Intro copy for the section.</p>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≥ 56em">
            <div className="v3-spec">
              <div className="section-head is-bp-lg">
                <div><span className="kicker">Kicker</span><h2>Section title</h2></div>
                <p className="section-intro">Intro copy for the section.</p>
              </div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">News grid · 1 → 7fr / 5fr @56em · item shrink ≤47.99em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="v3-spec">
              <div className="news-grid is-bp-sm">
                <div className="spec-bp-block">Feature</div>
                <div className="news-item is-bp-sm">
                  {thumb}
                  <div><strong className="story-title">List title</strong></div>
                </div>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≥ 56em">
            <div className="v3-spec">
              <div className="news-grid is-bp-lg">
                <div className="spec-bp-block">Feature</div>
                <div className="news-item is-bp-lg">
                  {thumb}
                  <div><strong className="story-title">List title</strong></div>
                </div>
              </div>
            </div>
          </BpFrame>
        </BpStrip>
        <p className="spec-pad-note">.home-news padding also tightens ≤47.99em · news-item thumb 6.5→5.5rem + title --text-md→--text-base</p>

        <h4 className="spec-state-subhead">CTA · stack → copy + buttons @48em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="v3-spec">
              <div className="cta-specimen">
                <div className="cta-specimen-grid is-bp-sm">
                  <div><h2>CTA title</h2><p>Supporting line.</p></div>
                  <div className="cta-actions"><a className="btn btn-light" href="#c" onClick={noop}>Action</a></div>
                </div>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≥ 48em">
            <div className="v3-spec">
              <div className="cta-specimen">
                <div className="cta-specimen-grid is-bp-md">
                  <div><h2>CTA title</h2><p>Supporting line.</p></div>
                  <div className="cta-actions"><a className="btn btn-light" href="#c" onClick={noop}>Action</a></div>
                </div>
              </div>
            </div>
          </BpFrame>
        </BpStrip>
      </section>

      {/* 4. News index */}
      <section className="spec-component-section">
        <h3>News index</h3>

        <h4 className="spec-state-subhead">Toolbar · 1 → 3-col @40em → 4-col @64em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec"><div className="toolbar is-bp-sm"><div className="field field-search spec-bp-block">Search</div><div className="spec-bp-block">A</div><div className="spec-bp-block">B</div><div className="spec-bp-block">C</div></div></div>
          </BpFrame>
          <BpFrame label="≥ 40em">
            <div className="n2-spec"><div className="toolbar is-bp-sm-up"><div className="field field-search spec-bp-block">Search</div><div className="spec-bp-block">A</div><div className="spec-bp-block">B</div><div className="spec-bp-block">C</div></div></div>
          </BpFrame>
          <BpFrame label="≥ 64em">
            <div className="n2-spec"><div className="toolbar is-bp-xl"><div className="field field-search spec-bp-block">Search</div><div className="spec-bp-block">A</div><div className="spec-bp-block">B</div><div className="spec-bp-block">C</div></div></div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Top story · stack → 7fr/5fr + thumb order -1 @56em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec">
              <div className="top-story is-bp-sm">
                <div className="spec-bp-block">Copy</div>
                <div className="thumb spec-bp-block">Thumb</div>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≥ 56em">
            <div className="n2-spec">
              <div className="top-story is-bp-lg">
                <div className="spec-bp-block">Copy</div>
                <div className="thumb spec-bp-block">Thumb</div>
              </div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Story row · 1 → 3 @48em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec"><div className="story-row is-bp-sm"><div className="spec-bp-block">1</div><div className="spec-bp-block">2</div><div className="spec-bp-block">3</div></div></div>
          </BpFrame>
          <BpFrame label="≥ 48em">
            <div className="n2-spec"><div className="story-row is-bp-md"><div className="spec-bp-block">1</div><div className="spec-bp-block">2</div><div className="spec-bp-block">3</div></div></div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Latest item · 1 → 12rem + 1fr @40em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec"><div className="latest-item is-bp-sm"><div className="spec-bp-block">Thumb</div><div className="spec-bp-block">Copy</div></div></div>
          </BpFrame>
          <BpFrame label="≥ 40em">
            <div className="n2-spec"><div className="latest-item is-bp-sm-up"><div className="spec-bp-block">Thumb</div><div className="spec-bp-block">Copy</div></div></div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">News content footer · 1 → 1fr 2fr @56em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec news-footer"><div className="footer-main is-bp-sm"><div className="spec-bp-block">Brand</div><div className="spec-bp-block">Links</div></div></div>
          </BpFrame>
          <BpFrame label="≥ 56em">
            <div className="n2-spec news-footer"><div className="footer-main is-bp-lg"><div className="spec-bp-block">Brand</div><div className="spec-bp-block">Links</div></div></div>
          </BpFrame>
        </BpStrip>
        <p className="spec-pad-note">.footer-links uses auto-fit / minmax(10rem, 1fr) — continuous fluid wrap, not a discrete breakpoint</p>
      </section>

      {/* 5. Article */}
      <section className="spec-component-section">
        <h3>Article</h3>
        <p className="spec-note-text">
          Shared head CSS on the article HTML still contains unused toolbar / latest / top-story media queries — do not treat those as article behavior.
        </p>

        <h4 className="spec-state-subhead">Headline · --text-xl → --text-2xl @48em</h4>
        <BpStrip>
          <BpFrame label="< 48em">
            <div className="n2-spec"><h1 className="story-headline is-bp-sm">Article headline sample</h1></div>
          </BpFrame>
          <BpFrame label="≥ 48em">
            <div className="n2-spec"><h1 className="story-headline is-bp-md">Article headline sample</h1></div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Story layout · 1 → body + 17rem aside @64em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec">
              <div className="story-layout is-bp-sm">
                <div className="spec-bp-block">Body</div>
                <aside className="story-aside spec-bp-block">Aside</aside>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≥ 64em">
            <div className="n2-spec">
              <div className="story-layout is-bp-xl">
                <div className="spec-bp-block">Body</div>
                <aside className="story-aside spec-bp-block">Aside sticky</aside>
              </div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Related · 1 → 2 @48em → 4 @64em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec story-related"><div className="story-row is-bp-related-sm"><div className="spec-bp-block">1</div><div className="spec-bp-block">2</div><div className="spec-bp-block">3</div><div className="spec-bp-block">4</div></div></div>
          </BpFrame>
          <BpFrame label="≥ 48em">
            <div className="n2-spec story-related"><div className="story-row is-bp-related-md"><div className="spec-bp-block">1</div><div className="spec-bp-block">2</div><div className="spec-bp-block">3</div><div className="spec-bp-block">4</div></div></div>
          </BpFrame>
          <BpFrame label="≥ 64em">
            <div className="n2-spec story-related"><div className="story-row is-bp-related-xl"><div className="spec-bp-block">1</div><div className="spec-bp-block">2</div><div className="spec-bp-block">3</div><div className="spec-bp-block">4</div></div></div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Prev / next · 1 → 2 @40em</h4>
        <BpStrip>
          <BpFrame label="Mobile">
            <div className="n2-spec">
              <nav className="story-nav is-bp-sm" aria-label="More stories">
                <a href="#p" onClick={noop}><span className="nav-label">Previous</span><span className="nav-title">Earlier</span></a>
                <a className="is-next" href="#n" onClick={noop}><span className="nav-label">Next</span><span className="nav-title">Later</span></a>
              </nav>
            </div>
          </BpFrame>
          <BpFrame label="≥ 40em">
            <div className="n2-spec">
              <nav className="story-nav is-bp-sm-up" aria-label="More stories">
                <a href="#p" onClick={noop}><span className="nav-label">Previous</span><span className="nav-title">Earlier</span></a>
                <a className="is-next" href="#n" onClick={noop}><span className="nav-label">Next</span><span className="nav-title">Later</span></a>
              </nav>
            </div>
          </BpFrame>
        </BpStrip>
        <p className="spec-pad-note">Print: hide progress / TOC / story-nav / CTA / legacy-header; force 1-col story-layout. Tables: .table-wrap overflow-x auto is always-on, not a breakpoint.</p>
      </section>

      {/* 6. AI Commons */}
      <section className="spec-component-section">
        <h3>AI Commons / listed items</h3>
        <p className="spec-note-text">
          Preview scale uses <code>960px</code> and <code>768px</code> (ported into catalog CSS). Specimens below force those layouts.
        </p>

        <h4 className="spec-state-subhead">Air-row · hide num + meta @768</h4>
        <BpStrip>
          <BpFrame label="Desktop">
            <div className="air-commons-specimen"><AirRowSample bpClass="is-bp-desktop" /></div>
          </BpFrame>
          <BpFrame label="≤ 768">
            <div className="air-commons-specimen"><AirRowSample bpClass="is-bp-air-md" /></div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Section head · stack @960</h4>
        <BpStrip>
          <BpFrame label="Desktop">
            <div className="air-commons-specimen">
              <div className="air-section-head is-bp-desktop">
                <h2 style={{ margin: 0 }}>Section</h2>
                <p className="section-intro" style={{ margin: 0 }}>Description rail.</p>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 960">
            <div className="air-commons-specimen">
              <div className="air-section-head is-bp-air-lg">
                <h2 style={{ margin: 0 }}>Section</h2>
                <p className="section-intro" style={{ margin: 0 }}>Description rail.</p>
              </div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Resource layout · 2 → 1 @960</h4>
        <BpStrip>
          <BpFrame label="Desktop">
            <div className="air-commons-specimen">
              <div className="air-res-layout is-bp-desktop">
                <nav className="air-sidenav spec-bp-block">Sidenav</nav>
                <div className="spec-bp-block">Main</div>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 960">
            <div className="air-commons-specimen">
              <div className="air-res-layout is-bp-air-lg">
                <nav className="air-sidenav spec-bp-block">Sidenav static</nav>
                <div className="spec-bp-block">Main</div>
              </div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Entry grid · rail + main → 1-col @768</h4>
        <BpStrip>
          <BpFrame label="Desktop">
            <div className="air-commons-specimen">
              <div className="air-entry-grid is-bp-desktop">
                <div className="air-entry-rail"><span className="air-entry-num">01</span><span className="air-entry-date">Mar 12</span></div>
                <div className="spec-bp-block">Entry body</div>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 768">
            <div className="air-commons-specimen">
              <div className="air-entry-grid is-bp-air-md">
                <div className="air-entry-rail"><span className="air-entry-num">01</span><span className="air-entry-date">Mar 12</span></div>
                <div className="spec-bp-block">Entry body</div>
              </div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Detail row · 124 → 110 @960 → stacked @768</h4>
        <BpStrip>
          <BpFrame label="Desktop">
            <div className="air-commons-specimen">
              <div className="air-detail-row is-bp-desktop"><div className="air-detail-key">When</div><div className="air-detail-val">Date and time</div></div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 960">
            <div className="air-commons-specimen">
              <div className="air-detail-row is-bp-air-lg"><div className="air-detail-key">When</div><div className="air-detail-val">Date and time</div></div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 768">
            <div className="air-commons-specimen">
              <div className="air-detail-row is-bp-air-md"><div className="air-detail-key">When</div><div className="air-detail-val">Date and time</div></div>
            </div>
          </BpFrame>
        </BpStrip>

        <h4 className="spec-state-subhead">Contact · stack @960 · type / btn tweaks @768</h4>
        <BpStrip>
          <BpFrame label="Desktop">
            <div className="air-commons-specimen">
              <div className="air-contact is-bp-desktop">
                <div><h3>Contact</h3><p>Reach the team.</p></div>
                <div className="air-contact-buttons"><a className="air-btn" href="#a" onClick={noop}>Primary</a></div>
              </div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 960 / 768">
            <div className="air-commons-specimen">
              <div className="air-contact is-bp-air-md">
                <div><h3>Contact</h3><p>Reach the team.</p></div>
                <div className="air-contact-buttons"><a className="air-btn" href="#a" onClick={noop}>Primary</a></div>
              </div>
            </div>
          </BpFrame>
        </BpStrip>
        <p className="spec-pad-note">@768 also: air-display clamp, air-intro size, air-btn min-height 46, filter letter-spacing</p>
      </section>

      {/* 7. Dual footers */}
      <section className="spec-component-section">
        <h3>Dual footer systems</h3>
        <p className="spec-note-text">
          Home NYU footer and news content footer are different components with different breakpoints.
        </p>
        <h4 className="spec-state-subhead">Home NYU footer · column-reverse @991 · links hide @770</h4>
        <BpStrip>
          <BpFrame label="Desktop">
            <div className="spec-bp-nyu-footer is-bp-desktop">
              <div className="spec-bp-footer-desc">Desc 40%</div>
              <div className="spec-bp-footer-links">Links 60%</div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 991">
            <div className="spec-bp-nyu-footer is-bp-footer-991">
              <div className="spec-bp-footer-desc">Desc 100% center</div>
              <div className="spec-bp-footer-links">Links 100%</div>
            </div>
          </BpFrame>
          <BpFrame label="≤ 770">
            <div className="spec-bp-nyu-footer is-bp-footer-770">
              <div className="spec-bp-footer-desc">Desc centered</div>
              <div className="spec-bp-footer-links">Links hidden</div>
            </div>
          </BpFrame>
        </BpStrip>
        <p className="spec-pad-note">
          .footer-desc / .footer-logo center at ≤991 · ICP + chrome padding-inline 1→1.5rem @48em ·
          All NYU overlay type stacks ≤500 (note only) · campus map stays Matrix-only · overlay closes excluded
        </p>
        <p className="spec-note-text">News <code>.footer-main</code> grid is documented under News index above.</p>
      </section>

      {/* 8. Motion + no BP */}
      <section className="spec-component-section">
        <h3>Motion &amp; no breakpoint change</h3>
        <p className="spec-note-text">
          <code>@media (prefers-reduced-motion: reduce)</code> kills transitions/animations on site mocks and AI Commons <code>.air-page</code>.
          No interactive demo — respect the user’s system setting.
        </p>
        <ul className="spec-bp-nolist">
          <li>Breadcrumbs</li>
          <li>Pagination</li>
          <li>Topic chips / tags / badges</li>
          <li>Skip-link (States)</li>
          <li><code>.table-wrap</code> always-scroll</li>
          <li>Design Language app chrome (<code>index.css</code> 960 / 680)</li>
        </ul>
        <p className="spec-pad-note">Excluded: collection buttons (deprecated) · invented fluid type beyond existing clamp · real fixed overlays in Spec</p>
      </section>
    </div>
  )
}
