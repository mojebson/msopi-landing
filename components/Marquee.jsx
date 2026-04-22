// Marquee strip — social proof logos/metrics ribbon
function Marquee() {
  const items = [
    { i: 'fa-solid fa-users', t: <><b>50,000+</b> UK investors trained</> },
    { i: 'fa-solid fa-building', t: <><b>£500m+</b> in property controlled</> },
    { i: 'fa-solid fa-calendar-check', t: <>Teaching since <b>2007</b></> },
    { i: 'fa-solid fa-star', t: <><b>4.9★</b> average student rating</> },
    { i: 'fa-solid fa-podcast', t: <><b>#1</b> UK property podcast</> },
    { i: 'fa-solid fa-book', t: <><b>14</b> best-selling property books</> },
    { i: 'fa-solid fa-handshake', t: <><b>6,200+</b> student deals tracked</> },
    { i: 'fa-solid fa-graduation-cap', t: <><b>200+</b> events delivered</> },
  ];
  // duplicate for seamless loop
  const loop = [...items, ...items];
  return (
    <div className="marquee" data-screen-label="Marquee">
      <div className="marquee__track">
        {loop.map((x, i) => (
          <React.Fragment key={i}>
            <span className="marquee__item">
              <i className={x.i} />
              {x.t}
            </span>
            <span className="marquee__dot" />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
window.Marquee = Marquee;
