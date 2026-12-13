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
// The ridges are drawn in screen coordinates, with a separate foreground treeline.
function Wallpaper() {
  return (
    <svg className="waves" viewBox="0 0 258 558">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#153ee6" />
          <stop offset=".29" stopColor="#829dff" />
          <stop offset=".44" stopColor="#ffb59b" />
          <stop offset=".52" stopColor="#ffe0ae" />
        </linearGradient>
        <linearGradient id="hills" x2="0" y2="1">
          <stop stopColor="#283890" />
          <stop offset="1" stopColor="#090f30" />
        </linearGradient>
        <path
          id="pine"
          d="M0 0l-4 12 2-1-5 11 3-1-6 13 9-2v8h2v-8l9 2-6-13 3 1-5-11 2 1Z"
        />
      </defs>
      <path fill="url(#sky)" d="M0 0H258V558H0Z" />
      <circle fill="#fffbd7" cx="171" cy="236" r="38" />
      <g fill="none" stroke="#283261" strokeLinecap="round">
        <path d="M43 204q5-1 8 3 1-6 8-7m6-11q4 0 6 3 2-5 6-5m1 18q4 0 6 3 2-5 6-5" />
      </g>
      <path
        fill="#a68ab1"
        d="M0 225l32 6 21 17 23-5 25 13 16-3 25 13 40-11 26 4 50-27V560H0Z"
      />
      <path
        fill="#646dc3"
        d="M0 213l22 9 12 17 23 5 24 26 18-4 30 17 33 6 32-24 22-3 42-28V560H0Z"
      />
      <path
        fill="#384eb5"
        d="M0 315l35-32 38 6 35 22 63-31 18 3 26-18 14-3 29-32V560H0Z"
      />
      <path
        fill="url(#hills)"
        d="M0 251l36 21 25 21 27 7 32 23 46 13 52-35 40-9V560H0Z"
      />
      <path fill="#0c1647" d="M0 382Q170 341 258 276V560H0Z" />
      <g fill="#080e2b">
        {Array.from({ length: 60 }, (_, i) => {
          const x = i * 4.5,
            scale =
              0.3 + (1 + Math.sin(i * 33)) * 0.42 + Math.abs(x - 130) / 210
          return (
            <use
              key={i}
              href="#pine"
              transform={`translate(${x} ${405 - x * 0.28 - scale * 32}) scale(${scale})`}
            />
          )
        })}
      </g>
      <path fill="#080e2b" d="M0 402L258 330V558H0Z" />
    </svg>
  )
}
export default function Hero() {
  return (
    <section id="home">
      <div className="stage">
        <div className="orbit" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="intro">
          <small>
            <svg
              viewBox="0 0 24 24"
              width="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Mumbai, India
          </small>
          <h1>
            Gaurav{' '}
            <em>
              Mali<span>.</span>
              <svg viewBox="0 0 230 22" aria-hidden="true">
                <path
                  d="M3 18Q92 -4 226 9Q132 7 70 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </em>
          </h1>
          <p className="compactIntro">
            Software engineer. I cut a classroom app’s load time from 60 seconds
            to 20.
          </p>
          <p className="fullIntro">
            Software engineer building mobile apps and web platforms with React
            Native, TypeScript and Angular.
          </p>
          <div className="heroLinks">
            <a className="btn" href="#work">
              View work ↓
            </a>
            <a href="#about">My story →</a>
          </div>
        </div>
        {tiles.slice(0, 4).map((tile, i) => (
          <Icon key={tile[0]} tile={tile} position={positions[i]} />
        ))}
        <div className="phone" id="device" aria-hidden="true">
          <div className="glass">
            <Status />
            <Wallpaper />
            <div className="clock">09:41</div>
            <div className="moment">
              <Icon tile={tiles[0]} />
              <div>
                <b>DROANA</b>
                <span>now</span>
                <br />
                40 seconds saved per load
              </div>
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
              {tiles.slice(4).map((tile) => (
                <Icon key={tile[0]} tile={tile} />
              ))}
            </div>
          </div>
        </div>

        <div className="ending">
          From teaching JavaScript
          <br />
          to building classroom software.
        </div>
      </div>
    </section>
  )
}
