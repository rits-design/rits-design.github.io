import { useState } from 'react'
import { CATEGORIES, FILE_COLUMNS, matrixRows } from '../catalog/matrixRows.jsx'

const JOIN_FILTERS = [
  { id: 'all', label: 'All rows' },
  { id: 'merged', label: 'Merged (shared)' },
  { id: 'home-only', label: 'rits_home_v3 only' },
  { id: 'news-only', label: 'rits_news_2 only' },
  { id: 'article-only', label: 'article only' },
  { id: 'ai-commons-only', label: 'ai_commons only' },
]

function matchesJoinFilter(row, joinFilter) {
  if (joinFilter === 'all') return true
  if (joinFilter === 'merged') return Boolean(row.mergeHomeAndNews || row.mergeAll || row.mergeNewsAndArticle || row.mergeAllFiles)
  if (joinFilter === 'home-only') return !row.mergeHomeAndNews && !row.mergeAll && Boolean(row.rits_home_v3)
  if (joinFilter === 'news-only') return !row.mergeHomeAndNews && !row.mergeAll && !row.mergeNewsAndArticle && Boolean(row.rits_news_2)
  if (joinFilter === 'article-only') return !row.mergeAll && !row.mergeNewsAndArticle && !row.rits_home_v3 && !row.rits_news_2 && Boolean(row.rits_news_article_v2)
  if (joinFilter === 'ai-commons-only') return !row.rits_home_v3 && !row.rits_news_2 && !row.rits_news_article_v2 && Boolean(row.ai_commons)
  return true
}

export default function ComponentMatrix() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [joinFilter, setJoinFilter] = useState('all')

  const catalogRows = matrixRows.filter((row) => !row.hideFromMatrix)
  const visibleRows = catalogRows.filter((row) => {
    const catOk = activeCategory === 'All' || row.category === activeCategory
    return catOk && matchesJoinFilter(row, joinFilter)
  })

  const countsByCategory = catalogRows.reduce((acc, row) => {
    acc[row.category] = (acc[row.category] || 0) + 1
    return acc
  }, {})

  const mergedCount = catalogRows.filter((r) => r.mergeHomeAndNews || r.mergeAll || r.mergeNewsAndArticle || r.mergeAllFiles).length
  const homeOnlyCount = catalogRows.filter((r) => !r.mergeHomeAndNews && !r.mergeAll && r.rits_home_v3).length
  const newsOnlyCount = catalogRows.filter((r) => !r.mergeHomeAndNews && !r.mergeAll && !r.mergeNewsAndArticle && r.rits_news_2).length
  const articleCount = catalogRows.filter((r) => r.rits_news_article_v2).length
  const aiCommonsCount = catalogRows.filter((r) => r.ai_commons).length

  const joinCounts = {
    all: catalogRows.length,
    merged: mergedCount,
    'home-only': homeOnlyCount,
    'news-only': newsOnlyCount,
    'article-only': articleCount,
    'ai-commons-only': aiCommonsCount,
  }

  return (
    <section className="matrix-section" aria-labelledby="matrix-heading">
      <header className="matrix-head">
        <div>
          <h2 id="matrix-heading">Component Matrix ({catalogRows.length} rows · outer join)</h2>
          <p className="section-note">
            Outer join across <code>rits_home_v3.html</code>, <code>rits_news_2.html</code>, <code>rits_news_article_v2.html</code>, and <code>ai_commons</code>: identical
            components are merged where they repeat, while page-specific variants leave other columns empty ({homeOnlyCount} home-only, {newsOnlyCount} news-only, {articleCount} article rows, {aiCommonsCount} AI Commons rows).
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
                  <div className="matrix-row-name">{row.name}{row.specCopied ? <span className="matrix-spec-copied" title="Copied to Design specification" aria-label="Copied to Design specification">✓</span> : null}</div>
                  <code className="matrix-row-selector">{row.selector}</code>
                  <ul className="matrix-row-specs">
                    {row.specs.map((spec) => (
                      <li key={spec}>{spec}</li>
                    ))}
                  </ul>
                </th>
                {row.mergeAllFiles ? (
                  <td colSpan={FILE_COLUMNS.length} className="matrix-cell-populated matrix-cell-merged">
                    <div className="matrix-merged-tag">Merged · rits_news_2.html + rits_news_article_v2.html · one footer across all four files</div>
                    {row.sharedSpecimen}
                  </td>
                ) : row.mergeAll ? (
                  <td colSpan={3} className="matrix-cell-populated matrix-cell-merged">
                    <div className="matrix-merged-tag">Merged · rits_home_v3.html + rits_news_2.html + rits_news_article_v2.html</div>
                    {row.sharedSpecimen}
                  </td>
                ) : row.mergeNewsAndArticle ? (
                  <>
                    {row.rits_home_v3 ? (
                      <td className="matrix-cell-populated">{row.rits_home_v3}</td>
                    ) : (
                      <td className="matrix-cell-empty" aria-label="Not in rits_home_v3.html" />
                    )}
                    <td colSpan={2} className="matrix-cell-populated matrix-cell-merged">
                      <div className="matrix-merged-tag">Merged · rits_news_2.html + rits_news_article_v2.html</div>
                      {row.sharedNewsArticleSpecimen}
                    </td>
                  </>
                ) : row.mergeHomeAndNews ? (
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
                {!row.mergeAllFiles && !row.mergeAll && !row.mergeNewsAndArticle && (row.rits_news_article_v2 ? (
                  <td className="matrix-cell-populated">{row.rits_news_article_v2}</td>
                ) : (
                  <td className="matrix-cell-empty" aria-label="Not in rits_news_article_v2.html" />
                ))}
                {!row.mergeAllFiles && (row.ai_commons ? (
                  <td className="matrix-cell-populated">{row.ai_commons}</td>
                ) : (
                  <td className="matrix-cell-empty" aria-label="Not in ai_commons" />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
