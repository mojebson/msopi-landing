// MSOPI Landing Page — Hero + Seat Card
const HEADLINES = {
  legacy: {
    eyebrow: "3-Day Live Event · London · May 15–17",
    title: (<>
      What will your children <em>inherit</em> —<br/>
      <span className="strike">your job</span>, or your <em>freedom?</em>
    </>),
    lede: (<>
      Three days. One room. The exact framework <b>50,000+ UK investors</b> have used to build property income that outlives them — whether they started with a deposit, a single buy-to-let, or nothing at all.
    </>),
  },
  stuck: {
    eyebrow: "3-Day Live Event · London · May 15–17",
    title: (<>
      You already know the <em>9-to-5 won't</em><br/>
      set your family free.
    </>),
    lede: (<>
      So why are you still in it? Come and spend three days with the UK's most no-nonsense property educators and walk out with a plan — not a pitch. <b>Free to attend. Seats limited.</b>
    </>),
  },
  retire: {
    eyebrow: "3-Day Live Event · London · May 15–17",
    title: (<>
      The <em>retirement</em> you were<br/>promised isn't <em>coming.</em>
    </>),
    lede: (<>
      Build the one that is. Three days with the team that's trained <b>50,000+ UK investors</b> to replace their income, retire their partner, and own their time — with property.
    </>),
  },
  strategies: {
    eyebrow: "3-Day Live Event · London · May 15–17",
    title: (<>
      The <em>8 Proven Strategies</em><br/>to build property income<br/>that never clocks off.
    </>),
    lede: (<>
      Three days. Live in London. Taught by the team behind the UK's most respected property training. <b>Free to attend</b> — because once you're in the room, we don't need a sales pitch.
    </>),
  },
};

function Hero({ headlineKey }) {
  const [sent, setSent] = React.useState(false);
  const copy = HEADLINES[headlineKey] || HEADLINES.legacy;

  return (
    <section className="hero" data-screen-label="Hero">
      <div className="hero__bg" />
      <div className="hero__inner">
        <div className="hero__copy">
          <div className="hero__eyebrow"><span className="pip" />{copy.eyebrow}</div>
          <h1 className="hero__title">{copy.title}</h1>
          <p className="hero__lede">{copy.lede}</p>
          <div className="hero__signals">
            <div className="hero__signal"><div className="n">50,000+</div><div className="l">UK investors trained</div></div>
            <div className="hero__signal"><div className="n">£500m+</div><div className="l">In property controlled</div></div>
            <div className="hero__signal"><div className="n">Since 2007</div><div className="l">No-nonsense training</div></div>
          </div>
        </div>

        <div className="hero__card">
          <div className="seatcard">
            <div className="seatcard__pricetag">Free</div>
            <div className="seatcard__head">
              <span className="seatcard__ribbon">Multiple Streams of Property Income</span>
              <div className="seatcard__when">
                <span className="dates">15 — 17 May</span>
                <span className="year">2026</span>
              </div>
              <div className="seatcard__meta">
                <span><i className="fa-solid fa-location-dot" /> London, UK</span>
                <span><i className="fa-solid fa-clock" /> 9am — 6pm daily</span>
                <span><i className="fa-solid fa-users" /> Live, in person</span>
              </div>
            </div>

            {sent ? (
              <div className="seatcard__done">
                <i className="fa-solid fa-circle-check" />
                <h3>Seat reserved.</h3>
                <p>Check your inbox — we'll confirm your place and send joining details within the hour.</p>
              </div>
            ) : (
              <form className="seatcard__form" onSubmit={e => { e.preventDefault(); setSent(true); }}>
                <label>Full name</label>
                <input type="text" required placeholder="e.g. Sarah Hargreaves" />
                <label>Email</label>
                <input type="email" required placeholder="you@example.co.uk" />
                <label>UK mobile</label>
                <input type="tel" required placeholder="07xxx xxx xxx" pattern="0[0-9 ]{9,13}" />
                <button className="seatcard__submit" type="submit">
                  Claim My Free Seat <i className="fa-solid fa-arrow-right arr" />
                </button>
                <div className="seatcard__seats">
                  <span>Only <b><span className="rollnum" data-seats>37</span> seats</b> left</span>
                  <span className="bar" style={{'--fill': '82%'}} />
                </div>
                <p className="seatcard__fineprint">
                  By reserving you agree to receive event emails from Progressive Property. We never share your details. Unsubscribe any time.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
window.HEADLINES = HEADLINES;
