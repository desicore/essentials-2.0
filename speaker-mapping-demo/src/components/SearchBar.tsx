import { forwardRef } from 'react'
import { ChevronIcon, CloseIcon, SearchIcon } from './ui'

export const SearchBar = forwardRef<
  HTMLInputElement,
  {
    query: string
    /** Zero-based index of the current match. */
    index: number
    total: number
    onQuery: (q: string) => void
    onStep: (delta: 1 | -1) => void
  }
>(function SearchBar({ query, index, total, onQuery, onStep }, ref) {
  const hasQuery = query.trim().length > 0

  return (
    <div className="search-bar" role="search">
      <div className="search-field">
        <SearchIcon />
        <input
          ref={ref}
          type="text"
          value={query}
          placeholder="Search the transcript or a person"
          aria-label="Search the transcript"
          onChange={(e) => onQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              onStep(e.shiftKey ? -1 : 1)
            } else if (e.key === 'Escape' && query) {
              e.preventDefault()
              onQuery('')
            }
          }}
        />
        {query && (
          <button type="button" className="icon-btn search-clear" aria-label="Clear search" onClick={() => onQuery('')}>
            <CloseIcon size={14} />
          </button>
        )}
      </div>

      <span className="search-count" role="status" aria-live="polite">
        {hasQuery ? (total > 0 ? `${index + 1} of ${total}` : 'No matches') : ''}
      </span>

      <button
        type="button"
        className="icon-btn search-step search-prev"
        aria-label="Previous match"
        title="Previous match (Shift+Enter)"
        disabled={total === 0}
        onClick={() => onStep(-1)}
      >
        <ChevronIcon size={16} />
      </button>
      <button
        type="button"
        className="icon-btn search-step"
        aria-label="Next match"
        title="Next match (Enter)"
        disabled={total === 0}
        onClick={() => onStep(1)}
      >
        <ChevronIcon size={16} />
      </button>
    </div>
  )
})
