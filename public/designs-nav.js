/**
 * Floating control for standalone mock pages:
 * - Back to Designs catalog
 * - Version switcher for the current page
 * Click back to leave. Hold ~220ms then drag to reposition.
 * Skipped when embedded in an iframe.
 */
(function () {
  if (window.self !== window.top) return

  const VER_KEY = 'rits-designs-ver'
  const STORAGE_KEY = 'rits-designs-nav-pos'
  const margin = 16
  const HOLD_MS = 220

  // Page → version → standalone mock path
  const PAGES = {
    aiGuidance: {
      v1: '/designs/ai-guidance/ai-guidance.html',
      v2: '/designs/ai-guidance/ai-guidance-v2.html',
    },
    article: {
      v1: '/designs/news/rits_news_article(3).html',
      v2: '/designs/news/rits_news_article_v2.html',
    },
    digitalLearning: {
      v1: '/designs/digital-learning/digital-learning-design.html',
      v2: '/designs/digital-learning/digital-learning-v2.html',
    },
    digitalScholarship: {
      v1: '/designs/digital-scholarship/digital_scholarship.html',
      v2: '/designs/digital-scholarship/digital_scholarship_v2.html',
      v3: '/designs/digital-scholarship/digital_scholarship_v3.html',
    },
    home: {
      v1: '/designs/home/mock_index.html',
      v2: '/designs/home/rits_landing.html',
      v3: '/designs/home/rits_landing_v3.html',
      v4: '/designs/home/rits_landing_v4.html',
    },
  }

  function normalizePath(pathname) {
    const p = pathname.replace(/\/+$/, '') || '/'
    return p
  }

  function resolveCurrent() {
    const path = normalizePath(window.location.pathname)
    for (const [pageId, versions] of Object.entries(PAGES)) {
      for (const [ver, href] of Object.entries(versions)) {
        if (normalizePath(href) === path) {
          return { pageId, ver, versions }
        }
      }
    }
    return null
  }

  const current = resolveCurrent()
  if (current) {
    try {
      sessionStorage.setItem(VER_KEY + ':' + current.pageId, current.ver)
    } catch (_) {}
  }

  const backHref = '/?view=designs'

  const style = document.createElement('style')
  style.textContent = `
    .designs-nav {
      position: fixed;
      z-index: 2147483646;
      display: inline-flex;
      align-items: stretch;
      min-height: 2.75rem;
      border-radius: 999px;
      background: #57068C;
      color: #fff;
      font: 600 0.875rem/1.2 "Helvetica Neue", Helvetica, Arial, system-ui, sans-serif;
      letter-spacing: 0.01em;
      box-shadow: 0 8px 24px rgba(27, 26, 32, 0.28);
      cursor: grab;
      touch-action: none;
      user-select: none;
      -webkit-user-select: none;
      overflow: hidden;
    }
    .designs-nav:active,
    .designs-nav.is-dragging { cursor: grabbing; }
    .designs-nav.is-dragging { opacity: 0.92; }
    .designs-nav a,
    .designs-nav button {
      appearance: none;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      letter-spacing: inherit;
      text-decoration: none;
      cursor: inherit;
    }
    .designs-nav__back,
    .designs-nav__ver {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      min-height: 2.75rem;
      padding: 0 0.9rem;
    }
    .designs-nav__back {
      padding-left: 0.85rem;
    }
    .designs-nav__back:focus-visible,
    .designs-nav__ver:focus-visible {
      outline: 3px solid #0B5FFF;
      outline-offset: -3px;
    }
    .designs-nav__icon {
      display: inline-flex;
      width: 1rem;
      height: 1rem;
      flex: 0 0 auto;
    }
    .designs-nav__icon svg {
      display: block;
      width: 100%;
      height: 100%;
    }
    .designs-nav__versions {
      display: inline-flex;
      align-items: stretch;
      border-left: 1px solid rgba(255, 255, 255, 0.22);
      background: rgba(0, 0, 0, 0.14);
    }
    .designs-nav__ver {
      min-width: 2.5rem;
      padding: 0 0.75rem;
      color: rgba(255, 255, 255, 0.72);
    }
    .designs-nav__ver + .designs-nav__ver {
      border-left: 1px solid rgba(255, 255, 255, 0.14);
    }
    .designs-nav__ver.is-active {
      color: #fff;
      background: rgba(255, 255, 255, 0.16);
    }
    .designs-nav__ver:hover {
      color: #fff;
    }
  `
  document.head.appendChild(style)

  const root = document.createElement('div')
  root.className = 'designs-nav'
  root.setAttribute('role', 'navigation')
  root.setAttribute('aria-label', 'Design mock controls')

  const back = document.createElement('a')
  back.className = 'designs-nav__back'
  back.href = backHref
  back.setAttribute('aria-label', 'Back to Designs')
  back.title = 'Back to Designs · hold panel to drag'
  back.innerHTML =
    '<span class="designs-nav__icon" aria-hidden="true">' +
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M10 3 5 8l5 5"/><path d="M5.5 8h7.5"/>' +
    '</svg></span><span>Designs</span>'

  root.appendChild(back)

  let didDrag = false

  if (current) {
    const versions = document.createElement('div')
    versions.className = 'designs-nav__versions'
    versions.setAttribute('role', 'tablist')
    versions.setAttribute('aria-label', 'Design version')

    Object.entries(current.versions).forEach(([ver, href]) => {
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'designs-nav__ver' + (ver === current.ver ? ' is-active' : '')
      btn.setAttribute('role', 'tab')
      btn.setAttribute('aria-selected', ver === current.ver ? 'true' : 'false')
      btn.textContent = ver
      btn.title = ver === current.ver ? `Current version (${ver})` : `Switch to ${ver}`
      btn.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        if (ver === current.ver || didDrag) return
        window.location.href = href
      })
      versions.appendChild(btn)
    })

    root.appendChild(versions)
  }

  let pos = { left: margin, top: null, bottom: margin }

  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null')
    if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
      pos = { left: saved.left, top: saved.top, bottom: null }
    }
  } catch (_) {}

  function applyPos() {
    root.style.left = pos.left != null ? `${pos.left}px` : 'auto'
    root.style.top = pos.top != null ? `${pos.top}px` : 'auto'
    root.style.bottom = pos.bottom != null ? `${pos.bottom}px` : 'auto'
    root.style.right = 'auto'
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n))
  }

  function savePos() {
    const rect = root.getBoundingClientRect()
    pos = { left: rect.left, top: rect.top, bottom: null }
    applyPos()
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ left: pos.left, top: pos.top }))
    } catch (_) {}
  }

  applyPos()
  document.body.appendChild(root)

  requestAnimationFrame(() => {
    const rect = root.getBoundingClientRect()
    const maxL = Math.max(margin, window.innerWidth - rect.width - margin)
    const maxT = Math.max(margin, window.innerHeight - rect.height - margin)
    if (pos.top != null) {
      pos.left = clamp(pos.left, margin, maxL)
      pos.top = clamp(pos.top, margin, maxT)
      applyPos()
    }
  })

  let pointerId = null
  let originL = 0
  let originT = 0
  let startX = 0
  let startY = 0
  let holdTimer = null
  let canDrag = false

  function clearHold() {
    if (holdTimer) {
      clearTimeout(holdTimer)
      holdTimer = null
    }
  }

  root.addEventListener('pointerdown', (e) => {
    if (e.button != null && e.button !== 0) return
    const rect = root.getBoundingClientRect()
    pointerId = e.pointerId
    originL = rect.left
    originT = rect.top
    startX = e.clientX
    startY = e.clientY
    canDrag = false
    didDrag = false
    clearHold()
    holdTimer = setTimeout(() => {
      canDrag = true
      root.classList.add('is-dragging')
      try {
        root.setPointerCapture(pointerId)
      } catch (_) {}
    }, HOLD_MS)
  })

  root.addEventListener('pointermove', (e) => {
    if (pointerId == null || e.pointerId !== pointerId) return
    if (!canDrag) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) clearHold()
      return
    }
    didDrag = true
    const dx = e.clientX - startX
    const dy = e.clientY - startY
    const rect = root.getBoundingClientRect()
    const maxL = Math.max(margin, window.innerWidth - rect.width - margin)
    const maxT = Math.max(margin, window.innerHeight - rect.height - margin)
    pos = {
      left: clamp(originL + dx, margin, maxL),
      top: clamp(originT + dy, margin, maxT),
      bottom: null,
    }
    applyPos()
  })

  function endPointer(e) {
    if (pointerId == null || e.pointerId !== pointerId) return
    clearHold()
    root.classList.remove('is-dragging')
    try {
      root.releasePointerCapture(pointerId)
    } catch (_) {}
    pointerId = null
    if (didDrag) savePos()
  }

  root.addEventListener('pointerup', endPointer)
  root.addEventListener('pointercancel', endPointer)

  back.addEventListener('click', (e) => {
    if (!didDrag) return
    e.preventDefault()
    e.stopPropagation()
    didDrag = false
  })

  window.addEventListener('resize', () => {
    const rect = root.getBoundingClientRect()
    const maxL = Math.max(margin, window.innerWidth - rect.width - margin)
    const maxT = Math.max(margin, window.innerHeight - rect.height - margin)
    if (pos.top != null) {
      pos.left = clamp(rect.left, margin, maxL)
      pos.top = clamp(rect.top, margin, maxT)
      applyPos()
    }
  })
})()
