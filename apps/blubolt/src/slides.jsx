import React, { useEffect, useState } from 'react'
import { Bolt, Count, Head, Step, money, usd } from './ui.jsx'

/* ---------- 1. Title ---------- */
function Title() {
  return (
    <div className="slide title">
      <div className="bolt-hero">
        <Bolt size={150} className="strike-in" />
        <div className="flash" />
      </div>
      <div className="title-copy">
        <div className="kicker">HeyBLU · Internal · November 2026</div>
        <h1 className="mega">BLU Bolt</h1>
        <div className="tagline">Strike Zone</div>
        <p className="lede">Automated balls and strikes for every community field.</p>
      </div>
      <div className="big3">
        <div><b><Count to={127000} /></b><span>U.S. baseball fields</span></div>
        <div><b><Count to={3000} format={usd} /></b><span>per field, per year</span></div>
        <div><b><Count to={380} format={(n) => `$${Math.round(n)}M`} /></b><span>a year if every field subscribed</span></div>
      </div>
    </div>
  )
}

/* ---------- 2. Why now ---------- */
function WhyNow() {
  const cards = [
    { n: '2026', t: 'MLB calls with ABS all season. The NCAA adopts it in 2027.' },
    { n: '79%', t: 'of officials work extra games because of the shortage.', s: 'NASO, 35,000 officials' },
    { n: '$6,500', t: 'a field per year. WIN SmartPark proves fields pay for ABS.', dark: true },
  ]
  return (
    <div className="slide">
      <Head kicker="Why now">Automated calls are normal. Umpires are short.</Head>
      <div className="row3">
        {cards.map((c, i) => (
          <div key={c.n} className={`card stat ${c.dark ? 'navy' : ''}`} style={{ animationDelay: `${i * 120}ms` }}>
            <b>{c.n}</b>
            <p>{c.t}</p>
            {c.s && <small>{c.s}</small>}
          </div>
        ))}
      </div>
      <div className="punch">
        <div>WIN and Musco sell tournaments, colleges, and lit complexes.</div>
        <div className="accent">Nobody sells the Saturday rec field.</div>
      </div>
    </div>
  )
}

/* ---------- 3. Product ---------- */
const PITCHES = [
  { x: 382, y: 498, call: 'STRIKE' },
  { x: 414, y: 494, call: 'BALL' },
  { x: 372, y: 500, call: 'STRIKE' },
]

function useCycle(ms) {
  const [t, setT] = useState(0)
  useEffect(() => {
    let raf
    const start = performance.now()
    const tick = (now) => { setT(Math.max(0, now - start) % ms); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [ms])
  return t
}

function Field() {
  const CYCLE = 2600
  const t = useCycle(CYCLE * PITCHES.length)
  const which = Math.floor(t / CYCLE)
  const local = t % CYCLE
  const p = PITCHES[which]
  const fly = Math.min(1, local / 650)
  const ease = fly * fly
  const bx = 380 + (p.x - 380) * ease
  const by = 352 + (p.y - 352) * ease
  const showCall = local > 650 && local < 2100
  const showBall = local < 1500

  return (
    <svg viewBox="0 0 760 640" className="field">
      <rect width="760" height="640" rx="24" fill="#E4EDE1" />
      <path d="M380 500 L60 180 M380 500 L700 180" stroke="#2F4A34" strokeWidth="3" />
      <path d="M380 500 L530 350 L380 200 L230 350 Z" fill="#E6D2AE" opacity=".55" stroke="#fff" strokeWidth="4" />
      <ellipse cx="380" cy="350" rx="34" ry="16" fill="#E6D2AE" />
      {[[530, 350], [380, 200], [230, 350]].map(([x, y]) => (
        <rect key={x + '-' + y} x={x - 9} y={y - 9} width="18" height="18" fill="#fff" stroke="#0E2744" transform={`rotate(45 ${x} ${y})`} />
      ))}
      <path d="M368 494 h24 v8 l-12 10 l-12 -10 z" fill="#fff" stroke="#0E2744" strokeWidth="2" />

      <path d="M140 572 L560 572 L690 470" stroke="#0E2744" strokeWidth="7" fill="none" strokeLinecap="round" />
      <text x="150" y="604" className="svg-label">Backstop fence</text>

      <line x1="380" y1="572" x2="380" y2="340" className="sight" />
      <line x1="640" y1="508" x2="300" y2="497" className="sight" />

      <circle cx={bx} cy={by} r={4 + 6 * ease} fill="#fff" stroke="#C44E1A" strokeWidth="2" opacity={showBall ? 1 : 0} />

      <g className="cam">
        <circle cx="380" cy="572" r="20" />
        <text x="380" y="579">1</text>
      </g>
      <g className="cam">
        <circle cx="640" cy="508" r="20" />
        <text x="640" y="515">2</text>
      </g>
      <text x="210" y="540" className="svg-label strong">13 ft up</text>
      <text x="210" y="560" className="svg-label">Inside / outside</text>
      <text x="610" y="560" className="svg-label strong">~45°</text>
      <text x="610" y="580" className="svg-label">High / low</text>

      {showCall && (
        <g className="call-pop" transform="translate(380 432)">
          <rect x="-96" y="-30" width="192" height="52" rx="26" fill={p.call === 'STRIKE' ? '#0E2744' : '#fff'} stroke="#0E2744" strokeWidth="2" />
          {p.call === 'STRIKE' && <path d="M-64 -20 -78 2h9l-3 14 17 -21h-9z" fill="#3BA3FF" />}
          <text x={p.call === 'STRIKE' ? 10 : 0} y="6" textAnchor="middle" className={`call-text ${p.call === 'STRIKE' ? 'strike' : ''}`}>{p.call}</text>
        </g>
      )}
    </svg>
  )
}

function Product() {
  const rows = [
    ['1', 'Rear camera', 'Behind the plate. Calls inside and outside.'],
    ['2', 'Side camera', 'On the fence, about 45°. Calls high and low.'],
    ['', 'The call', "Made at the field. Heard in the umpire's earpiece."],
    ['', 'Power', 'Solar. Cameras wake when the computer plugs in.'],
  ]
  return (
    <div className="slide">
      <Head kicker="The product">Two cameras. One job each.</Head>
      <div className="split wide-left">
        <Field />
        <div className="list">
          {rows.map(([n, t, b]) => (
            <div key={t} className="li">
              <h3>{n && <span className="num sm">{n}</span>}{t}</h3>
              <p>{b}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- 4. Model ---------- */
function Model() {
  return (
    <div className="slide">
      <Head kicker="The model">The town owns the power. The league owns the brains.</Head>
      <div className="split">
        <div className="card big">
          <div className="label"><Bolt size={18} /> The BLU Bolt · Town</div>
          <b className="price"><Count to={3900} format={(n) => '~' + usd(n)} /></b>
          <div className="sub">one time · donated or bought</div>
          <ul>
            <li>A local sponsor donates it, gets a plaque</li>
            <li>Or bought on a co-op contract</li>
            <li>U-bolts to the backstop. No trenching.</li>
            <li className="em">Lasts 8–10 years</li>
          </ul>
        </div>
        <div className="card big navy">
          <div className="label">The BLU Game Kit · League</div>
          <b className="price"><Count to={3000} format={usd} /></b>
          <div className="sub">per field, per year · all in</div>
          <ul>
            <li>Computer with HeyBLU included</li>
            <li>Plug in on game day, take it home</li>
            <li>Games, practices, bullpens included</li>
            <li className="em">Works on any field with a BLU Bolt</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ---------- 5. BLU Bolt cost ---------- */
const COST = {
  first: { cameras: 2600, solar: 1500, parts: 600, margin: 1800 },
  scale: { cameras: 1300, solar: 900, parts: 400, margin: 1300 },
}
const SEG = [
  ['cameras', 'Two cameras', '#0E2744'],
  ['solar', 'Solar engine', '#3BA3FF'],
  ['parts', 'Switch, mounts, cable', '#8BA4C0'],
  ['margin', 'Vendor margin', '#C44E1A'],
]
const COMPS = [
  ['Solar speed sign', 3400],
  ['TAPCO crosswalk beacon pair', 4431],
  ['Carmanah crosswalk beacon pair', 6684],
]

function Cost() {
  const [mode, setMode] = useState('scale')
  const c = COST[mode]
  const total = Object.values(c).reduce((a, b) => a + b, 0)
  const cost = total - c.margin
  const max = 7000
  const bars = [...COMPS, ['BLU Bolt', total]].sort((a, b) => a[1] - b[1])
  return (
    <div className="slide">
      <Head kicker="The BLU Bolt">Cheaper than a crosswalk beacon.</Head>
      <div className="toggle">
        <button className={mode === 'first' ? 'on' : ''} onClick={() => setMode('first')}>First units</button>
        <button className={mode === 'scale' ? 'on' : ''} onClick={() => setMode('scale')}>50-unit orders</button>
      </div>
      <div className="split">
        <div className="card">
          <div className="stack">
            {SEG.map(([k, , col]) => (
              <div key={k} style={{ width: `${(c[k] / total) * 100}%`, background: col }} />
            ))}
          </div>
          <div className="legend">
            {SEG.map(([k, name, col]) => (
              <div key={k}>
                <i style={{ background: col }} />
                <span>{name}</span>
                <b>{usd(c[k])}</b>
              </div>
            ))}
          </div>
          <div className="totals">
            <div><span>Our cost</span><b>{usd(cost)}</b></div>
            <div className="hl"><span>Town price</span><b>~{usd(total)}</b></div>
          </div>
        </div>
        <div className="card">
          <div className="label">Solar units on contract today</div>
          <div className="hbars">
            {bars.map(([name, v]) => (
              <div key={name} className={`hbar ${name === 'BLU Bolt' ? 'us' : ''}`}>
                <span>{name === 'BLU Bolt' ? <><Bolt size={14} /> BLU Bolt</> : name}</span>
                <div className="track"><div style={{ width: `${(v / max) * 100}%` }} /></div>
                <b>{usd(v)}</b>
              </div>
            ))}
          </div>
          <p className="note">No solar where the backstop already has power: about $900 less.</p>
        </div>
      </div>
    </div>
  )
}

/* ---------- 6. Partners ---------- */
function Partners() {
  return (
    <div className="slide">
      <Head kicker="Partners">Nothing ships from our warehouse.</Head>
      <div className="split">
        <div className="card big">
          <div className="label">Town side</div>
          <h2>TAPCO · Carmanah</h2>
          <Step n="1">We spec the BLU Bolt with their OEM team.</Step>
          <Step n="2">Listed on HGACBuy, BuyBoard, Sourcewell.</Step>
          <Step n="3">City engineer signs off on their pole packet.</Step>
          <Step n="4">Vendor drop-ships to the field.</Step>
        </div>
        <div className="card big navy">
          <div className="label">League side</div>
          <h2>NVIDIA Jetson distributor</h2>
          <Step n="1">One master image: HeyBLU plus models.</Step>
          <Step n="2">Distributor flashes the computer.</Step>
          <Step n="3">Ships straight to the league.</Step>
          <Step n="4">League plugs it in. Done.</Step>
        </div>
      </div>
    </div>
  )
}

/* ---------- 7. Pilot ---------- */
function Pilot() {
  const signers = [
    ['Parks & Rec Director', 'Accepts the donation'],
    ['City Engineer', "Approves the vendor's pole packet"],
    ['Risk Management', 'Gets our insurance certificate'],
  ]
  return (
    <div className="slide">
      <Head kicker="First towns">Mill Valley and Novato. Spring 2027.</Head>
      <div className="split">
        <div className="card big">
          <div className="label">Three signatures. No bid.</div>
          {signers.map(([who, what], i) => (
            <div key={who} className="signer">
              <span className="num">{i + 1}</span>
              <div><h3>{who}</h3><p>{what}</p></div>
            </div>
          ))}
          <p className="accent strong">The league president comes to the meeting.</p>
        </div>
        <div className="card big navy">
          <div className="label">HeyBLU donates field one</div>
          <b className="price"><Count to={7700} format={(n) => '~' + usd(n)} /></b>
          <div className="sub">BLU Bolt + BLU Game Kit, one field per town</div>
          <Step n="1">Get the vendor's pole packet</Step>
          <Step n="2">Send a one-page donation letter</Step>
          <Step n="3">Meet Parks and the league president</Step>
          <Step n="4">Install for spring 2027</Step>
          <Step n="5">Photos, testimonials, press</Step>
        </div>
      </div>
    </div>
  )
}

/* ---------- 8. Competition ---------- */
const COMPETITORS = [
  ['WIN SmartPark', 'Baseline cameras, call on a board', '$6,500 / field / yr', 'Tournaments, HS, college'],
  ['Musco Umpire-Assist', 'Stereo cameras on a light pole', 'Quote only', 'Lit facilities'],
  ['GameChanger + Pixellot', 'Streaming cameras, no calls', 'Free in pilot', 'Rec leagues'],
  ['Magnus RECON', 'Portable training tracker', '$10,500', 'Coaches'],
]

function Competition() {
  const [years, setYears] = useState(3)
  const blu = 3000 * years
  const win = 6500 * years
  return (
    <div className="slide">
      <Head kicker="Competition">Who calls pitches today, and what it costs.</Head>
      <div className="split wide-left">
        <table className="tbl">
          <thead><tr><th /><th>How</th><th>Price</th><th>Buyer</th></tr></thead>
          <tbody>
            {COMPETITORS.map((r) => (
              <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
            ))}
            <tr className="us">
              <td><Bolt size={14} color="#fff" /> BLU Bolt</td>
              <td>Backstop cameras, call in the earpiece</td>
              <td>$3,000 / yr, all in</td>
              <td>Rec leagues and towns</td>
            </tr>
          </tbody>
        </table>
        <div className="card">
          <div className="label">What a league pays</div>
          <div className="slider-row">
            <input type="range" min="1" max="5" value={years} onChange={(e) => setYears(+e.target.value)} />
            <b>{years} {years === 1 ? 'year' : 'years'}</b>
          </div>
          <div className="vbars">
            <div className="vbar us">
              <b>{usd(blu)}</b>
              <div style={{ height: `${(blu / 32500) * 100}%` }} />
              <span><Bolt size={14} /> BLU</span>
            </div>
            <div className="vbar">
              <b>{usd(win)}</b>
              <div style={{ height: `${(win / 32500) * 100}%` }} />
              <span>WIN</span>
            </div>
          </div>
          <p className="note">League saves {usd(win - blu)}.</p>
        </div>
      </div>
    </div>
  )
}

/* ---------- 9. Opportunity ---------- */
const MIN_F = 100
const MAX_F = 127000
const toFields = (s) => Math.round(MIN_F * Math.pow(MAX_F / MIN_F, s / 1000))
const toSlider = (f) => Math.round((Math.log(f / MIN_F) / Math.log(MAX_F / MIN_F)) * 1000)

function Opportunity() {
  const [fields, setFields] = useState(10000)
  const [price, setPrice] = useState(3000)
  const onSlide = (v) => {
    const f = toFields(v)
    setFields(f >= 1000 ? Math.round(f / 100) * 100 : Math.round(f / 10) * 10)
  }
  const arr = fields * price
  return (
    <div className="slide dark-slide">
      <Head kicker="The opportunity">Recurring revenue. No hardware on our books.</Head>
      <div className="calc">
        <div className="arr">
          <b>{money(arr)}</b>
          <span>a year</span>
        </div>
        <div className="controls">
          <label>
            <div><span>Fields</span><b>{fields.toLocaleString('en-US')}</b></div>
            <input type="range" min="0" max="1000" value={toSlider(fields)} onChange={(e) => onSlide(+e.target.value)} />
            <small>{Math.round(fields / 5).toLocaleString('en-US')} towns × 5 fields · {((fields / MAX_F) * 100).toFixed(1)}% of U.S. fields</small>
          </label>
          <label>
            <div><span>Price per field, per year</span><b>{usd(price)}</b></div>
            <input type="range" min="1500" max="6500" step="250" value={price} onChange={(e) => setPrice(+e.target.value)} />
          </label>
          <div className="presets">
            {[100, 1000, 10000, 127000].map((f) => (
              <button key={f} className={fields === f ? 'on' : ''} onClick={() => { setFields(f); setPrice(3000) }}>
                {f.toLocaleString('en-US')}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="next">
        <div><h3>1 · Call TAPCO and Carmanah</h3><p>Price the BLU Bolt, get their pole packet.</p></div>
        <div><h3>2 · Call ten league presidents</h3><p>Test $3,000 a year.</p></div>
      </div>
    </div>
  )
}

/* ---------- 10. Raise ---------- */
function Raise() {
  const timeline = [
    ['2022', '$45M raised'],
    ['2025', 'Buys Blast Motion'],
    ['2025', 'Launches SmartPark'],
    ['2026', '$15M to fund field hardware'],
  ]
  const groups = [
    ['Field owners', 'Unrivaled Sports · Capacity Sports · EL1', 'Pilot fields and a check'],
    ['Platform builders', "Elysian Park · Dick's / GameChanger · TeamSnap", 'A camera at every plate for their apps'],
    ['Team-owner funds', 'TNC (Pirates) · Eberg (Marlins) · Ryan Sports', 'Youth ABS, the year after MLB'],
  ]
  return (
    <div className="slide">
      <Head kicker="The raise">WIN owns the swing and the field. Who owns the zone?</Head>
      <div className="split raise">
        <div className="card navy timeline">
          <div className="label">WIN Reality is buying the game</div>
          {timeline.map(([when, what]) => (
            <div key={what} className="tl">
              <i />
              <small>{when}</small>
              <b>{what}</b>
            </div>
          ))}
        </div>
        <div className="groups">
          {groups.map(([k, names, gets]) => (
            <div key={k} className="card group">
              <div className="label">{k}</div>
              <h3>{names}</h3>
              <p>{gets}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="band"><Bolt size={26} color="#fff" /> $1.5M · Prove it and install 10 fields chosen by our lead investor</div>
    </div>
  )
}

export const SLIDES = [
  { title: 'BLU Bolt', Component: Title, dark: true },
  { title: 'Why now', Component: WhyNow },
  { title: 'The product', Component: Product },
  { title: 'The model', Component: Model },
  { title: 'The BLU Bolt', Component: Cost },
  { title: 'Partners', Component: Partners },
  { title: 'First towns', Component: Pilot },
  { title: 'Competition', Component: Competition },
  { title: 'The opportunity', Component: Opportunity, dark: true },
  { title: 'The raise', Component: Raise },
]
