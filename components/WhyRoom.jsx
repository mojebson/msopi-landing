// MSOPI Landing Page — Why (full-bleed statement) + Room (photo collage)
function Why() {
  return (
    <section className="why" data-screen-label="Why">
      <div className="why__inner">
        <div className="why__label"><span className="rule" />The Real Question</div>
        <h2 className="why__statement">
          It's not about <span className="mute">another property.</span><br/>
          It's about who <em>you</em> become<br/>
          when your <em>income</em> doesn't<br/>
          need your <span className="mute">permission.</span>
        </h2>

        <div className="why__grid reveal-stagger">
          <div className="why__card">
            <div className="num">01 — The Trap</div>
            <h3>Every year you wait, the gap widens.</h3>
            <p>
              Inflation eats your savings. Your pension projection quietly shrinks. The property you could have bought five years ago is gone — bought by someone who acted. Time is not on your side; compound is.
            </p>
          </div>
          <div className="why__card">
            <div className="num">02 — The Shift</div>
            <h3>Your salary will never outrun your life.</h3>
            <p>
              You can't save your way to freedom on a payslip that was priced to keep you working. Property doesn't care how hard you work — it cares whether you own the right asset, structured the right way.
            </p>
          </div>
          <div className="why__card">
            <div className="num">03 — The Outcome</div>
            <h3>Leave your family a map, not a mortgage.</h3>
            <p>
              The people who leave legacies didn't work harder. They built income that keeps paying after they've stopped trading time for money. In three days, we'll show you exactly how they did it — and how you can too.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Room() {
  const photos = [
    { cls: 'ph-1', cap: <><b>500+</b> in the room · Day 1 opening</>, bg: 'linear-gradient(135deg, #2a3456 0%, #161d35 60%, #FF520B22 100%)' },
    { cls: 'ph-2', cap: 'Live strategy breakout', bg: 'linear-gradient(160deg, #3a2a20 0%, #161616 100%)' },
    { cls: 'ph-3', cap: <>Q&A with <b>Kevin McDonell</b></>, bg: 'linear-gradient(135deg, #1a2045 0%, #0a0d20 100%)' },
    { cls: 'ph-4', cap: 'The 8-strategy whiteboard', bg: 'linear-gradient(140deg, #2d2418 0%, #1a1208 100%)' },
    { cls: 'ph-5', cap: 'Networking break', bg: 'linear-gradient(135deg, #1e2a2e 0%, #0d1517 100%)' },
    { cls: 'ph-6', cap: <>Student portfolio case study · <b>Leeds</b></>, bg: 'linear-gradient(150deg, #3a1f1a 0%, #1a0f0a 100%)' },
    { cls: 'ph-7', cap: 'Day 3 standing ovation', bg: 'linear-gradient(135deg, #4a2818 0%, #1a0f08 60%, #FF520B33 100%)' },
  ];
  return (
    <section className="room" data-screen-label="Room">
      <div className="room__head">
        <h2>Three days. One room. <em>A decision</em> that changes the rest.</h2>
        <p>
          MSOPI isn't a webinar with a buy-button. It's three full days with real investors, real numbers, real case studies — and a community who've been exactly where you are. You don't leave inspired. You leave decided.
        </p>
      </div>
      <div className="room__collage reveal-stagger">
        {photos.map((p, i) => (
          <div key={i} className={`photo photo--placeholder ${p.cls}`} style={{'--ph-bg': p.bg}}>
            <div className="ph-inner">
              <i className="fa-solid fa-image" />
              <span>Event photograph</span>
            </div>
            <div className="cap">{p.cap}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
window.Why = Why;
window.Room = Room;
