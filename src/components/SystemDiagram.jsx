// The hero visual: the shape of most systems I build, with data flowing through it.
const nodes = [
  { x: 6, y: 24, t: 'GPS devices', s: 'pings every sec' },
  { x: 148, y: 24, t: 'Ingest', s: 'validate · dedupe' },
  { x: 290, y: 24, t: 'PostgreSQL', s: 'source of truth', core: true },
  { x: 290, y: 128, t: 'REST API', s: 'ASP.NET · FastAPI' },
  { x: 148, y: 128, t: 'Dashboards', s: 'live maps' },
  { x: 6, y: 128, t: 'Alerts', s: 'SLA reports' },
]
const W = 104
const H = 52
const flow = 'M58 50 H342 V154 H58'

export default function SystemDiagram() {
  return (
    <figure className="w-full rounded-3xl border border-line bg-paper/60 p-4 backdrop-blur-sm md:p-5 lg:w-[460px]">
      <figcaption className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-mute">
        <span>How my systems move data</span>
        <span className="flex items-center gap-1.5 text-ink">
          <span className="blink h-1.5 w-1.5 rounded-full bg-accent" />
          live
        </span>
      </figcaption>
      <svg viewBox="0 0 400 196" className="mt-3 w-full" role="img" aria-label="GPS devices feed an ingest service, which writes to PostgreSQL; a REST API serves dashboards and alerts.">
        <path d={flow} fill="none" stroke="var(--color-line)" strokeWidth="2" />
        {[0, 1, 2].map((k) => (
          <path
            key={k}
            d={flow}
            pathLength="100"
            fill="none"
            stroke={k === 1 ? 'var(--color-accent)' : 'var(--color-ink)'}
            strokeWidth="7"
            className="packet"
            style={{ '--t': '6s', '--delay': `${k * -2}s` }}
          />
        ))}
        {nodes.map((n) => (
          <g key={n.t}>
            <rect
              x={n.x}
              y={n.y}
              width={W}
              height={H}
              rx="12"
              fill={n.core ? 'var(--color-ink)' : 'var(--color-paper)'}
              stroke="var(--color-ink)"
              strokeWidth="1.5"
            />
            <text
              x={n.x + W / 2}
              y={n.y + 23}
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Inter Tight, sans-serif"
              fill={n.core ? 'var(--color-paper)' : 'var(--color-ink)'}
            >
              {n.t}
            </text>
            <text
              x={n.x + W / 2}
              y={n.y + 39}
              textAnchor="middle"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fill={n.core ? 'var(--color-paper)' : 'var(--color-mute)'}
              opacity={n.core ? 0.7 : 1}
            >
              {n.s}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  )
}
