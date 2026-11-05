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
          <b className="price"><Count to={3900} format={(n) => '~' + usd(n)} /><sup>*</sup></b>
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
      <p className="foot">* Bulk price on 50-unit orders, after the pilot. Pilot units cost more (see First towns).</p>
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
const LINKS = {
  tapco: 'https://www.tapconet.com/product/evolution-12fm-full-matrix-radar-feedback-sign',
  carmanah: 'https://carmanah.com/product/r920-e-solar-rectangular-rapid-flashing-beacon/',
  buyboard: 'https://www.tapconet.com/contracts',
  omnia: 'https://www.omniapartners.com/suppliers/traffic-and-parking-control-co-inc/public-sector',
  sourcewell: 'https://www.radarsign.com/sourcewell/',
}

function Partners() {
  return (
    <div className="slide">
      <Head kicker="Partners">Nothing ships from our warehouse.</Head>
      <div className="split">
        <div className="card big">
          <div className="label">Town side</div>
          <h2>TAPCO · Carmanah · Radarsign</h2>
          <div className="links">
            Closest products today:{' '}
            <a href={LINKS.tapco} target="_blank" rel="noreferrer">TAPCO solar speed sign</a> ·{' '}
            <a href={LINKS.carmanah} target="_blank" rel="noreferrer">Carmanah solar crosswalk beacon</a>
          </div>
          <Step n="1">We spec the BLU Bolt with their OEM team.</Step>
          <Step n="2">
            <span>Sold on co-op contracts towns already use:{' '}
              <a href={LINKS.buyboard} target="_blank" rel="noreferrer">BuyBoard</a>,{' '}
              <a href={LINKS.omnia} target="_blank" rel="noreferrer">OMNIA</a>,{' '}
              <a href={LINKS.sourcewell} target="_blank" rel="noreferrer">Sourcewell</a>.
            </span>
          </Step>
          <Step n="3">City engineer signs off on their pole packet.</Step>
          <Step n="4">Vendor drop-ships to the field.</Step>
        </div>
        <div className="card big navy">
          <div className="label">League side</div>
          <h2>NVIDIA Jetson distributor</h2>
          <Step n="1">
            <span>One <em>“master image”</em>
              <small className="def">a single copy of all the software: HeyBLU plus the ball-tracking models</small>
            </span>
          </Step>
          <Step n="2">
            <span>Distributor <em>“flashes”</em> the computer
              <small className="def">copies the master image onto every computer before it ships</small>
            </span>
          </Step>
          <Step n="3">Ships straight to the league.</Step>
          <Step n="4"><b>League: Plug &amp; Play.</b></Step>
        </div>
      </div>
    </div>
  )
}

/* ---------- 7. Pilot ---------- */
const PILOT = [
  ['Two sealed high-speed cameras + lenses', 3000],
  ['Solar power kit, one-off', 2000],
  ['Custom mounts and fabrication', 1200],
  ['Switch, cable, enclosure', 800],
  ['Install crew and lift', 1500],
  ['Game Kit computer + earpiece', 1500],
  ['Contingency', 1000],
]
const PILOT_TOTAL = PILOT.reduce((a, [, v]) => a + v, 0)

function Pilot() {
  const [open, setOpen] = useState(false)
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
        <div className="card big navy clickable" onClick={() => setOpen((o) => !o)} title="Click to flip">
          <div className="label">HeyBLU donates field one</div>
          <b className="price"><Count to={PILOT_TOTAL} format={(n) => '~' + usd(n)} /><sup>*</sup></b>
          <div className="sub">per field · BLU Bolt + BLU Game Kit · {open ? 'click to close' : 'click for the breakdown'}</div>
          {open ? (
            <div className="breakdown">
              {PILOT.map(([k, v]) => (
                <div key={k}><span>{k}</span><b>{usd(v)}</b></div>
              ))}
            </div>
          ) : (
            <>
              <Step n="1">Get the vendor's pole packet</Step>
              <Step n="2">Send a one-page donation letter</Step>
              <Step n="3">Meet Parks and the league president</Step>
              <Step n="4">Install for spring 2027</Step>
              <Step n="5">Photos, testimonials, press</Step>
            </>
          )}
        </div>
      </div>
      <p className="foot">* Estimate for one-off pilot units: retail parts, custom mounts, and install labor, with no volume pricing. Two towns ≈ {usd(PILOT_TOTAL * 2)}.</p>
    </div>
  )
}

/* ---------- 8. Competition ---------- */
const COMPETITORS = [
  ['WIN SmartPark', 'Baseline cameras, LED board, game-day staff', '$6,500 / field / yr', 'Tournaments, HS, college'],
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
      <div className="kicker next-kicker">Next steps</div>
      <div className="next">
        <div><h3><span>1</span>Call TAPCO and Carmanah</h3><p>Price the BLU Bolt. Get their pole packet.</p></div>
        <div><h3><span>2</span>Call ten league presidents</h3><p>Test $3,000 a year.</p></div>
        <div><h3><span>3</span>Call three towns</h3><p>Parks &amp; Rec or officials: who owns field ops, purchasing, and which vendors.</p></div>
        <div><h3><span>4</span>Call five middle schools with fields</h3><p>Who owns field ops and purchasing.</p></div>
      </div>
    </div>
  )
}

/* ---------- 10. Raise ---------- */
function Raise() {
  const timeline = [
    ['2022', '$45M raised'],
    ['2025', 'Buys Blast Motion'],
    ['2025', 'Buys Yakkertech cameras'],
    ['2026', 'SmartPark installs begin'],
    ['2026', '$15M credit line'],
  ]
  const groups = [
    ['Field owners', 'Unrivaled Sports · Capacity Sports · EL1', 'Pilot fields and a check'],
    ['Platform builders', "Dick's / GameChanger · TeamSnap · Diamond Kinetics", 'A camera at every plate for their apps'],
    ['MLB team owners', 'Dodgers (Elysian Park) · Astros · Giants', 'They already fund youth tech and town fields'],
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
  {
    title: 'BLU Bolt', Component: Title, dark: true,
    notes: 'There are about 127,000 baseball fields in the U.S. We charge $3,000 per field per year. If every field subscribed, that is $380 million a year. Nobody gets all of them; the point is the size of the ceiling.',
  },
  {
    title: 'Why now', Component: WhyNow,
    notes: 'Three things changed. MLB now calls pitches with cameras, so parents and leagues accept it. Umpires are short: 79% of officials work extra games. And WIN already charges $6,500 a field, so we know fields will pay. WIN and Musco sell to big complexes. The Saturday town field has no product.',
  },
  {
    title: 'The product', Component: Product,
    notes: 'Two cameras, each with one job. The one behind the plate decides inside or outside. The one on the side fence decides high or low. A computer at the field makes the call and speaks it into the umpire\'s earpiece. Solar powers it, and the cameras only wake up on game day.',
  },
  {
    title: 'The model', Component: Model,
    notes: 'Two buyers, two checks. The town owns the hardware on the fence, like it owns a crosswalk light. A local sponsor can donate it. The league pays us $3,000 a year, and the computer is included in year one. The bulk town price comes after the pilot.',
  },
  {
    title: 'The BLU Bolt', Component: Cost,
    notes: 'Toggle between first units and 50-unit orders. At volume the town pays about $3,900, which is less than the crosswalk beacons towns already buy. Where the backstop already has power, it is about $900 less.',
  },
  {
    title: 'Partners', Component: Partners,
    notes: 'We do not build or ship hardware. Town side: the same companies that sell solar speed signs and crosswalk beacons build the BLU Bolt and sell it on purchasing contracts towns already use, so no new bid. League side: a computer distributor copies our software onto each computer and ships it to the league. The league plugs it in.',
  },
  {
    title: 'First towns', Component: Pilot,
    notes: 'The town accepts the BLU Bolt as a donation, so it needs three signatures and no bid. We bring the league president, because leagues carry weight in these towns. We pay for the first field in each town: about $11,000, because pilot units are one-offs at retail prices. Click the price for the breakdown.',
  },
  {
    title: 'Competition', Component: Competition,
    notes: 'WIN is the only one calling pitches on fields today, at $6,500 a year. Its own setup guide calls for a scorekeeper and a field operator at every game, plus an LED board the umpire reads. Ours is a computer the league plugs in and a call in the umpire\'s ear. Musco sells to lit facilities. GameChanger streams but does not call. Slide the years: a league saves $10,500 over three years with us.',
  },
  {
    title: 'The opportunity', Component: Opportunity, dark: true,
    notes: 'Drag the sliders. 100 fields is $300K a year, which is 20 towns with 5 fields each. 10,000 fields, under 8% of U.S. fields, is $30M a year. Next steps are four sets of calls: the vendors, league presidents, three towns, and five middle schools with fields.',
  },
  {
    title: 'The raise', Component: Raise,
    notes: 'WIN Reality is the company to beat. It raised $45M, bought Blast Motion, the best-known bat sensor, then bought Yakkertech, the camera company behind its pitch calling. SmartPark installs began this year, paid for with a $15M credit line. Read WIN\'s own materials: every SmartPark game feeds players into its paid training apps (VR, SwingAI, Blast). The field is the funnel; the subscriptions are the business. Everyone else with money in youth baseball has no answer on the field. Three groups. Field owners like Unrivaled run big youth complexes: they give us pilot fields and invest. Platform builders like GameChanger, TeamSnap and Diamond Kinetics, Blast\'s direct competitor, want a camera at every plate feeding their apps. MLB team owners: the Dodgers\' owners invest through Elysian Park, which backs Diamond Kinetics. The Astros and Giants already rebuild town fields with corporate sponsors, which is exactly our donated-BLU-Bolt model, and the Giants run Junior Giants leagues across Northern California, where our first towns are. The ask: $1.5M to prove it works and install 10 fields, and the lead investor picks the fields, so their own facilities become our first customers. Unlike WIN, towns and sponsors buy our hardware, so the money builds product, not inventory.',
  },
]
