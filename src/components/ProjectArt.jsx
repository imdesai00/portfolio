// Small animated drawings of what each system does, for projects without screenshots.
// Everything is drawn in currentColor, so it works on any tone. CSS classes (packet,
// draw, pop, grow, ping, blink) live in index.css and stop under reduced motion.

const T = ({ x, y, children, size = 11, anchor = 'start', o = 0.75 }) => (
  <text x={x} y={y} fill="currentColor" stroke="none" fontSize={size} textAnchor={anchor} opacity={o} fontFamily="JetBrains Mono, monospace">
    {children}
  </text>
)

function Grid({ o = 0.1 }) {
  const lines = []
  for (let x = 40; x < 400; x += 40) lines.push(<line key={'x' + x} x1={x} y1="0" x2={x} y2="300" />)
  for (let y = 40; y < 300; y += 40) lines.push(<line key={'y' + y} x1="0" y1={y} x2="400" y2={y} />)
  return (
    <g strokeWidth="1" opacity={o}>
      {lines}
    </g>
  )
}

function Fleet() {
  const route = 'M40 250 C 100 250, 90 175, 150 175 S 220 125, 265 125 S 330 70, 360 55'
  return (
    <>
      <Grid />
      <circle cx="300" cy="105" r="58" strokeWidth="1.5" strokeDasharray="5 6" opacity="0.45" />
      <T x="300" y="40" anchor="middle" size={10}>GEOFENCE</T>
      <path d={route} strokeWidth="3" opacity="0.25" />
      <path d={route} pathLength="100" strokeWidth="3" className="draw" style={{ '--t': '6s' }} />
      <path d={route} pathLength="100" strokeWidth="12" className="packet" style={{ '--t': '6s' }} />
      <circle cx="40" cy="250" r="6" fill="currentColor" />
      <circle cx="360" cy="55" r="6" />
      <circle cx="360" cy="55" r="6" className="ping" />
      <T x="40" y="32">VEH-204 · 42 km/h</T>
      <T x="40" y="50" o={0.5}>trip 18.4 km · 3 stops</T>
    </>
  )
}

function Seats() {
  const cols = [92, 132, 232, 272]
  const order = [3, 9, 14, 0, 20, 6, 17, 11, 1, 22, 8, 15, 4, 19, 12, 2, 23, 7]
  const seats = []
  for (let r = 0; r < 6; r++)
    cols.forEach((x, c) => {
      const n = r * 4 + c
      const k = order.indexOf(n)
      seats.push(
        <g key={n}>
          <rect x={x} y={78 + r * 32} width="36" height="24" rx="6" strokeWidth="1.5" opacity="0.4" />
          {k >= 0 && (
            <rect
              x={x}
              y={78 + r * 32}
              width="36"
              height="24"
              rx="6"
              fill="currentColor"
              stroke="none"
              className="pop"
              style={{ '--t': '9s', '--delay': `${k * 0.35}s` }}
            />
          )}
        </g>,
      )
    })
  return (
    <>
      <rect x="66" y="30" width="268" height="258" rx="28" strokeWidth="2" opacity="0.6" />
      <circle cx="292" cy="54" r="11" strokeWidth="2" opacity="0.6" />
      <line x1="200" y1="78" x2="200" y2="266" strokeWidth="1" strokeDasharray="3 5" opacity="0.35" />
      <T x="92" y="58" size={10}>SEAT MAP · GJ-01</T>
      {seats}
    </>
  )
}

function Protocol() {
  return (
    <>
      <rect x="28" y="112" width="112" height="76" rx="14" strokeWidth="2" />
      <T x="84" y="146" anchor="middle" size={14} o={1}>BAP</T>
      <T x="84" y="166" anchor="middle" size={10} o={0.6}>buyer app</T>
      <rect x="260" y="112" width="112" height="76" rx="14" strokeWidth="2" />
      <T x="316" y="146" anchor="middle" size={14} o={1}>BPP</T>
      <T x="316" y="166" anchor="middle" size={10} o={0.6}>transit operator</T>
      <path d="M140 132 C 190 80, 210 80, 260 132" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.5" />
      <path d="M140 132 C 190 80, 210 80, 260 132" pathLength="100" strokeWidth="9" className="packet" style={{ '--t': '2.4s' }} />
      <path d="M260 168 C 210 220, 190 220, 140 168" strokeWidth="1.5" strokeDasharray="4 5" opacity="0.5" />
      <path d="M260 168 C 210 220, 190 220, 140 168" pathLength="100" strokeWidth="9" className="packet" style={{ '--t': '2.4s', '--delay': '1.2s' }} />
      <T x="200" y="78" anchor="middle">/search</T>
      <T x="200" y="236" anchor="middle">/on_search</T>
      <T x="28" y="40" size={10} o={0.55}>ONDC · TRV12</T>
      <T x="28" y="270" size={10} o={0.55}>signed · validated · versioned</T>
    </>
  )
}

function Telemetry() {
  return (
    <>
      <Grid o={0.08} />
      <path d="M20 210 H 230" strokeWidth="14" opacity="0.15" strokeLinecap="round" />
      <path d="M20 210 H 230" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.5" />
      <rect x="110" y="190" width="56" height="34" rx="8" fill="currentColor" stroke="none" />
      <circle cx="138" cy="170" r="8" />
      <circle cx="138" cy="170" r="8" className="ping" />
      <circle cx="138" cy="170" r="8" className="ping" style={{ '--delay': '1.1s' }} />
      <polyline
        points="20,120 50,110 80,118 110,92 140,98 170,70 200,84 230,60"
        strokeWidth="2.5"
        pathLength="100"
        className="draw"
        style={{ '--t': '5s' }}
        strokeLinejoin="round"
      />
      <T x="20" y="50" size={10}>SPEED · last 10 min</T>
      <g>
        <T x="262" y="80" size={10} o={0.55}>SPEED</T>
        <T x="262" y="104" size={22} o={1}>42</T>
        <T x="262" y="146" size={10} o={0.55}>IGNITION</T>
        <g className="blink">
          <circle cx="268" cy="164" r="5" fill="currentColor" stroke="none" />
          <T x="280" y="168" size={13} o={1}>ON</T>
        </g>
        <T x="262" y="210" size={10} o={0.55}>GPS</T>
        <T x="262" y="232" size={13} o={1}>12 sats</T>
      </g>
    </>
  )
}

function Chat() {
  const msgs = [
    { side: 'l', y: 50, w: 190, text: 'Bus 112 skipped my stop' },
    { side: 'r', y: 102, w: 220, text: 'Complaint #4821 registered' },
    { side: 'l', y: 154, w: 120, text: 'Status?' },
    { side: 'r', y: 206, w: 200, text: 'Assigned to depot ✓' },
  ]
  return (
    <>
      {msgs.map((m, i) => {
        const x = m.side === 'l' ? 36 : 364 - m.w
        return (
          <g key={i} className="pop" style={{ '--t': '8s', '--delay': `${i * 0.9}s` }}>
            <rect
              x={x}
              y={m.y}
              width={m.w}
              height="38"
              rx="14"
              strokeWidth="1.5"
              fill={m.side === 'r' ? 'currentColor' : 'none'}
              fillOpacity={m.side === 'r' ? 0.14 : 0}
            />
            <text x={x + 14} y={m.y + 24} fill="currentColor" stroke="none" fontSize="13" fontFamily="Inter Tight, sans-serif">
              {m.text}
            </text>
          </g>
        )
      })}
      <T x="36" y="290" size={10} o={0.5}>WhatsApp Business API</T>
    </>
  )
}

function Uptime() {
  const h = [62, 70, 66, 74, 70, 68, 76, 72, 30, 70, 74, 78, 72, 70, 76, 74, 70, 78, 74, 72]
  return (
    <>
      <T x="36" y="48" size={11}>UPTIME · 20 sites</T>
      <T x="364" y="48" size={20} anchor="end" o={1}>99.9%</T>
      <line x1="36" y1="140" x2="364" y2="140" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
      <T x="364" y="132" size={9} anchor="end" o={0.55}>SLA</T>
      {h.map((v, i) => (
        <rect
          key={i}
          x={36 + i * 16.6}
          y={230 - v * 1.2}
          width="10"
          height={v * 1.2}
          rx="2"
          fill="currentColor"
          stroke="none"
          opacity={v < 50 ? 0.35 : 0.9}
          className="grow"
          style={{ '--t': '4.5s', '--delay': `${i * 0.06}s` }}
        />
      ))}
      <line x1="36" y1="238" x2="364" y2="238" strokeWidth="1.5" opacity="0.4" />
      <T x="36" y="268" size={10} o={0.55}>Grafana alert → auto report</T>
    </>
  )
}

function FanOut() {
  const out = [
    { y: 70, label: 'SMS' },
    { y: 150, label: 'Email' },
    { y: 230, label: 'Push' },
  ]
  return (
    <>
      <rect x="30" y="122" width="100" height="56" rx="14" strokeWidth="2" />
      <T x="80" y="155" anchor="middle" size={12} o={1}>event</T>
      {out.map((o, i) => {
        const d = `M130 150 C 190 150, 200 ${o.y}, 260 ${o.y}`
        return (
          <g key={o.label}>
            <path d={d} strokeWidth="1.5" opacity="0.4" />
            <path d={d} pathLength="100" strokeWidth="9" className="packet" style={{ '--t': '2.2s', '--delay': `${i * 0.3}s` }} />
            <rect x="260" y={o.y - 22} width="108" height="44" rx="12" strokeWidth="2" />
            <T x="314" y={o.y + 4} anchor="middle" size={12} o={1}>
              {o.label}
            </T>
          </g>
        )
      })}
    </>
  )
}

function Bins() {
  const bins = [0.85, 0.4, 0.65, 0.25]
  return (
    <>
      {bins.map((f, i) => {
        const x = 46 + i * 82
        return (
          <g key={i}>
            <rect x={x} y="80" width="56" height="140" rx="8" strokeWidth="2" opacity="0.7" />
            <rect
              x={x + 4}
              y={216 - 132 * f}
              width="48"
              height={132 * f}
              rx="5"
              fill="currentColor"
              stroke="none"
              opacity={f > 0.8 ? 0.95 : 0.5}
              className="grow"
              style={{ '--t': '5s', '--delay': `${i * 0.25}s` }}
            />
            <T x={x + 28} y="244" anchor="middle" size={11} o={1}>
              {Math.round(f * 100)}%
            </T>
          </g>
        )
      })}
      <T x="46" y="54" size={10}>FILL LEVEL · ward 7</T>
      <T x="46" y="280" size={10} o={0.55}>bin 1 full → pickup scheduled</T>
    </>
  )
}

function Plan() {
  const rows = [
    { x: 40, w: 120 },
    { x: 110, w: 150 },
    { x: 180, w: 90 },
    { x: 220, w: 140 },
    { x: 90, w: 110 },
  ]
  return (
    <>
      {[80, 160, 240, 320].map((x) => (
        <line key={x} x1={x} y1="46" x2={x} y2="260" strokeWidth="1" opacity="0.15" />
      ))}
      {rows.map((r, i) => (
        <rect
          key={i}
          x={r.x}
          y={64 + i * 40}
          width={r.w}
          height="22"
          rx="11"
          fill="currentColor"
          stroke="none"
          opacity={i % 2 ? 0.55 : 0.9}
          className="pop"
          style={{ '--t': '7s', '--delay': `${i * 0.4}s` }}
        />
      ))}
      <T x="40" y="36" size={10}>PLAN · week 1–4</T>
    </>
  )
}

const art = {
  fleet: Fleet,
  oprs: Seats,
  ondc: Protocol,
  obu: Telemetry,
  'whatsapp-bot': Chat,
  ems: Uptime,
  notifications: FanOut,
  'waste-management': Bins,
  planvers: Plan,
}

export const hasArt = (slug) => slug in art

export default function ProjectArt({ slug, className = '' }) {
  const Art = art[slug] || FanOut
  return (
    <svg viewBox="0 0 400 300" fill="none" stroke="currentColor" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <Art />
    </svg>
  )
}
