// MSOPI Landing Page — Long-form-only sections (WhoItsFor, Strategies, Agenda, FAQ) + Nav/Announce + Tweaks

function Announce() {
  return (
    <div className="announce">
      <span className="dot" />
      <span><b>MSOPI Live</b></span>
      <span className="sep">·</span>
      <span>15–17 May 2026 · London</span>
      <span className="sep">·</span>
      <span className="seats" style={{color:'rgba(255,255,255,.92)'}}>Only <b style={{color:'#FF520B'}}><span className="rollnum" data-seats>37</span> seats</b> remaining</span>
    </div>
  );
}

function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <a href="#" className="nav__brand">
          <img src="assets/pp-logo-wordmark.svg" alt="Progressive Property" />
        </a>
        <div className="nav__meta">
          <span>15–17 May · London</span>
          <span className="seats">Seats left: <b><span className="rollnum" data-seats>37</span></b></span>
          <a href="#book" className="nav__cta" onClick={(e) => { e.preventDefault(); document.querySelector('.seatcard')?.scrollIntoView({behavior:'smooth', block:'center'}); }}>Claim Free Seat</a>
        </div>
      </div>
    </header>
  );
}

function WhoItsFor() {
  const items = [
    {
      badge: "Profile 01",
      title: "The 9-to-5 who's had enough",
      p: "You're good at your job. You just don't want to be doing it at 65. You want an asset that outpaces your salary — not another side-hustle.",
      ul: ["Build income without quitting (yet)", "Replace your salary within 3–5 years", "Start with your first, second or tenth deal"],
    },
    {
      badge: "Profile 02",
      title: "The landlord who's plateaued",
      p: "You've got one, two, maybe three properties. You're stuck because the next move isn't obvious — and the risk feels bigger now than it did at the start.",
      ul: ["Break out of BTL-only thinking", "Learn HMO, SA, BRR, commercial", "Structure properly for tax and scale"],
    },
    {
      badge: "Profile 03",
      title: "The over-50 rebuilding runway",
      p: "The pension projection isn't going to cut it. You need income that compounds quickly — and you're done with financial products that treat you like a file number.",
      ul: ["Build cashflow in 2–5 years, not 20", "Leverage what you already have", "Plan income that outlives you"],
    },
  ];
  return (
    <section className="who longonly" data-screen-label="Who It's For">
      <div className="who__head">
        <h2>This is built for <em>three kinds</em> of person. Most people are one of them.</h2>
      </div>
      <div className="who__grid reveal-stagger">
        {items.map((x, i) => (
          <div key={i} className="who__card">
            <div className="badge">{x.badge}</div>
            <h3>{x.title}</h3>
            <p>{x.p}</p>
            <ul>{x.ul.map((l, j) => <li key={j}>{l}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Strategies() {
  const items = [
    { i: "fa-house", t: "Buy-to-Let", d: "The classic. Done right — and most aren't — it's the foundation." },
    { i: "fa-layer-group", t: "HMOs", d: "Higher yields, room-by-room. The cashflow workhorse." },
    { i: "fa-hammer", t: "BRR", d: "Buy, refurbish, refinance. Recycle deposits, scale faster." },
    { i: "fa-key", t: "Rent-to-Rent", d: "Control cashflow without owning the bricks. Low capital, fast start." },
    { i: "fa-bed", t: "Serviced Accom.", d: "Nightly-rate returns. The highest-yield play, done correctly." },
    { i: "fa-building", t: "Commercial", d: "Bigger tickets, longer leases, fewer tenants to manage." },
    { i: "fa-file-contract", t: "Lease Options", d: "Creative deals where you control without buying upfront." },
    { i: "fa-bolt", t: "Flips", d: "Buy, add value, sell. Lump-sum profits to fund the next move." },
  ];
  return (
    <section className="strategies longonly" data-screen-label="Strategies">
      <div className="strategies__head">
        <h2>Eight strategies. <em>One framework.</em> You pick what fits your life.</h2>
        <p>You don't need all eight. You need the two or three that match your cash, your time, and the life you're trying to build. We'll show you how to choose — and how to execute.</p>
      </div>
      <div className="strategies__grid reveal-stagger">
        {items.map((x, i) => (
          <div key={i} className="strat">
            <div className="ic"><i className={`fa-solid ${x.i}`} /></div>
            <h4>{x.t}</h4>
            <p>{x.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Agenda() {
  const days = [
    {
      num: "Day 01 · Thursday",
      title: "Mindset, market, and the map",
      p: "Why most people stay stuck — and the decisions the top 5% make differently. We map the 8 strategies to your starting point.",
      ul: ["Where the UK market really is in 2026", "The 4 types of investor — which are you?", "Live case study: Leeds · £1.2m portfolio from £40k"],
    },
    {
      num: "Day 02 · Friday",
      title: "Deals, finance, and structure",
      p: "How real deals are found, financed and structured today. We work through live numbers — yours, if you bring them.",
      ul: ["Sourcing: where the deals actually are", "Finance stacks that don't need £100k deposits", "Tax structures that protect you as you scale"],
    },
    {
      num: "Day 03 · Saturday",
      title: "Execution, scale, and legacy",
      p: "From first deal to portfolio to handover. How to build income that keeps paying — and what to do once you've got it.",
      ul: ["Your 90-day action plan, written in the room", "Team: who you hire, in what order", "Income for life · planning for the next generation"],
    },
  ];
  return (
    <section className="agenda longonly" data-screen-label="Agenda">
      <div className="agenda__head">
        <h2>Three days. <em>No filler.</em> Here's what we actually cover.</h2>
      </div>
      <div className="agenda__grid">
        {days.map((d, i) => (
          <div key={i} className="day">
            <div className="daynum">{d.num}</div>
            <h3>{d.title}</h3>
            <p>{d.p}</p>
            <ul>{d.ul.map((l, j) => <li key={j}>{l}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = React.useState(0);
  const qs = [
    { q: "Is it really free? What's the catch?", a: "Yes, genuinely free. No card required. We invest in filling the room with serious people because the people who benefit most from Progressive over the long-term are the ones who showed up in person first. We'll mention our deeper programmes on day three — you're under zero obligation to join anything." },
    { q: "I'm a complete beginner. Will I be out of my depth?", a: "No. Roughly half the room at every MSOPI is brand new to property. Day one is pitched so a complete beginner can follow it, while still being useful to someone with 5 properties already. We prefer mixed rooms — beginners learn faster when they're sitting next to people who've done it." },
    { q: "I already have a portfolio. Is there new material for me?", a: "Yes — most of our repeat attendees are investors with 1–10 properties who've hit a ceiling. HMOs, BRR, SA and commercial are where most of that audience finds their next move, and days two and three go deep on those." },
    { q: "I'm over 50 — is it too late for me?", a: "No. A meaningful slice of the room is 50+ and specifically rebuilding retirement runway with property. The strategies that suit that situation (leverage what you own, cashflow-first, lower-risk structures) get specific attention on day two." },
    { q: "Can I bring my partner?", a: "Please do. Decisions made alone rarely get executed. You can register them with a separate form, or bring them on the day — we'll sort them out." },
    { q: "What's the venue?", a: "A central London conference venue with full catering and networking space. Exact address and arrival details are sent with your confirmation once you've registered." },
  ];
  return (
    <section className="faq longonly" data-screen-label="FAQ">
      <div className="faq__inner">
        <div className="faq__head"><h2>A few things we <em>get asked</em> a lot.</h2></div>
        {qs.map((item, i) => (
          <div key={i} className={`faq__item ${open === i ? 'open' : ''}`} onClick={() => setOpen(open === i ? -1 : i)}>
            <div className="faq__q">
              <span>{item.q}</span>
              <span className="icon"><i className="fa-solid fa-plus" /></span>
            </div>
            <div className="faq__a">{item.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Tweaks({ headlineKey, setHeadlineKey, isLong, setIsLong }) {
  return (
    <div className="tweaks">
      <div className="tweaks__head">
        <h4>Tweaks</h4>
        <div className="toggle">
          <button className={!isLong ? 'active' : ''} onClick={() => setIsLong(false)}>Short</button>
          <button className={isLong ? 'active' : ''} onClick={() => setIsLong(true)}>Long</button>
        </div>
      </div>
      <div className="tweaks__body">
        <div className="tweaks__group">
          <div className="tweaks__label">Page length</div>
          <div className="tweaks__opts">
            <button className={`tweaks__opt ${!isLong ? 'active' : ''}`} onClick={() => setIsLong(false)}>
              <b>Short squeeze</b> — Hero + Why + Room + 12 voices + Host + Final CTA
            </button>
            <button className={`tweaks__opt ${isLong ? 'active' : ''}`} onClick={() => setIsLong(true)}>
              <b>Long-form</b> — Adds Who It's For · 8 Strategies · Agenda · FAQ
            </button>
          </div>
        </div>
        <div className="tweaks__group">
          <div className="tweaks__label">Headline / hook</div>
          <div className="tweaks__opts">
            <button className={`tweaks__opt ${headlineKey === 'legacy' ? 'active' : ''}`} onClick={() => setHeadlineKey('legacy')}>
              <b>Legacy</b> — "What will your children inherit?"
            </button>
            <button className={`tweaks__opt ${headlineKey === 'stuck' ? 'active' : ''}`} onClick={() => setHeadlineKey('stuck')}>
              <b>Stuck</b> — "You already know the 9-to-5 won't…"
            </button>
            <button className={`tweaks__opt ${headlineKey === 'retire' ? 'active' : ''}`} onClick={() => setHeadlineKey('retire')}>
              <b>Retirement</b> — "The retirement you were promised…"
            </button>
            <button className={`tweaks__opt ${headlineKey === 'strategies' ? 'active' : ''}`} onClick={() => setHeadlineKey('strategies')}>
              <b>Strategies</b> — "The 8 proven strategies…"
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

window.Announce = Announce;
window.Nav = Nav;
window.WhoItsFor = WhoItsFor;
window.Strategies = Strategies;
window.Agenda = Agenda;
window.FAQ = FAQ;
window.Tweaks = Tweaks;
