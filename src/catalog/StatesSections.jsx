import './ritsHomeV3.css'
import './ritsNews2.css'
import './aiCommons.css'

const noop = (e) => e.preventDefault()

function StateCell({ label, children, className = '' }) {
  return (
    <div className={`spec-state-cell ${className}`.trim()}>
      <span className="spec-state-label">{label}</span>
      <div className="spec-state-specimen">{children}</div>
    </div>
  )
}

function StateStrip({ children }) {
  return <div className="spec-state-strip">{children}</div>
}

const rowArrow = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

function AirRowSample({ hover, compact }) {
  return (
    <a
      className={`air-row${hover ? ' is-hover' : ''}`}
      href="#item"
      onClick={noop}
      style={compact ? { gridTemplateColumns: 'minmax(0,1fr) 40px' } : undefined}
    >
      {!compact ? <span className="air-row-num">01</span> : null}
      <span className="air-row-main">
        <span className="air-row-title">Item 1 header</span>
        <span className="air-row-desc">Item 1 description — short supporting line.</span>
      </span>
      {!compact ? <span className="air-row-meta">Item 1 meta</span> : null}
      <span className="air-row-arrow" aria-hidden="true">{rowArrow}</span>
    </a>
  )
}

export default function StatesSections() {
  return (
    <div className="spec-section-body spec-components-body spec-states-body">
      <p className="spec-section-intro">
        Interaction catalog for RITS surfaces. Components document anatomy; this section shows what changes under
        hover, focus, current, open, empty, pressed, selected, and disabled. Forced <code>.is-hover</code> / <code>.is-focus</code> classes
        lock specimens so states stay visible side by side.
      </p>
      <p className="spec-note-text">
        Site buttons have no disabled styles (pagination uses <code>aria-disabled</code>). AI Commons filters use <code>:disabled</code>.
        Spec tertiary <code>.btn-black</code> / <code>.btn-white</code> have no hover CSS.
      </p>

      {/* 1. Focus */}
      <section className="spec-component-section">
        <h3>Focus system</h3>
        <p className="spec-note-text">
          Global <code>:focus-visible</code> uses Foundation <code>focus</code> — <code>3px solid var(--color-brand-strong)</code>, offset 2px.
          CTA exception: white outline on brand.
        </p>
        <StateStrip>
          <StateCell label="Default ring">
            <a className="btn btn-secondary is-focus" href="#focus" onClick={noop}>Focus sample</a>
          </StateCell>
          <StateCell label="On brand (CTA)">
            <div className="cta spec-state-cta-stage">
              <a className="btn btn-ghost is-focus" href="#cta-focus" onClick={noop}>On brand</a>
            </div>
          </StateCell>
        </StateStrip>
        <p className="spec-pad-note">--color-focus → brand-strong · CTA outline #fff</p>
      </section>

      {/* 2. Buttons */}
      <section className="spec-component-section">
        <h3>Buttons</h3>
        <p className="spec-note-text">Default + hover. No disabled column for site buttons.</p>
        <h4 className="spec-state-subhead">Light background</h4>
        <StateStrip>
          <StateCell label="Primary · Default"><a className="btn btn-primary" href="#p" onClick={noop}>Primary</a></StateCell>
          <StateCell label="Primary · Hover"><a className="btn btn-primary is-hover" href="#p" onClick={noop}>Primary</a></StateCell>
          <StateCell label="Secondary · Default"><a className="btn btn-secondary" href="#s" onClick={noop}>Secondary</a></StateCell>
          <StateCell label="Secondary · Hover"><a className="btn btn-secondary is-hover" href="#s" onClick={noop}>Secondary</a></StateCell>
        </StateStrip>
        <h4 className="spec-state-subhead">Purple background</h4>
        <div className="spec-button-group-brand">
          <StateStrip>
            <StateCell label="Light · Default"><a className="btn btn-light" href="#l" onClick={noop}>Primary</a></StateCell>
            <StateCell label="Light · Hover"><a className="btn btn-light is-hover" href="#l" onClick={noop}>Primary</a></StateCell>
            <StateCell label="Ghost · Default"><a className="btn btn-ghost" href="#g" onClick={noop}>Secondary</a></StateCell>
            <StateCell label="Ghost · Hover"><a className="btn btn-ghost is-hover" href="#g" onClick={noop}>Secondary</a></StateCell>
          </StateStrip>
        </div>
        <h4 className="spec-state-subhead">CTA band (Perstare)</h4>
        <div className="air-commons-specimen">
          <div className="air-contact spec-state-cta-band">
            <StateStrip>
              <StateCell label="Primary · Default"><a className="air-btn" href="#ap" onClick={noop}>Primary</a></StateCell>
              <StateCell label="Primary · Hover"><a className="air-btn is-hover" href="#ap" onClick={noop}>Primary</a></StateCell>
              <StateCell label="Secondary · Default"><a className="air-btn air-btn-inverse" href="#as" onClick={noop}>Secondary</a></StateCell>
              <StateCell label="Secondary · Hover"><a className="air-btn air-btn-inverse is-hover" href="#as" onClick={noop}>Secondary</a></StateCell>
            </StateStrip>
          </div>
        </div>
        <h4 className="spec-state-subhead">Tertiary (Spec-only)</h4>
        <StateStrip>
          <StateCell label="Black · Default only"><a className="btn btn-black" href="#b" onClick={noop}>Tertiary</a></StateCell>
          <StateCell label="White · Default only"><div className="spec-button-group-brand spec-state-inline-brand"><a className="btn btn-white" href="#w" onClick={noop}>Tertiary</a></div></StateCell>
        </StateStrip>
        <p className="spec-pad-note">No hover CSS defined for .btn-black / .btn-white in mocks</p>
      </section>

      {/* 3. Links */}
      <section className="spec-component-section">
        <h3>Links</h3>
        <StateStrip>
          <StateCell label="Skip · Hidden">
            <div className="v3-spec spec-state-skip-stage"><a className="skip-link" href="#main" onClick={noop}>Skip to main content</a><span className="spec-state-hint">off-canvas</span></div>
          </StateCell>
          <StateCell label="Skip · Focus / preview">
            <div className="v3-spec"><a className="skip-link is-preview-visible" href="#main" onClick={noop}>Skip to main content</a></div>
          </StateCell>
        </StateStrip>
        <StateStrip>
          <StateCell label="Base · Default"><p className="spec-base-anchor-copy v3-spec">Inline <a href="#base" onClick={noop}>default link</a>.</p></StateCell>
          <StateCell label="Base · Hover"><p className="spec-base-anchor-copy v3-spec">Inline <a className="is-hover" href="#base" onClick={noop}>hovered link</a>.</p></StateCell>
          <StateCell label="Story title · Default"><div className="n2-spec"><h3 className="story-title"><a href="#st" onClick={noop}>Story title link</a></h3></div></StateCell>
          <StateCell label="Story title · Hover"><div className="n2-spec"><h3 className="story-title"><a className="is-hover" href="#st" onClick={noop}>Story title link</a></h3></div></StateCell>
        </StateStrip>
        <StateStrip>
          <StateCell label="Text link · Default"><div className="v3-spec"><a className="text-link" href="#tl" onClick={noop}>Read more <span className="arrow" aria-hidden="true">→</span></a></div></StateCell>
          <StateCell label="Text link · Hover"><div className="v3-spec"><a className="text-link is-hover" href="#tl" onClick={noop}>Read more <span className="arrow" aria-hidden="true">→</span></a></div></StateCell>
          <StateCell label="Topic · Default"><a className="topic-link" href="#topic" onClick={noop}>Topic chip</a></StateCell>
          <StateCell label="Topic · Hover"><a className="topic-link is-hover" href="#topic" onClick={noop}>Topic chip</a></StateCell>
        </StateStrip>
        <div className="v3-spec v3-stage v3-stage--footer-dark spec-state-footer-stage">
          <StateStrip>
            <StateCell label="Footer col · Default"><a className="footer-col-link" href="#f" onClick={noop}>Directory link</a></StateCell>
            <StateCell label="Footer col · Hover"><a className="footer-col-link is-hover" href="#f" onClick={noop}>Directory link</a></StateCell>
            <StateCell label="Social · Default"><div className="footer-social-atom"><a href="#s" onClick={noop} aria-label="Social">◎</a></div></StateCell>
            <StateCell label="Social · Hover"><div className="footer-social-atom"><a className="is-hover" href="#s" onClick={noop} aria-label="Social">◎</a></div></StateCell>
          </StateStrip>
        </div>
        <p className="spec-pad-note">Logo .fOvZxc — no distinct visual hover beyond text-decoration: none</p>
      </section>

      {/* 4. Header / topbar */}
      <section className="spec-component-section">
        <h3>Header / topbar chrome</h3>
        <div className="v3-spec">
          <StateStrip>
            <StateCell label="Library · Default"><div className="legacy-atom bxFdKa" style={{ justifyContent: 'flex-start', padding: '0 12px' }}><a className="gZvHVW" href="#lib" onClick={noop}>Library website</a></div></StateCell>
            <StateCell label="Library · Hover"><div className="legacy-atom bxFdKa" style={{ justifyContent: 'flex-start', padding: '0 12px' }}><a className="gZvHVW is-hover" href="#lib" onClick={noop}>Library website</a></div></StateCell>
            <StateCell label="Search · Default"><div className="legacy-atom cFUiNM"><div className="jsGBt" role="presentation">{searchIcon}</div></div></StateCell>
            <StateCell label="Search · Hover"><div className="legacy-atom cFUiNM"><div className="jsGBt is-hover" role="presentation">{searchIcon}</div></div></StateCell>
            <StateCell label="Search · Open"><div className="legacy-atom cFUiNM"><form className="bWqSQr open" onSubmit={noop}><input placeholder="Search" readOnly /></form><div className="jsGBt" role="presentation">{searchIcon}</div></div></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="All NYU · Default"><nav className="kTxAEr legacy-atom"><button type="button" className="bHrgUf"><i className="hXTHVZ" /><span>All NYU</span></button></nav></StateCell>
            <StateCell label="All NYU · Hover"><nav className="kTxAEr is-hover legacy-atom"><button type="button" className="bHrgUf"><i className="hXTHVZ" /><span>All NYU</span></button></nav></StateCell>
          </StateStrip>
          <div className="v3-stage v3-stage--brand spec-header-nav-stage">
            <div className="legacy-atom" style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
              <a className="dqctpZ" href="#d" onClick={noop}>Default</a>
              <a className="dqctpZ is-hover" href="#h" onClick={noop}>Hover</a>
              <a className="dqctpZ" href="#c" onClick={noop} aria-current="page">Current</a>
            </div>
          </div>
          <p className="spec-pad-note">Header nav .dqctpZ — Default · Hover (.is-hover) · Current (aria-current)</p>
          <StateStrip>
            <StateCell label="Nav child · Default">
              <ul className="iaVGHB-children-preview legacy-atom"><li><a href="#n" onClick={noop}>Child link</a></li></ul>
            </StateCell>
            <StateCell label="Nav child · Hover">
              <ul className="iaVGHB-children-preview legacy-atom"><li className="is-hover"><a href="#n" onClick={noop}>Child link</a></li></ul>
            </StateCell>
          </StateStrip>
          <div className="v3-stage v3-stage--header-dark">
            <StateStrip>
              <StateCell label="Hamburger · Default">
                <div className="legacy-atom cmdyuk" aria-hidden="true"><div className="jVUYoF"><span className="lfEjNp Header__NavHamburgerTopBar-sc-954rq4-3" /><span className="cIdjlv Header__NavHamburgerBottomBar-sc-954rq4-4" /></div></div>
              </StateCell>
              <StateCell label="Hamburger · Hover">
                <div className="legacy-atom cmdyuk" aria-hidden="true"><div className="jVUYoF is-hover"><span className="lfEjNp Header__NavHamburgerTopBar-sc-954rq4-3" /><span className="cIdjlv Header__NavHamburgerBottomBar-sc-954rq4-4" /></div></div>
              </StateCell>
              <StateCell label="Hamburger · Open">
                <div className="legacy-atom cmdyuk" aria-hidden="true"><div className="jVUYoF open"><span className="lfEjNp Header__NavHamburgerTopBar-sc-954rq4-3" /><span className="cIdjlv Header__NavHamburgerBottomBar-sc-954rq4-4" /></div></div>
              </StateCell>
            </StateStrip>
          </div>
          <p className="spec-pad-note">Mobile panel .iQZpVb.open / .fFPnWf.open accompany hamburger — layout detail deferred to Responsive</p>
        </div>
      </section>

      {/* 5. Overlays / disclosure */}
      <section className="spec-component-section">
        <h3>Overlays &amp; disclosure</h3>
        <StateStrip>
          <StateCell label="Search overlay · Closed"><div className="spec-state-overlay" data-selector=".jghZLf">Closed</div></StateCell>
          <StateCell label="Search overlay · Open"><div className="spec-state-overlay open" data-selector=".jghZLf.open">Open</div></StateCell>
          <StateCell label="All NYU · Closed"><div className="spec-state-overlay" data-selector=".hIGVcu">Closed</div></StateCell>
          <StateCell label="All NYU · Open"><div className="spec-state-overlay open" data-selector=".hIGVcu.open">Open</div></StateCell>
        </StateStrip>
        <p className="spec-pad-note">Fullscreen search ≤1038px → Responsive · Overlay close buttons excluded</p>
        <div className="n2-spec">
          <StateStrip>
            <StateCell label="Dropdown · Collapsed">
              <button type="button" className="custom-dropdown-trigger" aria-expanded="false"><span>Category</span><ChevronDown /></button>
            </StateCell>
            <StateCell label="Dropdown · Expanded">
              <div className="custom-dropdown-specimen">
                <button type="button" className="custom-dropdown-trigger" aria-expanded="true"><span>AI</span><ChevronDown open /></button>
                <div className="custom-dropdown-menu" role="listbox">
                  <button type="button" role="option" aria-selected="true">AI</button>
                  <button type="button" role="option" aria-selected="false">Workshops</button>
                  <button type="button" role="option" className="is-hover" aria-selected="false">Hover item</button>
                </div>
              </div>
            </StateCell>
            <StateCell label="Search · Default">
              <div className="custom-search"><input type="search" placeholder="Search" readOnly /></div>
            </StateCell>
            <StateCell label="Search · Focus-within">
              <div className="custom-search is-focus"><input type="search" placeholder="Search" readOnly /></div>
            </StateCell>
          </StateStrip>
        </div>
      </section>

      {/* 6. Nav trails & paging */}
      <section className="spec-component-section">
        <h3>Breadcrumbs &amp; pagination</h3>
        <div className="n2-spec">
          <StateStrip>
            <StateCell label="Crumb · Default"><nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#p" onClick={noop}>Parent</a></li></ol></nav></StateCell>
            <StateCell label="Crumb · Hover"><nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a className="is-hover" href="#p" onClick={noop}>Parent</a></li></ol></nav></StateCell>
            <StateCell label="Crumb · Current"><nav className="breadcrumbs" aria-label="Breadcrumb"><ol><li><a href="#c" aria-current="page" onClick={noop}>Current</a></li></ol></nav></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="Page · Default"><nav className="pagination"><ul><li><a href="#2" onClick={noop}>2</a></li></ul></nav></StateCell>
            <StateCell label="Page · Hover"><nav className="pagination"><ul><li><a className="is-hover" href="#2" onClick={noop}>2</a></li></ul></nav></StateCell>
            <StateCell label="Page · Current"><nav className="pagination"><ul><li><a href="#1" aria-current="page" onClick={noop}>1</a></li></ul></nav></StateCell>
            <StateCell label="Page · Disabled"><nav className="pagination"><ul><li><span className="page" aria-disabled="true">«</span></li></ul></nav></StateCell>
            <StateCell label="Dots"><nav className="pagination"><ul><li><span className="dots" aria-hidden="true">…</span></li></ul></nav></StateCell>
          </StateStrip>
        </div>
      </section>

      {/* 6b Article nav */}
      <section className="spec-component-section">
        <h3>Article navigation</h3>
        <StateStrip>
          <StateCell label="TOC · Default"><nav className="toc"><ol><li><a href="#a" onClick={noop}>Section</a></li></ol></nav></StateCell>
          <StateCell label="TOC · Hover"><nav className="toc"><ol><li><a className="is-hover" href="#a" onClick={noop}>Section</a></li></ol></nav></StateCell>
          <StateCell label="TOC · Active"><nav className="toc"><ol><li><a className="is-active" href="#a" onClick={noop} aria-current="true">Section</a></li></ol></nav></StateCell>
        </StateStrip>
        <StateStrip>
          <StateCell label="Prev/next · Default"><nav className="story-nav"><a href="#prev" onClick={noop}><span className="nav-label">Previous</span><span className="nav-title">Earlier story</span></a></nav></StateCell>
          <StateCell label="Prev/next · Hover"><nav className="story-nav"><a className="is-hover" href="#prev" onClick={noop}><span className="nav-label">Previous</span><span className="nav-title">Earlier story</span></a></nav></StateCell>
        </StateStrip>
        <p className="spec-pad-note">.is-next is alignment only, not an interaction state</p>
      </section>

      {/* 7 Listed items */}
      <section className="spec-component-section">
        <h3>Listed items</h3>
        <p className="spec-note-text">Index numbers and meta are optional.</p>
        <div className="air-commons-specimen">
          <StateStrip>
            <StateCell label="Default"><nav className="air-index" style={{ padding: 0 }}><AirRowSample /></nav></StateCell>
            <StateCell label="Hover"><nav className="air-index" style={{ padding: 0 }}><AirRowSample hover /></nav></StateCell>
          </StateStrip>
        </div>
      </section>

      {/* 8 Service rows */}
      <section className="spec-component-section">
        <h3>Service rows</h3>
        <div className="v3-spec">
          <StateStrip>
            <StateCell label="Default">
              <a className="service-row is-first is-last" href="#svc" onClick={noop}>
                <div className="service-media spec-media-slot" aria-hidden="true" />
                <div className="service-body"><h3><span className="service-title-text">Service title</span><span className="service-link-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25"><path d="M5 12h14" /><path d="M13 5l7 7-7 7" /></svg></span></h3><p>Supporting line</p></div>
              </a>
            </StateCell>
            <StateCell label="Hover / focus">
              <a className="service-row is-first is-last is-hover" href="#svc" onClick={noop}>
                <div className="service-media spec-media-slot" aria-hidden="true" />
                <div className="service-body"><h3><span className="service-title-text">Service title</span><span className="service-link-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25"><path d="M5 12h14" /><path d="M13 5l7 7-7 7" /></svg></span></h3><p>Supporting line</p></div>
              </a>
            </StateCell>
          </StateStrip>
        </div>
        <p className="spec-pad-note">v3: title + arrow → brand · do not revive legacy media-scale .is-active</p>
      </section>

      {/* 9 Content empty progress */}
      <section className="spec-component-section">
        <h3>Content · empty · progress</h3>
        <div className="n2-spec">
          <StateStrip>
            <StateCell label="Thumb · Loaded"><div className="thumb" style={{ maxWidth: '11rem' }}><img src="/assets/news/openai-decisions-api-1.jpg" alt="" /></div></StateCell>
            <StateCell label="Thumb · Empty"><div className="thumb is-empty" style={{ maxWidth: '11rem', maxHeight: '7.5rem' }} title=".thumb.is-empty" /></StateCell>
            <StateCell label="Figure · Loaded"><figure className="spec-state-figure"><img src="/assets/news/deepseek-harness.webp" alt="" /><figcaption>Caption</figcaption></figure></StateCell>
            <StateCell label="Figure · Empty"><div className="prose"><figure className="is-empty"><img alt="" /><figcaption>Hidden when empty</figcaption></figure><span className="spec-state-hint">display: none</span></div></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="Filter empty"><p className="empty">No stories match these filters.</p></StateCell>
            <StateCell label="Progress · 0%"><div className="progress-track"><div className="progress-bar" style={{ width: '0%' }} /></div></StateCell>
            <StateCell label="Progress · Mid"><div className="progress-track"><div className="progress-bar" style={{ width: '48%' }} /></div></StateCell>
            <StateCell label="Progress · Near end"><div className="progress-track"><div className="progress-bar" style={{ width: '92%' }} /></div></StateCell>
          </StateStrip>
        </div>
      </section>

      {/* 11 AI Commons */}
      <section className="spec-component-section">
        <h3>AI Commons controls</h3>
        <p className="spec-note-text">
          Surface-specific focus uses 2px violet / offset 4px. Filter buttons use <code>.active</code> + <code>aria-pressed</code>; disabled uses <code>:disabled</code>.
        </p>
        <div className="air-commons-specimen air-page">
          <StateStrip>
            <StateCell label="Preview · Default"><nav className="preview-bar"><a href="#hub" onClick={noop}>Hub</a></nav></StateCell>
            <StateCell label="Preview · Hover"><nav className="preview-bar"><a className="is-hover" href="#hub" onClick={noop}>Hub</a></nav></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="Filter · Default"><button type="button" className="air-filter-btn">Topic</button></StateCell>
            <StateCell label="Filter · Hover"><button type="button" className="air-filter-btn is-hover">Topic</button></StateCell>
            <StateCell label="Filter · Active"><button type="button" className="air-filter-btn active" aria-pressed="true">Topic</button></StateCell>
            <StateCell label="Filter · Disabled"><button type="button" className="air-filter-btn" disabled>Topic</button></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="Entry · Default"><div className="air-res-entry"><div className="air-res-title"><a href="#r" onClick={noop}>Resource title</a></div><p className="air-res-desc">Short description of the resource.</p></div></StateCell>
            <StateCell label="Entry · Hover"><div className="air-res-entry is-hover"><div className="air-res-title"><a href="#r" onClick={noop}>Resource title</a></div><p className="air-res-desc">Short description of the resource.</p></div></StateCell>
            <StateCell label="Title link · Hover"><div className="air-res-entry"><div className="air-res-title"><a className="is-hover" href="#r" onClick={noop}>Resource title</a></div></div></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="Linkrow · Default"><a className="air-linkrow" href="#lr" onClick={noop}><span className="air-linkrow-title">Link row title</span><span className="air-row-arrow" aria-hidden="true">{rowArrow}</span></a></StateCell>
            <StateCell label="Linkrow · Hover"><a className="air-linkrow is-hover" href="#lr" onClick={noop}><span className="air-linkrow-title">Link row title</span><span className="air-row-arrow" aria-hidden="true">{rowArrow}</span></a></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="Chip · Default"><a className="air-chip" href="#c" onClick={noop}>Chip</a></StateCell>
            <StateCell label="Chip · Hover"><a className="air-chip is-hover" href="#c" onClick={noop}>Chip</a></StateCell>
            <StateCell label="Chip primary · Default"><a className="air-chip air-chip-primary" href="#cp" onClick={noop}>Primary chip</a></StateCell>
            <StateCell label="Chip primary · Hover"><a className="air-chip air-chip-primary is-hover" href="#cp" onClick={noop}>Primary chip</a></StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="Mini · Default"><button type="button" className="air-mini-btn">Expand all</button></StateCell>
            <StateCell label="Mini · Hover"><button type="button" className="air-mini-btn is-hover">Expand all</button></StateCell>
            <StateCell label="More · Closed">
              <details className="air-more"><summary className="air-more-toggle"><span className="air-more-open">Read more</span><span className="air-more-close">Show less</span><span className="air-more-icon" aria-hidden="true">+</span></summary><div className="air-res-expand">Expanded copy.</div></details>
            </StateCell>
            <StateCell label="More · Open">
              <details className="air-more" open><summary className="air-more-toggle"><span className="air-more-open">Read more</span><span className="air-more-close">Show less</span><span className="air-more-icon" aria-hidden="true">+</span></summary><div className="air-res-expand">Expanded copy.</div></details>
            </StateCell>
          </StateStrip>
          <StateStrip>
            <StateCell label="air-btn · Default"><a className="air-btn air-btn-on-light" href="#ab" onClick={noop}>Action</a></StateCell>
            <StateCell label="air-btn · Hover"><a className="air-btn air-btn-on-light is-hover" href="#ab" onClick={noop}>Action</a></StateCell>
            <StateCell label="air-btn-solid · Default"><a className="air-btn air-btn-solid" href="#as" onClick={noop}>Solid</a></StateCell>
            <StateCell label="air-btn-solid · Hover"><a className="air-btn air-btn-solid is-hover" href="#as" onClick={noop}>Solid</a></StateCell>
          </StateStrip>
          <p className="spec-pad-note">.air-hidden filters content out of view · .air-expanded suppresses entry hover fill</p>
        </div>
      </section>

      {/* 12 Static */}
      <section className="spec-component-section">
        <h3>No interactive states</h3>
        <ul className="spec-cta-roles">
          <li>Badges / tags / kickers — static</li>
          <li>Logo link — no visual hover treatment</li>
          <li>Tertiary Spec buttons — no hover CSS</li>
          <li>Typography / media size tokens — not interactive</li>
          <li>Positional <code>.is-first</code> / <code>.is-last</code> — layout, not interaction</li>
        </ul>
      </section>
    </div>
  )
}

function ChevronDown({ open = false }) {
  return (
    <svg className={`spec-chevron${open ? ' is-open' : ''}`} aria-hidden="true" viewBox="0 0 12 12" width="12" height="12">
      <path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const searchIcon = (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" aria-hidden="true">
    <path d="M505 442.7L405.3 343c-4.5-4.5-10.6-7-17-7H372c27.6-35.3 44-79.7 44-128C416 93.1 322.9 0 208 0S0 93.1 0 208s93.1 208 208 208c48.3 0 92.7-16.4 128-44v16.3c0 6.4 2.5 12.5 7 17l99.7 99.7c9.4 9.4 24.6 9.4 33.9 0l28.3-28.3c9.4-9.4 9.4-24.6.1-34zM208 336c-70.7 0-128-57.2-128-128 0-70.7 57.2-128 128-128 70.7 0 128 57.2 128 128 0 70.7-57.2 128-128 128z" />
  </svg>
)
