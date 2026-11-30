import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const PROFILE_LABELS = {
  balanced: 'Balanced',
  environmental: 'Environmental Priority',
  accessibility: 'Accessibility Priority',
  custom: 'Custom Weights',
}

const DEFAULT_WEIGHTS = {
  water: 35,
  residential: 30,
  roads: 10,
  population: 10,
  landuse: 15,
}

const CLASS_COUNTS = [
  { label: 'Very High', colorClass: 'bg-suit-very-high', count: '3,128' },
  { label: 'High', colorClass: 'bg-suit-high', count: '7,574' },
  { label: 'Moderate', colorClass: 'bg-suit-moderate', count: '12,986' },
  { label: 'Low', colorClass: 'bg-suit-low', count: '13,793' },
  { label: 'Very Low', colorClass: 'bg-suit-very-low', count: '4,542' },
]

const LEGEND_ITEMS = [
  { label: 'Very High', colorClass: 'bg-suit-very-high' },
  { label: 'High', colorClass: 'bg-suit-high' },
  { label: 'Moderate', colorClass: 'bg-suit-moderate' },
  { label: 'Low', colorClass: 'bg-suit-low' },
  { label: 'Very Low', colorClass: 'bg-suit-very-low' },
]

const RASTER_OUTPUTS = [
  { label: 'Classification (.tif)', tag: '5-Class' },
  { label: 'Suitability (.tif)', tag: '0–100' },
  { label: 'Land-Use Mask (.tif)', tag: 'Mask' },
]

export default function SuitabilityMap() {
  const location = useLocation()
  const activeProfile = location.state?.profile || 'environmental'
  const weights = location.state?.weights || DEFAULT_WEIGHTS
  const profileLabel = PROFILE_LABELS[activeProfile] || PROFILE_LABELS.environmental

  const [layers, setLayers] = useState({
    raster: true,
    exclusions: true,
    water: true,
    roads: true,
  })
  const [zoom, setZoom] = useState(1)
  const [isLegendOpen, setIsLegendOpen] = useState(false)

  function toggleLayer(key) {
    setLayers((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  function handleZoomIn() {
    setZoom((prev) => Math.min(2.2, Number((prev + 0.2).toFixed(1))))
  }

  function handleZoomOut() {
    setZoom((prev) => Math.max(1, Number((prev - 0.2).toFixed(1))))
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
              className="flex items-center gap-gutter-md px-3 py-2.5 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                tune
              </span>
              <span>Suitability Analysis</span>
            </Link>
            <Link
              to="/suitability-map"
              aria-current="page"
              className="flex items-center gap-gutter-md px-3 py-2.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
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
              Suitability Map &amp; Results
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              Profile: {profileLabel}
            </span>
          </div>
          <div className="flex items-center gap-gutter-md">
            <Link
              to="/suitability-analysis"
              className="inline-flex items-center justify-center gap-gutter-sm px-4 py-2 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                tune
              </span>
              <span>Adjust Weights</span>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 flex flex-col gap-gutter-lg max-w-7xl w-full mx-auto">
          {/* Top API Statistics Strip */}
          <section
            aria-label="Analysis summary statistics"
            className="grid grid-cols-2 lg:grid-cols-5 gap-gutter-md"
          >
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3.5">
              <p className="text-label-md text-light-on-surface-variant">Minimum Score</p>
              <p className="font-headline text-headline-sm text-light-on-surface tabular-nums mt-0.5">
                7.00
              </p>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3.5">
              <p className="text-label-md text-light-on-surface-variant">Mean Score</p>
              <p className="font-headline text-headline-sm text-light-primary tabular-nums mt-0.5">
                45.65
              </p>
            </div>
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3.5">
              <p className="text-label-md text-light-on-surface-variant">Maximum Score</p>
              <p className="font-headline text-headline-sm text-light-on-surface tabular-nums mt-0.5">
                100.00
              </p>
            </div>
          </section>

          {/* Main Map + Inspector Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            {/* Interactive GIS Map Canvas (8 cols) */}
            <section
              aria-label="Lilongwe City suitability map"
              className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col"
            >
              {/* Map Toolbar / Layer Toggles */}
              <div className="px-4 py-3 bg-light-surface-container-low border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-md">
                  <span className="font-label text-label-md text-light-on-surface">Layers:</span>
                  <label className="inline-flex items-center gap-1.5 text-body-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={layers.raster}
                      onChange={() => toggleLayer('raster')}
                      className="rounded text-light-primary focus:ring-light-primary"
                    />
                    <span>Suitability Raster</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-body-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={layers.exclusions}
                      onChange={() => toggleLayer('exclusions')}
                      className="rounded text-exclusion focus:ring-exclusion"
                    />
                    <span>Exclusions (Area 38)</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-body-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={layers.water}
                      onChange={() => toggleLayer('water')}
                      className="rounded text-light-primary focus:ring-light-primary"
                    />
                    <span>Water Bodies</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-body-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={layers.roads}
                      onChange={() => toggleLayer('roads')}
                      className="rounded text-light-primary focus:ring-light-primary"
                    />
                    <span>Road Network</span>
                  </label>
                </div>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  13.9626° S, 33.7741° E
                </span>
              </div>

              {/* Map Viewport */}
              <div className="relative w-full min-h-[540px] bg-light-surface-container overflow-hidden">
                <div
                  className="w-full h-full transition-transform duration-state-change ease-state-change origin-center"
                  style={{ transform: `scale(${zoom})` }}
                >
                  {/* Stylized GIS Vector + Raster Simulation of Lilongwe City */}
                  <svg
                    viewBox="0 0 800 540"
                    className="w-full h-full block"
                    role="img"
                    aria-label="Interactive suitability map of Lilongwe City showing five suitability classes and excluded Area 38 site"
                  >
                    {/* Base terrain grid */}
                    <rect width="800" height="540" fill="#ECEFE9" />
                    <g stroke="#DCE5DB" strokeWidth="1">
                      <line x1="160" y1="0" x2="160" y2="540" />
                      <line x1="320" y1="0" x2="320" y2="540" />
                      <line x1="480" y1="0" x2="480" y2="540" />
                      <line x1="640" y1="0" x2="640" y2="540" />
                      <line x1="0" y1="135" x2="800" y2="135" />
                      <line x1="0" y1="270" x2="800" y2="270" />
                      <line x1="0" y1="405" x2="800" y2="405" />
                    </g>

                    {/* Lilongwe City Study Boundary */}
                    <path
                      d="M 140 85 L 330 55 L 545 78 L 675 170 L 650 375 L 515 470 L 265 458 L 125 340 L 105 190 Z"
                      fill="#F8FAF4"
                      stroke="#404942"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />

                    {/* 5-Class Suitability Raster Zones */}
                    {layers.raster && (
                      <g opacity="0.82">
                        {/* Low & Very Low near urban core & river */}
                        <polygon points="270,190 420,175 455,275 360,335 250,290" fill="#EF6C00" />
                        <polygon points="310,220 395,215 410,265 345,295 295,260" fill="#C62828" />
                        {/* Moderate outer ring */}
                        <polygon
                          points="165,140 290,105 460,115 565,180 540,340 425,405 235,385 160,265"
                          fill="#F9A825"
                          opacity="0.55"
                        />
                        {/* High suitability corridors (northeast & southwest outer) */}
                        <polygon points="485,105 620,175 605,285 520,255 470,170" fill="#689F38" />
                        <polygon points="150,295 245,355 290,435 175,400 135,335" fill="#689F38" />
                        <polygon points="365,360 495,355 520,435 385,445" fill="#689F38" />
                        {/* Very High suitability zones */}
                        <polygon points="535,145 615,185 595,245 530,220" fill="#1B5E3A" />
                        <polygon points="415,380 495,385 485,435 410,425" fill="#1B5E3A" />
                        <polygon points="165,335 225,365 215,410 155,375" fill="#1B5E3A" />
                      </g>
                    )}

                    {/* Water Bodies (Lilongwe River) */}
                    {layers.water && (
                      <g>
                        <path
                          d="M 95 290 Q 220 265, 345 245 T 690 215"
                          fill="none"
                          stroke="#2B7BBA"
                          strokeWidth="5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M 285 70 Q 325 165, 345 245"
                          fill="none"
                          stroke="#2B7BBA"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </g>
                    )}

                    {/* Major Road Network */}
                    {layers.roads && (
                      <g>
                        <path
                          d="M 110 185 L 350 245 L 675 310"
                          fill="none"
                          stroke="#2E312E"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M 380 60 L 350 245 L 320 465"
                          fill="none"
                          stroke="#2E312E"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M 210 120 L 490 135 L 620 240"
                          fill="none"
                          stroke="#5C5F5B"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                        />
                      </g>
                    )}

                    {/* Mandatory Exclusions (Area 38 + Buffer) & Highlighted Sites */}
                    {layers.exclusions && (
                      <g>
                        {/* Area 38 Exclusion Buffer */}
                        <circle
                          cx="435"
                          cy="315"
                          r="34"
                          fill="#662731"
                          fillOpacity="0.22"
                          stroke="#662731"
                          strokeWidth="2"
                          strokeDasharray="4 3"
                        />
                        <circle
                          cx="435"
                          cy="315"
                          r="8"
                          fill="#662731"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <rect
                          x="448"
                          y="302"
                          width="128"
                          height="24"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#662731"
                          strokeWidth="1"
                        />
                        <text
                          x="456"
                          y="318"
                          fontFamily="Commissioner, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                          fill="#662731"
                        >
                          Area 38 (Excluded)
                        </text>

                        {/* Area 49 (High Suitability) */}
                        <circle
                          cx="205"
                          cy="365"
                          r="7"
                          fill="#1B5E3A"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <rect
                          x="132"
                          y="378"
                          width="142"
                          height="24"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#1B5E3A"
                          strokeWidth="1"
                        />
                        <text
                          x="140"
                          y="394"
                          fontFamily="Commissioner, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                          fill="#1B5E3A"
                        >
                          Area 49 (High Suit.)
                        </text>

                        {/* Area 3 (Low Suitability) */}
                        <circle
                          cx="335"
                          cy="245"
                          r="7"
                          fill="#EF6C00"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                        />
                        <rect
                          x="262"
                          y="258"
                          width="136"
                          height="24"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#EF6C00"
                          strokeWidth="1"
                        />
                        <text
                          x="270"
                          y="274"
                          fontFamily="Commissioner, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                          fill="#B45309"
                        >
                          Area 3 (Low Suit.)
                        </text>

                        {/* Chinsenseta Proposed */}
                        <circle
                          cx="562"
                          cy="195"
                          r="7"
                          fill="#FFFFFF"
                          stroke="#1B5E3A"
                          strokeWidth="2.5"
                        />
                        <rect
                          x="574"
                          y="182"
                          width="136"
                          height="24"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#C0C9BF"
                          strokeWidth="1"
                        />
                        <text
                          x="582"
                          y="198"
                          fontFamily="Commissioner, sans-serif"
                          fontSize="11"
                          fontWeight="600"
                          fill="#191C19"
                        >
                          Chinsenseta (Proposed)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>

                {/* Floating Zoom Controls (Top Left) */}
                <div className="absolute top-4 left-4 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    aria-label="Zoom in"
                    className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm hover:bg-light-surface-container-low"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      add
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    aria-label="Zoom out"
                    className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-sm hover:bg-light-surface-container-low"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      remove
                    </span>
                  </button>
                </div>

                {/* Floating 5-Class Suitability Legend Popup (Bottom Left) */}
                <div className="absolute bottom-4 left-4 flex flex-col items-start gap-2">
                  {isLegendOpen && (
                    <div
                      id="suitability-legend-popup"
                      role="region"
                      aria-label="Suitability Legend"
                      className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-3.5 shadow-md flex flex-col gap-2 min-w-[200px]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-headline text-label-md text-light-on-surface">
                          Suitability Legend
                        </p>
                        <button
                          type="button"
                          onClick={() => setIsLegendOpen(false)}
                          aria-label="Close suitability legend"
                          className="inline-flex items-center justify-center w-6 h-6 rounded text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
                        >
                          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                            close
                          </span>
                        </button>
                      </div>
                      <div className="flex flex-col gap-1.5 text-body-sm">
                        {LEGEND_ITEMS.map((item) => (
                          <div key={item.label} className="flex items-center gap-2">
                            <span
                              className={`w-3.5 h-3.5 rounded-sm ${item.colorClass} shrink-0`}
                            />
                            <span>{item.label}</span>
                          </div>
                        ))}
                        <div className="flex items-center gap-2 pt-1 border-t border-light-outline-variant">
                          <span className="w-3.5 h-3.5 rounded-full bg-exclusion shrink-0" />
                          <span>Excluded Site &amp; Buffer</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsLegendOpen((prev) => !prev)}
                    aria-expanded={isLegendOpen}
                    aria-controls="suitability-legend-popup"
                    className="inline-flex items-center gap-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-md px-3.5 py-2 shadow-md font-headline text-label-md text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span
                      className="material-symbols-outlined text-[18px] text-light-primary"
                      aria-hidden="true"
                    >
                      legend_toggle
                    </span>
                    <span>Legend</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {isLegendOpen ? 'expand_more' : 'expand_less'}
                    </span>
                  </button>
                </div>

                {/* Scale Bar (Bottom Right) */}
                <div className="absolute bottom-4 right-4 bg-light-surface-container-lowest/95 border border-light-outline-variant rounded px-2.5 py-1 flex items-center gap-2">
                  <div className="w-16 h-1.5 border-x border-b border-light-on-surface" />
                  <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                    0 — 4 km
                  </span>
                </div>
              </div>
            </section>

            {/* Right Inspector: Classification Counts & GeoTIFF Downloads (4 cols) */}
            <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
              {/* Classification Counts */}
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-title-md text-light-on-surface">
                    Class Counts
                  </h2>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    42,023 total
                  </span>
                </header>
                <div className="flex flex-col gap-2.5 text-body-sm">
                  {CLASS_COUNTS.map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-sm ${item.colorClass}`} />
                        <span>{item.label}</span>
                      </span>
                      <span className="font-mono text-mono-sm tabular-nums">{item.count}</span>
                    </div>
                  ))}
                </div>
              </article>

              {/* Analysis Details (Profile & Weights) */}
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-gutter-sm">
                <header className="flex items-center justify-between gap-2">
                  <h2 className="font-headline text-title-md text-light-on-surface">
                    Analysis Details
                  </h2>
                  <span className="font-mono text-mono-sm text-light-primary">{activeProfile}</span>
                </header>

                <div className="grid grid-cols-5 gap-1.5 pt-1 text-center">
                  <div className="bg-light-surface-container-low rounded p-1.5">
                    <span className="block text-label-sm text-light-on-surface-variant">Water</span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {weights.water}%
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-1.5">
                    <span className="block text-label-sm text-light-on-surface-variant">
                      Resid.
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {weights.residential}%
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-1.5">
                    <span className="block text-label-sm text-light-on-surface-variant">Roads</span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {weights.roads}%
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-1.5">
                    <span className="block text-label-sm text-light-on-surface-variant">Pop.</span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {weights.population}%
                    </span>
                  </div>
                  <div className="bg-light-surface-container-low rounded p-1.5">
                    <span className="block text-label-sm text-light-on-surface-variant">Land</span>
                    <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                      {weights.landuse}%
                    </span>
                  </div>
                </div>
              </article>

              {/* GeoTIFF Raster Downloads */}
              <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-gutter-md">
                <header>
                  <h2 className="font-headline text-title-md text-light-on-surface">
                    GeoTIFF Raster Outputs
                  </h2>
                  <p className="text-body-sm text-light-on-surface-variant mt-0.5">
                    Requires GeoTIFF renderer or tile service for live map overlay.
                  </p>
                </header>

                <div className="flex flex-col gap-gutter-sm">
                  {RASTER_OUTPUTS.map((raster) => (
                    <button
                      key={raster.label}
                      type="button"
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
                    >
                      <span className="flex items-center gap-2 text-left">
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          download
                        </span>
                        <span>{raster.label}</span>
                      </span>
                      <span className="font-mono text-mono-sm">{raster.tag}</span>
                    </button>
                  ))}
                </div>
              </article>
            </aside>
          </div>

          {/* Site Recommendations by Suitability */}
          <section
            aria-label="Site recommendations by suitability"
            className="flex flex-col gap-gutter-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div>
                <h2 className="font-headline text-headline-sm text-light-on-surface">
                  Site Recommendations by Suitability
                </h2>
                <p className="text-body-sm text-light-on-surface-variant">
                  Lilongwe areas grouped by model suitability class. Final candidate boundaries
                  require verified ward datasets.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {/* High Suitability */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    High Suitability
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-suit-very-high text-light-on-primary font-label text-label-sm">
                    Recommended
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Area 49 (Outer)
                      </span>
                      <span className="font-mono text-mono-sm text-suit-very-high tabular-nums">
                        82.4 / 100
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant text-pretty">
                      Low residential density, strong separation from water bodies, and accessible
                      transport routes.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Chinsenseta (Proposed)
                      </span>
                      <span className="font-mono text-mono-sm text-suit-very-high tabular-nums">
                        86.1 / 100
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant text-pretty">
                      High-scoring northeast zone; requires official approval status verification.
                    </p>
                  </div>
                </div>
              </article>

              {/* Low Suitability */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    Low Suitability
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest border border-status-warning text-status-warning font-label text-label-sm">
                    Not Advised
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Area 3 (Urban Core)
                      </span>
                      <span className="font-mono text-mono-sm text-status-warning tabular-nums">
                        24.8 / 100
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant text-pretty">
                      Dense residential settlement and close proximity to the Lilongwe River reduce
                      suitability.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Area 18 (Central Belt)
                      </span>
                      <span className="font-mono text-mono-sm text-status-warning tabular-nums">
                        29.5 / 100
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant text-pretty">
                      High population density and limited buffer distance from surrounding
                      neighborhoods.
                    </p>
                  </div>
                </div>
              </article>

              {/* No Suitability (Excluded) */}
              <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-5 flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    No Suitability
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-exclusion text-light-on-tertiary font-label text-label-sm">
                    Excluded
                  </span>
                </header>
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Area 38 Disposal Site
                      </span>
                      <span className="font-mono text-mono-sm text-exclusion tabular-nums">
                        Stage 1
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant text-pretty">
                      Existing disposal footprint and surrounding buffer are strictly excluded from
                      new-site selection.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-on-surface">
                        River Riparian Buffer
                      </span>
                      <span className="font-mono text-mono-sm text-exclusion tabular-nums">
                        Stage 1
                      </span>
                    </div>
                    <p className="text-body-sm text-light-on-surface-variant text-pretty">
                      Protected water-body setback along Lilongwe River; ineligible for disposal
                      facilities.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
