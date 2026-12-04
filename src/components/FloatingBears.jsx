const BEARS = [
  { left: '6%',  size: 90,  dur: 11, delay: 0,   sweater: '#0b1f3a', accent: '#b8975a' },
  { left: '28%', size: 64,  dur: 14, delay: -4,  sweater: '#6b1e2e', accent: '#f7f2e8', hideMobile: true },
  { left: '50%', size: 100, dur: 12, delay: -7,  sweater: '#1f3d2b', accent: '#b8975a' },
  { left: '72%', size: 70,  dur: 15, delay: -2,  sweater: '#0b1f3a', accent: '#f7f2e8', hideMobile: true },
  { left: '88%', size: 84,  dur: 13, delay: -9,  sweater: '#6b1e2e', accent: '#b8975a' },
]

function Bear({ sweater, accent }) {
  return (
    <svg viewBox="0 0 100 120" aria-hidden="true">
      {/* ears */}
      <circle cx="27" cy="22" r="12" fill="#d8b98c" />
      <circle cx="73" cy="22" r="12" fill="#d8b98c" />
      <circle cx="27" cy="22" r="6" fill="#b98f5e" />
      <circle cx="73" cy="22" r="6" fill="#b98f5e" />
      {/* body with striped sweater */}
      <rect x="22" y="66" width="56" height="46" rx="20" fill={sweater} />
      <path d="M24 82h52M23 94h54M26 106h48" stroke={accent} strokeWidth="3" opacity=".85" />
      {/* arms */}
      <circle cx="20" cy="82" r="9" fill="#d8b98c" />
      <circle cx="80" cy="82" r="9" fill="#d8b98c" />
      {/* head */}
      <circle cx="50" cy="42" r="28" fill="#d8b98c" />
      <ellipse cx="50" cy="52" rx="13" ry="10" fill="#f1dcb8" />
      <circle cx="39" cy="37" r="2.8" fill="#0b1f3a" />
      <circle cx="61" cy="37" r="2.8" fill="#0b1f3a" />
      <ellipse cx="50" cy="47" rx="4.5" ry="3.2" fill="#0b1f3a" />
      <path d="M50 50v4M45 56q5 4 10 0" stroke="#0b1f3a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* bow tie */}
      <path d="M50 70l-12-6v12zM50 70l12-6v12z" fill={accent} />
      <circle cx="50" cy="70" r="3" fill={sweater} />
    </svg>
  )
}

export default function FloatingBears() {
  return (
    <div className="bears" aria-hidden="true">
      {BEARS.map((bear, i) => (
        <div
          key={i}
          className={`bear ${bear.hideMobile ? 'bear--hide-mobile' : ''}`}
          style={{
            left: bear.left,
            width: bear.size,
            '--dur': `${bear.dur}s`,
            '--delay': `${bear.delay}s`,
            '--sway': i % 2 ? '-1' : '1',
          }}
        >
          <Bear sweater={bear.sweater} accent={bear.accent} />
        </div>
      ))}
    </div>
  )
}