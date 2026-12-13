const tiles = [
  [
    'DROANA',
    '#fff',
    <path
      fill="#3548ff"
      d="M1 13 18 5l17 8-17 8zM7 19l11 5 11-5v8q-11 8-22 0z"
    />,
  ],
  [
    'CRISP',
    '#cdf564',
    <>
      <path
        d="M2 19h8l5-13 6 24 5-14 3 3h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinejoin="round"
      />
    </>,
  ],
  [
    'Team',
    '#ff825d',
    <>
      <path fill="white" d="M18 4a15 13 0 1 1-6 25l-9 4 3-9A15 13 0 0 1 18 4" />
      <path
        d="M10 17h16"
        stroke="#ff825d"
        strokeWidth="3"
        strokeDasharray="3 3"
      />
    </>,
  ],
  [
    'UI Kit',
    '#171828',
    <>
      <g fill="#aa9dff">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <ellipse
            key={a}
            cx="18"
            cy="10"
            rx="5"
            ry="9"
            transform={`rotate(${a} 18 18)`}
          />
        ))}
      </g>
      <circle cx="18" cy="18" r="5" />
    </>,
  ],
  [
    'Maps',
    '#80f0ce',
    <>
      <path d="M2 9l10-5 12 5 10-5v23l-10 5-12-5-10 5z" fill="#096754" />
      <path d="M12 4v23m12-18v23" stroke="#80f0ce" strokeWidth="2" />
    </>,
  ],
  [
    'Beats',
    '#ffbad6',
    <>
      <path
        stroke="#70214a"
        strokeWidth="4"
        strokeLinecap="round"
        d="M4 15v6m7-11v16m7-22v28m7-21v14m7-10v6"
      />
    </>,
  ],
  [
    'Mail',
    '#fff',
    <>
      <path d="M3 7h30v22H3z" fill="#304bff" />
      <path d="M2 9l16 11L34 9" stroke="white" strokeWidth="2" fill="none" />
    </>,
  ],
  [
    'Code',
    '#101b17',
    <>
      <path
        d="M12 9l-9 9 9 9m12-18 9 9-9 9M21 5l-6 26"
        stroke="#cdf564"
        strokeWidth="3"
        fill="none"
      />
    </>,
  ],
  [
    'Web',
    '#fff',
    <>
      <g stroke="#2f4bff" strokeWidth="2" fill="none">
        <circle cx="18" cy="18" r="15" />
        <ellipse cx="18" cy="18" rx="7" ry="15" />
        <path d="M3 18h30" />
      </g>
    </>,
  ],
]
const positions = [
  [-1, -0.68, -15],
  [0.96, -0.91, 14],
  [1, 0.62, 12],
  [-0.97, 0.88, -10],
]
function Icon({ tile, position }) {
  const [, color, art] = tile
  const [x, y, r] = position || []
  return (
    <i
      aria-hidden="true"
      className={position ? 'tile chip' : 'tile'}
      style={{ '--c': color, '--x': x, '--y': y, '--r': r + 'deg' }}
    >
      <svg viewBox="0 0 36 36">{art}</svg>
    </i>
  )
}
export function Status() {
  return (
    <div className="status">
      9:41
      <svg width="47" height="12" fill="currentColor" viewBox="0 0 47 12">
        <path d="M0 10V7h2v3zm4 0V5h2v5zm4 0V3h2v7zm4 0V1h2v9zm5-5q6-6 12 0l-6 6zM32 2h13v8H32zm14 2h1v4h-1z" />
      </svg>
    </div>
  )
}
export default function Hero() {
  return (
    <section id="home">
      <div className="stage">
        <svg className="outline" aria-hidden="true" viewBox="0 0 1000 165">
          <text x="10" y="135" textLength="975" lengthAdjust="spacingAndGlyphs">
            GAURAV MALI
          </text>
        </svg>
        {tiles.slice(0, 4).map((tile, i) => (
          <Icon key={tile[0]} tile={tile} position={positions[i]} />
        ))}
        <div className="phone" id="device" aria-hidden="true">
          <div className="glass">
            <Status />
            <svg
              className="waves"
              viewBox="0 0 258 558"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="wave" x2=".7" y2=".8">
                  <stop stopColor="#9dadff" />
                  <stop offset=".45" stopColor="#374aff" />
                  <stop offset="1" stopColor="#070c91" />
                </linearGradient>
              </defs>
              <g
                id="ribbons"
                fill="url(#wave)"
                stroke="#d0e0ff"
                strokeOpacity=".18"
                strokeWidth=".7"
              >
                {Array.from({ length: 15 }, (_, i) => (
                  <path
                    key={i}
                    transform={`translate(0 ${i * 11})`}
                    d="M-20 330C120 200 190 340 280 35V600H-20Z"
                  />
                ))}
              </g>
            </svg>
            <div className="identity">
              <b>
                Gaurav
                <br />
                Mali<span className="star">✳</span>
              </b>
              Software Engineer · Web & Mobile
            </div>
            <div className="icons">
              {tiles.slice(0, 6).map((tile) => (
                <div key={tile[0]}>
                  <Icon tile={tile} />
                  {tile[0]}
                </div>
              ))}
            </div>
            <div className="memories">
              {[
                ['2022', 'Shirpur', 'I taught JavaScript.'],
                ['2023', 'Navi Mumbai', 'I worked on two live apps.'],
                ['2026', 'CRISP', 'I build reporting tools.'],
              ].map(([year, place, line], i) => (
                <div key={year} style={{ '--step': i }}>
                  <time>{year}</time>
                  <span>
                    {place}
                    <br />
                    <b>{line}</b>
                  </span>
                </div>
              ))}
            </div>
            <div className="dock">
              {tiles.slice(6).map((tile) => (
                <Icon key={tile[0]} tile={tile} />
              ))}
            </div>
          </div>
        </div>
        <h1>
          Gaurav Mali<span>Software Engineer · Web & Mobile</span>
        </h1>
        <div className="hint">Scroll through my story ↓</div>
      </div>
    </section>
  )
}
