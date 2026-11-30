import { Link } from 'react-router-dom'

const SUITABILITY_DISTRIBUTION = [
  {
    label: 'Very High',
    colorClass: 'bg-suit-very-high',
    cells: '3,128',
    percentage: 7.4,
  },
  {
    label: 'High',
    colorClass: 'bg-suit-high',
    cells: '7,574',
    percentage: 18.0,
  },
  {
    label: 'Moderate',
    colorClass: 'bg-suit-moderate',
    cells: '12,986',
    percentage: 30.9,
  },
  {
    label: 'Low',
    colorClass: 'bg-suit-low',
    cells: '13,793',
    percentage: 32.8,
  },
  {
    label: 'Very Low',
    colorClass: 'bg-suit-very-low',
    cells: '4,542',
    percentage: 10.8,
  },
]

export default function OverviewDashboard() {
  const hasAnalysisResults = true

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-surface text-light-on-surface font-body">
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
              <p className="font-headline text-title-md text-light-on-surface">
                WasteWatch GIS
              </p>
              <p className="text-body-sm text-light-on-surface-variant">
                Lilongwe City Council
              </p>
            </div>
          </div>

          <nav aria-label="Primary navigation" className="flex flex-col gap-gutter-xs">
            <Link
              to="/"
              aria-current="page"
              className="flex items-center gap-gutter-md px-3 py-2.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                dashboard
              </span>
              <span>Overview</span>
            </Link>
            <Link
              to="/suitability-analysis"
              className="flex items-center gap-gutter-md px-3 py-2.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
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
          </nav>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-4 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Overview Dashboard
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
              to="/suitability-analysis"
              className="inline-flex items-center justify-center gap-gutter-sm px-5 py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
            >
              <span>Locate new site</span>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 flex flex-col gap-gutter-lg max-w-7xl w-full mx-auto">
          {/* Session KPI Row */}
          <section aria-label="Latest session analysis metrics">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-3">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Latest Session Analysis
                </h2>
              </div>
            </div>

            {!hasAnalysisResults ? (
              <div className="bg-light-surface-container-lowest border border-dashed border-light-outline-variant rounded-md p-6 mb-4 text-center">
                <p className="font-headline text-title-md text-light-on-surface">
                  No analysis results available yet
                </p>
                <p className="text-body-sm text-light-on-surface-variant mt-1">
                  Run a suitability analysis via POST /api/analysis/run to populate statistics and
                  classification counts.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-gutter-sm">
                  <header className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      Valid Cells
                    </h3>
                  </header>
                  <div>
                    <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                      42,023
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant mt-1">
                      Evaluated across 5 weighted criteria
                    </p>
                  </div>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-gutter-sm">
                  <header className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      Mean Score
                    </h3>
                  </header>
                  <div>
                    <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                      45.65{' '}
                      <span className="text-body-md text-light-on-surface-variant font-body">
                        / 100
                      </span>
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant mt-1 tabular-nums">
                      Min 7.00 · Max 100.00
                    </p>
                  </div>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-gutter-sm">
                  <header className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      Suitable Cells
                    </h3>
                  </header>
                  <div>
                    <p className="font-headline text-headline-lg text-suit-very-high tabular-nums">
                      10,702
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant mt-1 tabular-nums">
                      High &amp; Very High (25.5% of valid)
                    </p>
                  </div>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col justify-between gap-gutter-sm">
                  <header className="flex items-center justify-between gap-2">
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      Missing Land Use
                    </h3>
                  </header>
                  <div>
                    <p className="font-headline text-headline-lg text-status-warning tabular-nums">
                      25,412
                    </p>
                    <p className="text-body-sm text-light-on-surface-variant mt-1">
                      Excluded from land-cover scoring
                    </p>
                  </div>
                </article>
              </div>
            )}
          </section>

          {/* Two-Column Workspace: Classification Distribution & Module Shortcuts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            {/* Classification Chart */}
            <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
                <div>
                  <h2 className="font-headline text-headline-sm text-light-on-surface">
                    Suitability Classification Distribution
                  </h2>
                </div>
                <Link
                  to="/suitability-map"
                  className="inline-flex items-center gap-1 text-label-lg text-light-primary hover:underline"
                >
                  <span>Inspect on Map</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {SUITABILITY_DISTRIBUTION.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-body-md">
                      <span className="flex items-center gap-2 font-label text-label-lg text-light-on-surface">
                        <span
                          className={`w-3 h-3 rounded-sm ${item.colorClass}`}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        {item.cells} cells ({item.percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full h-3 bg-light-surface-container rounded-full overflow-hidden">
                      <div
                        className={`h-full ${item.colorClass} rounded-full`}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                role="alert"
                className="flex items-start gap-gutter-md p-3.5 rounded bg-light-surface-container-low border border-light-outline-variant"
              >
                <span
                  className="material-symbols-outlined text-light-primary text-[20px] shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  info
                </span>
                <p className="text-body-sm text-light-on-surface-variant text-pretty">
                  Known existing waste disposal sites (e.g., Area 38) and their configurable buffers
                  are excluded in Stage 1 before weighted scoring.
                </p>
              </div>
            </section>

            {/* Module Shortcuts & Status */}
            <section className="lg:col-span-5 flex flex-col gap-gutter-md">
              <Link
                to="/suitability-analysis"
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-start gap-gutter-md hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
              >
                <div className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    tune
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Analysis Categories
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant mt-1 text-pretty">
                    Choose Balanced, Environmental, Accessibility, or Custom Weights across all five
                    GIS criteria.
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant text-[20px] shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </Link>

              <Link
                to="/suitability-map"
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex items-start gap-gutter-md hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
              >
                <div className="w-10 h-10 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    map
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Lilongwe Suitability Map
                  </h3>
                  <p className="text-body-sm text-light-on-surface-variant mt-1 text-pretty">
                    Explore suitability zones, exclusion buffers, and download generated GeoTIFF
                    raster outputs.
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-light-on-surface-variant text-[20px] shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </Link>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}
