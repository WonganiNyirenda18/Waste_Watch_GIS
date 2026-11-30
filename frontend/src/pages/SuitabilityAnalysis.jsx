import { useState } from 'react'
import { Link } from 'react-router-dom'

const PROFILES = {
  balanced: { water: 30, residential: 25, roads: 15, population: 15, landuse: 15 },
  environmental: { water: 35, residential: 30, roads: 10, population: 10, landuse: 15 },
  accessibility: { water: 20, residential: 20, roads: 30, population: 15, landuse: 15 },
}

const PROFILE_CARDS = [
  {
    id: 'balanced',
    title: 'Balanced',
    description: 'Equal emphasis across environmental separation and transport access.',
    summary: '30 · 25 · 15 · 15 · 15%',
    isSummaryMuted: false,
  },
  {
    id: 'environmental',
    title: 'Environmental',
    description: 'Prioritizes distance from water bodies (35%) and residential areas (30%).',
    summary: '35 · 30 · 10 · 10 · 15%',
    isSummaryMuted: false,
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    description: 'Prioritizes road network proximity (30%) for waste collection transport.',
    summary: '20 · 20 · 30 · 15 · 15%',
    isSummaryMuted: false,
  },
  {
    id: 'custom',
    title: 'Custom Weights',
    description: 'Adjust all five criteria manually. Weights must total exactly 100%.',
    summary: 'User-defined · 100%',
    isSummaryMuted: true,
  },
]

const CRITERIA = [
  {
    key: 'water',
    label: 'Distance from water bodies',
    description: 'Separation from rivers and streams.',
  },
  {
    key: 'residential',
    label: 'Distance from residential areas',
    description: 'Buffers settlements and built-up neighborhoods.',
  },
  {
    key: 'roads',
    label: 'Road accessibility',
    description: 'Proximity to road network for collection vehicles.',
  },
  {
    key: 'population',
    label: 'Population density',
    description: 'Prefers lower density areas from WorldPop raster.',
  },
  {
    key: 'landuse',
    label: 'Land use / land cover',
    description: 'Reclassifies ESA WorldCover land-cover categories.',
  },
]

export default function SuitabilityAnalysis() {
  const [activeProfile, setActiveProfile] = useState('environmental')
  const [weights, setWeights] = useState(PROFILES.environmental)

  const total =
    weights.water + weights.residential + weights.roads + weights.population + weights.landuse
  const isTotalValid = total === 100

  function selectProfile(name) {
    setActiveProfile(name)
    if (PROFILES[name]) {
      setWeights({ ...PROFILES[name] })
    }
  }

  function handleSliderChange(key, value) {
    const parsed = Math.max(0, Math.min(100, Number(value)))
    const otherTotal = Object.entries(weights).reduce(
      (sum, [k, val]) => (k === key ? sum : sum + val),
      0,
    )
    const maxAllowed = Math.max(0, 100 - otherTotal)

    if (parsed > weights[key] && weights[key] >= maxAllowed) {
      return
    }

    if (activeProfile !== 'custom') {
      setActiveProfile('custom')
    }

    setWeights((prev) => {
      const current = prev[key]
      const prevOtherTotal = Object.entries(prev).reduce(
        (sum, [k, val]) => (k === key ? sum : sum + val),
        0,
      )
      const prevMaxAllowed = Math.max(0, 100 - prevOtherTotal)

      if (parsed > current && current >= prevMaxAllowed) {
        return prev
      }

      const clamped = Math.min(parsed, prevMaxAllowed)
      if (clamped === current) {
        return prev
      }

      return {
        ...prev,
        [key]: clamped,
      }
    })
  }

  function handleSliderKeyDown(event) {
    const isIncreaseKey = ['ArrowRight', 'ArrowUp', 'PageUp', 'End'].includes(event.key)
    if (isIncreaseKey && total >= 100) {
      event.preventDefault()
    }
  }

  function handleRunClick(event) {
    if (!isTotalValid) {
      event.preventDefault()
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body antialiased">
      {/* Persistent Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 bg-light-surface-container-low border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col justify-between">
        <div className="p-6 flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <div className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                recycling
              </span>
            </div>
            <div>
              <p className="font-headline text-title-md text-light-on-surface">WasteWatch GIS</p>
              <p className="text-body-sm text-light-on-surface-variant">Lilongwe City Council</p>
            </div>
          </div>

          <nav aria-label="Primary navigation" className="flex flex-col gap-gutter-xs">
            <Link
              to="/"
              className="flex items-center gap-gutter-md px-3 py-2.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                dashboard
              </span>
              <span>Overview</span>
            </Link>
            <Link
              to="/suitability-analysis"
              aria-current="page"
              className="flex items-center gap-gutter-md px-3 py-2.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                tune
              </span>
              <span>Suitability Analysis</span>
            </Link>
            <Link
              to="/suitability-map"
              className="flex items-center gap-gutter-md px-3 py-2.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                map
              </span>
              <span>Map Explorer</span>
            </Link>
            <div className="pt-3 mt-2 border-t border-light-outline-variant flex flex-col gap-gutter-xs" />
          </nav>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-4 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Suitability Analysis Categories
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-md">
              <span
                className="material-symbols-outlined text-[16px] text-light-primary"
                aria-hidden="true"
              >
                location_on
              </span>
              Lilongwe City Study Area
            </span>
          </div>
          <div className="flex items-center gap-gutter-md">
            <Link
              to="/suitability-map"
              className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                map
              </span>
              <span>View Map Results</span>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 flex flex-col gap-gutter-lg max-w-7xl w-full mx-auto">
          {/* Guided Workflow Steps */}
          <section
            aria-label="Analysis workflow steps"
            className="flex flex-wrap items-center gap-gutter-md text-label-md"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                check_circle
              </span>
              <span>1. Study Area: Lilongwe City</span>
            </span>
            <span
              className="material-symbols-outlined text-light-on-surface-variant text-[18px]"
              aria-hidden="true"
            >
              arrow_forward
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary">
              <span>2. Select Profile &amp; Criteria Weights</span>
            </span>
            <span
              className="material-symbols-outlined text-light-on-surface-variant text-[18px]"
              aria-hidden="true"
            >
              arrow_forward
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-surface-container text-light-on-surface-variant">
              <span>3. Run GIS Engine &amp; Inspect Map</span>
            </span>
          </section>

          {/* Profile / Category Selection Cards */}
          <section aria-label="Analysis profiles">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-3">
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Choose an Analysis Profile
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
              {PROFILE_CARDS.map((card) => {
                const isSelected = activeProfile === card.id
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => selectProfile(card.id)}
                    className={`text-left h-full bg-light-surface-container-lowest rounded-md p-5 flex flex-col justify-between gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change ${
                      isSelected
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <h3
                        className={`font-headline text-title-md ${
                          isSelected ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        {card.title}
                      </h3>
                    </div>
                    <p
                      className={`text-body-sm text-pretty ${
                        isSelected ? 'text-light-on-surface' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {card.description}
                    </p>
                    <span
                      className={`font-mono text-mono-sm tabular-nums ${
                        card.isSummaryMuted ? 'text-light-on-surface-variant' : 'text-light-primary'
                      }`}
                    >
                      {card.summary}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Two-Column Weighting Controls & Run Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Left: Five Criteria Sliders */}
            <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-4">
                <div>
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    Five Weighted Criteria
                  </h2>
                  <p className="text-body-sm text-light-on-surface-variant">
                    All weights must be non-negative and sum to exactly 100%.
                  </p>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="text-label-md text-light-on-surface-variant">Total:</span>
                  <span
                    role="status"
                    className={`inline-flex items-center justify-center px-3 py-1 rounded-full tabular-nums ${
                      isTotalValid
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-error text-light-on-error'
                    }`}
                  >
                    <span className="font-mono text-mono-md">{total}%</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-lg">
                {CRITERIA.map((criterion) => (
                  <label key={criterion.key} className="flex flex-col gap-gutter-xs w-full">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-lg text-light-on-surface">
                        {criterion.label}{' '}
                        <span className="font-mono text-mono-sm text-light-on-surface-variant">
                          ({criterion.key})
                        </span>
                      </span>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        {weights[criterion.key]}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={weights[criterion.key]}
                      onChange={(e) => handleSliderChange(criterion.key, e.target.value)}
                      onKeyDown={handleSliderKeyDown}
                      className="w-full h-2 bg-light-surface-container-high rounded-full appearance-none cursor-pointer accent-light-primary"
                    />
                    <span className="text-body-sm text-light-on-surface-variant">
                      {criterion.description}
                    </span>
                  </label>
                ))}
              </div>

              {!isTotalValid && (
                <div
                  className="flex items-start gap-gutter-md p-3.5 rounded bg-light-surface-container-low border border-status-warning"
                  role="alert"
                >
                  <span
                    className="material-symbols-outlined text-status-warning text-[20px] shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    warning
                  </span>
                  <span className="text-body-sm text-light-on-surface">
                    Current total is {total}% ({100 - total}% remaining). Adjust criteria so weights
                    equal exactly 100%.
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => selectProfile('balanced')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change"
                >
                  <span>Reset to Balanced</span>
                </button>
              </div>
            </section>

            {/* Right: Stage 1 Mandatory Exclusions & Submit */}
            <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    Stage 1: Mandatory Exclusions
                  </h2>
                  <span className="w-3 h-3 rounded-full bg-exclusion" aria-hidden="true" />
                </header>
                <p className="text-body-sm text-light-on-surface-variant text-pretty">
                  Before weighted scoring runs, the backend removes known existing disposal sites
                  and their surrounding buffer zones so they are never recommended as new sites.
                </p>
                <div className="bg-light-surface-container-low rounded p-3.5 flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface">
                      Area 38 Disposal Site
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container text-label-sm">
                      Excluded + Buffer
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-md text-light-on-surface">
                      Chinsenseta Site
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-light-surface-container-high text-light-on-surface-variant text-label-sm">
                      Proposed (Verify)
                    </span>
                  </div>
                </div>
              </article>

              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col gap-gutter-md">
                <Link
                  to="/suitability-map"
                  state={{ profile: activeProfile, weights }}
                  onClick={handleRunClick}
                  aria-disabled={!isTotalValid}
                  className={`w-full inline-flex items-center justify-center gap-gutter-sm px-5 py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change ${
                    isTotalValid
                      ? 'hover:bg-light-primary-container'
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    play_arrow
                  </span>
                  <span>Run Suitability Analysis</span>
                </Link>
              </article>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}
