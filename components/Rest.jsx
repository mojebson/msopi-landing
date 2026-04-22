// MSOPI Landing Page — Voices (testimonials), Host (Kevin), Final CTA, Footer
const VOICES = [
  { q: "I walked in stuck in a 9-to-5 I hated. I walked out with a plan. 14 months later I handed in my notice. My kids notice the difference before anything else.", who: "Sarah H.", where: "Nottingham · 6 HMOs", init: "SH", tone: "" },
  { q: "I had three buy-to-lets and thought I'd plateaued. MSOPI gave me two strategies I'd never even considered. Portfolio doubled in 18 months.", who: "David P.", where: "Leeds · BRR portfolio", init: "DP", tone: "navy" },
  { q: "I'm 58. I thought it was too late. The team looked me in the eye and told me it wasn't — then proved it with numbers. I have three years of runway now.", who: "Margaret W.", where: "Sheffield · Buy-to-let", init: "MW", tone: "ink" },
  { q: "No fluff, no pitch-heavy nonsense. Just the real mechanics of how to make property pay you. I took more notes in three days than three years of YouTube.", who: "Aisha T.", where: "Birmingham · Serviced accom.", init: "AT", tone: "" },
  { q: "My wife came sceptical. By day two she was the one asking the detailed questions. We went home, made a plan that weekend, bought our first HMO four months later.", who: "Tom & Rachel K.", where: "Manchester · HMOs", init: "TK", tone: "navy" },
  { q: "I was made redundant at 54. MSOPI wasn't my plan B — it became my plan A. Three years on, property pays me more than the corporate job ever did.", who: "Graham L.", where: "Bristol · Lease options", init: "GL", tone: "ink" },
  { q: "I've done courses before. This one's different because they don't pretend it's easy — they just show you the real path and make sure you can actually walk it.", who: "Priya R.", where: "London · Flips & BTL", init: "PR", tone: "" },
  { q: "The community in the room is worth the three days alone. I've done four joint ventures with people I met at MSOPI. None of them would've happened otherwise.", who: "Chris D.", where: "Glasgow · JV portfolio", init: "CD", tone: "navy" },
  { q: "I'd been 'going to get into property' for six years. MSOPI is what finally got me to do it. First deal was live by day 60.", who: "Hannah B.", where: "Cardiff · First BTL", init: "HB", tone: "ink" },
  { q: "My pension projection said I'd need to work until 71. Property changed that number. I'll be out by 62 — and that's the conservative plan.", who: "Brian M.", where: "Newcastle · Commercial + BTL", init: "BM", tone: "" },
  { q: "I came to scope them out. I left as a believer — because the numbers added up, the students were real, and nobody tried to sell me anything on day one.", who: "Elena S.", where: "Edinburgh · Rent-to-rent", init: "ES", tone: "navy" },
  { q: "Three days in a room with people who think like I want to think. I didn't realise how much the 9-to-5 had shrunk my ambition until I was around real investors.", who: "Michael O.", where: "Peterborough · HMOs", init: "MO", tone: "ink" },
];

function Voices() {
  return (
    <section className="voices" data-screen-label="Voices">
      <div className="voices__inner">
        <div className="voices__head">
          <h2>They're not actors. They're the <em>reason</em> we do this.</h2>
          <div className="meta">
            12 real students. 12 different starting points. One thing in common — they stopped waiting for permission and walked into the room. <b style={{color:'#161616'}}>Read their words below.</b>
          </div>
        </div>

        {/* Featured quote */}
        <div className="feature-quote">
          <div className="feature-quote__img">
            <div className="stamp">Featured · Day 3, 2025</div>
          </div>
          <div className="feature-quote__body">
            <div className="mark">"</div>
            <blockquote>
              I came in at 52 convinced I'd left it too late. By the <em>end of day two</em> I'd rebuilt my retirement from scratch — on paper first, then in reality.
            </blockquote>
            <div className="feature-quote__attr">
              <div className="voice__avatar">JH</div>
              <div>
                <div className="who">James H.</div>
                <div className="what">Solihull · Mixed portfolio · Attended MSOPI 2024</div>
              </div>
            </div>
          </div>
        </div>

        <div className="voices__grid reveal-stagger">
          {VOICES.map((v, i) => (
            <div key={i} className="voice">
              <div className="voice__stars">★★★★★</div>
              <p className="voice__q">"{v.q}"</p>
              <div className="voice__attr">
                <div className={`voice__avatar ${v.tone}`}>{v.init}</div>
                <div>
                  <div className="voice__who">{v.who}</div>
                  <div className="voice__where">{v.where}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Host() {
  return (
    <section className="host" data-screen-label="Host">
      <div className="host__inner">
        <div className="host__portrait">
          <div className="ph-inner"><i className="fa-solid fa-user" /><span>Founder portrait</span></div>
          <div className="tag">Your host · All 3 days</div>
        </div>
        <div>
          <div className="host__label">Hosted by</div>
          <h2 className="host__name">Kevin <em>McDonell</em></h2>
          <p className="host__bio">
            Kevin is a working property investor first, a trainer second. He's built and managed portfolios across buy-to-let, HMOs, serviced accommodation, and commercial — through recessions, rate rises, and tax changes that sent other landlords running. For three days he'll be on stage, <b>no ghostwriter, no script</b>, walking you through the exact moves that work in the market as it is today.
          </p>
          <div className="host__quote">
            "I don't want you to leave impressed with me. I want you to leave clearer about your own life than you've been in years."
          </div>
        </div>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="final" data-screen-label="Final CTA">
      <div className="final__inner">
        <div className="final__eyebrow">Decide now — not after the next paycheck</div>
        <h1 className="final__title">
          You can read another <em>testimonial</em>.<br/>
          Or you can <em>become</em> one.
        </h1>
        <p className="final__sub">
          Three days. Free to attend. London, 15–17 May 2026. Bring a notebook, an open mind, and whoever in your family needs to see it with you. We'll handle the rest.
        </p>
        <a href="#book" className="final__cta" onClick={(e) => { e.preventDefault(); document.querySelector('.seatcard')?.scrollIntoView({behavior:'smooth', block:'center'}); }}>
          Claim My Free Seat <i className="fa-solid fa-arrow-right arr" />
        </a>
        <div className="final__micro">
          Only <b><span className="rollnum" data-seats>37</span> seats</b> remaining · Venue capacity is strictly limited · Once it's full, it's full
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="foot__inner">
        <div className="foot__brand">
          <img src="assets/pp-logo-wordmark-on-dark.svg" alt="Progressive Property" />
          <p>Progressive Property Ltd · Peterborough, UK · Training UK property investors since 2007. Multiple Streams of Property Income is an educational event. Property investment involves risk to your capital; past results are not a guarantee of future outcomes.</p>
        </div>
        <div className="foot__col">
          <h5>Event</h5>
          <a>Dates & venue</a>
          <a>What's covered</a>
          <a>Who it's for</a>
          <a>FAQs</a>
        </div>
        <div className="foot__col">
          <h5>Company</h5>
          <a>About us</a>
          <a>Podcast</a>
          <a>Contact</a>
          <a>Privacy</a>
        </div>
      </div>
      <div className="foot__bar">
        <span>© 2026 Progressive Property Ltd</span>
        <span>Privacy · Terms · Cookies · Disclaimer</span>
      </div>
      <div className="foot__compl">
        Disclaimer: Progressive Property does not provide financial, tax or legal advice. Attendance is educational. Results described by individual students are personal and not guaranteed. You should seek independent professional advice before making investment decisions.
      </div>
    </footer>
  );
}

window.Voices = Voices;
window.Host = Host;
window.Final = Final;
window.Footer = Footer;
