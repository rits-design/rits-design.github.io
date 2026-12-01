import { useState } from 'react'
import { CATEGORIES, FILE_COLUMNS, matrixRows } from '../catalog/matrixRows.jsx'

const JOIN_FILTERS = [
  { id: 'all', label: 'All rows' },
  { id: 'merged', label: 'Merged (shared)' },
  { id: 'home-only', label: 'rits_home_v3 only' },
  { id: 'news-only', label: 'rits_news_2 only' },
]

function matchesJoinFilter(row, joinFilter) {
  if (joinFilter === 'all') return true
  if (joinFilter === 'merged') return Boolean(row.mergeHomeAndNews)
  if (joinFilter === 'home-only') return !row.mergeHomeAndNews && Boolean(row.rits_home_v3)
  if (joinFilter === 'news-only') return !row.mergeHomeAndNews && Boolean(row.rits_news_2)
  return true
}

export default function ComponentMatrix() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [joinFilter, setJoinFilter] = useState('all')

  const visibleRows = matrixRows.filter((row) => {
    const catOk = activeCategory === 'All' || row.category === activeCategory
    return catOk && matchesJoinFilter(row, joinFilter)
  })

  const countsByCategory = matrixRows.reduce((acc, row) => {
    acc[row.category] = (acc[row.category] || 0) + 1
    return acc
  }, {})

  const mergedCount = matrixRows.filter((r) => r.mergeHomeAndNews).length
  const homeOnlyCount = matrixRows.filter((r) => !r.mergeHomeAndNews && r.rits_home_v3).length
  const newsOnlyCount = matrixRows.filter((r) => !r.mergeHomeAndNews && r.rits_news_2).length

  const joinCounts = {
    all: matrixRows.length,
    merged: mergedCount,
    'home-only': homeOnlyCount,
    'news-only': newsOnlyCount,
  }

  return (
    <section className="matrix-section" aria-labelledby="matrix-heading">
      <header className="matrix-head">
        <div>
          <h2 id="matrix-heading">Component Matrix ({matrixRows.length} rows · outer join)</h2>
          <p className="section-note">
            Outer join across <code>rits_home_v3.html</code> and <code>rits_news_2.html</code>: identical
            components are merged across both columns ({mergedCount} shared), while page-specific variants leave the
            other column empty ({homeOnlyCount} home-only, {newsOnlyCount} news-only).
          </p>
        </div>

        <div className="matrix-filters" role="group" aria-label="Filter by component category">
          {CATEGORIES.map((category) => {
            const count = category === 'All' ? matrixRows.length : countsByCategory[category] || 0
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                className={isActive ? 'matrix-filter-btn is-active' : 'matrix-filter-btn'}
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
              >
                <span>{category}</span>
                <span className="matrix-filter-count">{count}</span>
              </button>
            )
          })}
        </div>

        <div className="matrix-filters" role="group" aria-label="Filter by file presence">
          {JOIN_FILTERS.map((f) => {
            const isActive = joinFilter === f.id
            return (
              <button
                key={f.id}
                type="button"
                className={isActive ? 'matrix-filter-btn is-active' : 'matrix-filter-btn'}
                aria-pressed={isActive}
                onClick={() => setJoinFilter(f.id)}
              >
                <span>{f.label}</span>
                <span className="matrix-filter-count">{joinCounts[f.id]}</span>
              </button>
            )
          })}
        </div>
      </header>

      <div className="matrix-table-wrap">
        <table className="matrix-table">
          <thead>
            <tr>
              <th scope="col" className="matrix-col-meta">
                Component / Variant
              </th>
              {FILE_COLUMNS.map((col) => (
                <th
                  key={col.id}
                  scope="col"
                  className={col.status === 'populated' ? 'matrix-col-populated' : 'matrix-col-pending'}
                >
                  <div className="matrix-th-inner">
                    <code>{col.label}</code>
                    <span className={`matrix-status matrix-status--${col.status}`}>
                      {col.status === 'populated' ? 'Populated' : 'Pending'}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row) => (
              <tr key={row.id} id={row.id}>
                <th scope="row" className="matrix-row-meta">
                  <div className="matrix-row-category">{row.category}</div>
                  <div className="matrix-row-name">{row.name}</div>
                  <code className="matrix-row-selector">{row.selector}</code>
                  <ul className="matrix-row-specs">
                    {row.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                </th>
                {row.mergeHomeAndNews ? (
                  <td colSpan={2} className="matrix-cell-populated matrix-cell-merged">
                    <div className="matrix-merged-tag">Merged · rits_home_v3.html + rits_news_2.html</div>
                    {row.sharedSpecimen}
                  </td>
                ) : (
                  <>
                    {row.rits_home_v3 ? (
                      <td className="matrix-cell-populated">{row.rits_home_v3}</td>
                    ) : (
                      <td className="matrix-cell-empty" aria-label="Not in rits_home_v3.html" />
                    )}
                    {row.rits_news_2 ? (
                      <td className="matrix-cell-populated">{row.rits_news_2}</td>
                    ) : (
                      <td className="matrix-cell-empty" aria-label="Not in rits_news_2.html" />
                    )}
                  </>
                )}
                <td className="matrix-cell-pending">—</td>
                <td className="matrix-cell-pending">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
