import { useState } from 'react'
import './designs.css'

const pages = {
  home: {
    name: 'Home page',
    versions: {
      v1: '/designs/home/mock_index.html',
      v2: '/designs/home/rits_landing.html',
      v3: '/designs/home/rits_landing_v3.html',
      v4: '/designs/home/rits_landing_v4.html',
    },
    children: ['digitalLearning', 'digitalScholarship', 'digitalStudio', 'emerging', 'spaces', 'aiGuidance', 'news'],
    site: [
      ['Data Services', '/data-services/'],
      ['Contact', '/contact/'],
      ['About RITS', '/about-rits/'],
    ],
  },
  digitalLearning: {
    name: 'Digital Learning',
    versions: { v1: '/designs/digital-learning/digital-learning-design.html', v2: '/designs/digital-learning/digital-learning-v2.html' },
  },
  digitalScholarship: {
    name: 'Digital Scholarship',
    versions: {
      v1: '/designs/digital-scholarship/digital_scholarship.html',
      v2: '/designs/digital-scholarship/digital_scholarship_v2.html',
      v3: '/designs/digital-scholarship/digital_scholarship_v3.html',
    },
  },
  digitalStudio: {
    name: 'Digital Studio',
    versions: { v1: '/designs/digital-studio/digital-studio.html' },
    shared: ['spaces'],
    site: [
      ['Instructional Modules', '/digital-studio/instructional-video-modules/'],
      ['Workshops', '/digital-studio/workshops/'],
      ['Mini Course', '/digital-studio/mini-course/'],
    ],
  },
  emerging: {
    name: 'Emerging Technologies',
    versions: { v1: '/designs/emerging-technologies/emerging-technologies.html' },
    site: [
      ['XR Space', '/emerging-technologies/xr-space/'],
      ['Devices', '/emerging-technologies/device/'],
      ['XR titles', '/emerging-technologies/xr-space/xr-space-titles/'],
      ['Use cases', '/emerging-technologies/use_case/'],
      ['Consultation', '/emerging-technologies/consultation/'],
      ['Partnership', '/emerging-technologies/et-partnership/'],
    ],
  },
  spaces: { name: 'Interactive Spaces', versions: { v1: '/designs/interactive-spaces/interactive-spaces.html' } },
  aiGuidance: {
    name: 'AI Guidance',
    versions: {
      v1: '/designs/ai-guidance/ai-guidance.html',
      v2: '/designs/ai-guidance/ai-guidance-v2.html',
    },
    site: [
      ['AI Workshops', '/genai/workshops/'],
      ['NYU AI Policies & Resources', '/genai/nyu-ai-policies/'],
      ['The RITS AI Stack', '/genai/ai-stack/'],
      ['Embodied AI', '/genai/embodied-ai/'],
      ['AI Tools & Models Directory', '/ai/models/'],
      ['AI News', '/news/?category=ai'],
    ],
  },
  news: {
    name: 'News',
    versions: { v2: '/designs/news/rits_news_2.html' },
    children: ['article'],
  },
  article: {
    name: 'News article',
    versions: { v1: '/designs/news/rits_news_article(3).html', v2: '/designs/news/rits_news_article_v2.html' },
  },
}

const pageCount = Object.keys(pages).length
const versionCount = Object.values(pages).reduce((sum, page) => sum + Object.keys(page.versions).length, 0)

const thumbnails = import.meta.glob('../../assets/designs/*.webp', { eager: true, import: 'default' })

function latestVersion(versions) {
  return Object.keys(versions).at(-1)
}

function PageNode({ id }) {
  const { name, versions } = pages[id]
  const [preview, setPreview] = useState(null)
  const latest = latestVersion(versions)
  const shown = preview || latest
  return (
    <div className="map-node">
      <a className="design-card" href={versions[latest]} aria-label={name + ' ' + latest}>
        <img src={thumbnails[`../../assets/designs/${id}-${shown}.webp`]} width="480" height="260" alt="" />
        <span>{name}</span>
      </a>
      <div className="map-versions" role="group" aria-label={name + ' versions'}>
        {Object.entries(versions).map(([version, href]) => (
          <a key={version} href={href} className={shown === version ? 'is-preview' : undefined}
            aria-label={`Open ${name} ${version}`}
            onPointerEnter={() => setPreview(version)} onPointerLeave={() => setPreview(null)}
            onFocus={() => setPreview(version)} onBlur={() => setPreview(null)}>
            {version}
          </a>
        ))}
      </div>
    </div>
  )
}

function Branch({ id, showSite }) {
  const { name, children, shared, site } = pages[id]
  const links = showSite && site ? site : []
  return (
    <li>
      <PageNode id={id} />
      {(shared || links.length > 0) && (
        <ul className="site-links" aria-label={name + ' related pages'}>
          {shared?.map(pageId => {
            const page = pages[pageId]
            const version = latestVersion(page.versions)
            return (
              <li key={pageId}>
                <a className="shared-page" href={page.versions[version]}>
                  <span>{page.name} <small>Also on Home</small></span>
                  <strong>{version}</strong>
                </a>
              </li>
            )
          })}
          {links.map(([label, path]) => (
            <li key={path}>
              <a href={'http://localhost:8000' + path}>{label} <span aria-hidden="true">↗</span></a>
            </li>
          ))}
        </ul>
      )}
      {children && (
        <ul className="map-branches" aria-label={name + ' child pages'}>
          {children.map(child => <Branch key={child} id={child} showSite={showSite} />)}
        </ul>
      )}
    </li>
  )
}

export default function DesignsView() {
  const [showSite, setShowSite] = useState(false)
  return (
    <main className="page--designs">
      <header className="map-header">
        <div>
          <h1>Design map</h1>
          <p>{pageCount} pages · {versionCount} versions</p>
        </div>
        <label>
          <input type="checkbox" checked={showSite} onChange={event => setShowSite(event.target.checked)} />
          Show local site links
        </label>
      </header>
      <nav className="design-map" aria-label="Page designs">
        <ul className="map-root">
          <Branch id="home" showSite={showSite} />
        </ul>
      </nav>
      <p className="map-note">
        Hover or focus a version to preview it. Select it to open the page.
        {showSite && ' Links marked ↗ use the RITS server on localhost:8000.'}
      </p>
    </main>
  )
}
