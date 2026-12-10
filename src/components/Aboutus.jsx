import React from "react";

const practices = [
  {
    title: "Soil first",
    text: "We rotate crops, plant cover crops in the off-season, and compost our own waste so the land is richer every year.",
  },
  {
    title: "Water with care",
    text: "Drip lines and rain catchment mean every drop goes to the roots, not the ditch.",
  },
  {
    title: "Picked fresh",
    text: "Produce is harvested in the morning and on your table within a day. No cold storage, no long trips.",
  },
];

const styles = `
  @import url("https://fonts.googleapis.com/css2?family=Bitter:wght@500;700&family=Work+Sans:wght@400;500&display=swap");

  .about {
    --field: #2f5d3a;
    --wheat: #d9b44a;
    --soil: #33261d;
    --mist: #eef3e6;
    font-family: "Work Sans", system-ui, sans-serif;
    color: var(--soil);
    background: #fff;
    line-height: 1.6;
  }
  .about * { box-sizing: border-box; }
  .about h1, .about h2, .about h3 {
    font-family: "Bitter", Georgia, serif;
    line-height: 1.15;
    margin: 0;
  }

  .about-hero {
    background: var(--field);
    color: #fff;
    padding: 5rem 1.5rem 0;
  }
  .about-hero-inner { max-width: 44rem; margin: 0 auto; }
  .about-hero h1 { font-size: clamp(2.2rem, 6vw, 3.6rem); font-weight: 700; }
  .about-hero p { font-size: 1.15rem; max-width: 36rem; margin: 1.25rem 0 0; color: #e3ecd9; }

  /* Crop rows: the one decorative moment */
  .about-rows {
    height: 5rem;
    margin-top: 3rem;
    background: repeating-linear-gradient(
      90deg,
      var(--wheat) 0 6px,
      transparent 6px 28px
    );
    -webkit-mask-image: linear-gradient(to bottom, transparent, #000);
    mask-image: linear-gradient(to bottom, transparent, #000);
  }

  .about-section { max-width: 44rem; margin: 0 auto; padding: 4rem 1.5rem; }
  .about-section h2 { font-size: 1.8rem; margin-bottom: 1rem; }
  .about-section p { margin: 0 0 1rem; max-width: 38rem; }

  .about-practices { background: var(--mist); }
  .about-practices-grid {
    display: grid;
    gap: 2rem;
    grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
    margin-top: 2rem;
  }
  .about-practices h3 {
    font-size: 1.2rem;
    padding-left: 0.75rem;
    border-left: 4px solid var(--wheat);
    margin-bottom: 0.5rem;
  }
  .about-practices p { margin: 0; }

  .about-link {
    display: inline-block;
    margin-top: 0.5rem;
    padding: 0.8rem 1.5rem;
    background: var(--field);
    color: #fff;
    font-weight: 500;
    text-decoration: none;
    border-radius: 4px;
  }
  .about-link:hover { background: #244a2e; }
  .about-link:focus-visible { outline: 3px solid var(--wheat); outline-offset: 3px; }
`;

export default function AboutUs() {
  return (
    <main className="about">
      <style>{styles}</style>

      <header className="about-hero">
        <div className="about-hero-inner">
          <h1>A family farm, growing food the slow way</h1>
          <p>
            For three generations we have worked the same fields, feeding our
            neighbours with vegetables, grain, and eggs we are proud to put
            our name on.
          </p>
        </div>
        <div className="about-rows" aria-hidden="true" />
      </header>

      <section className="about-section">
        <h2>Our story</h2>
        <p>
          What began as two acres of maize and beans has grown into a mixed
          farm with vegetable plots, an orchard, and a small flock of hens.
          The scale has changed. The approach has not: look after the land and
          it looks after you.
        </p>
        <p>
          Today our family and a team of local growers tend the farm together,
          and everything we sell is grown within a few kilometres of the
          people who eat it.
        </p>
      </section>

      <section className="about-practices">
        <div className="about-section">
          <h2>How we farm</h2>
          <div className="about-practices-grid">
            {practices.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-section">
        <h2>Come and see the farm</h2>
        <p>
          Visitors are welcome most weekends. Walk the rows, meet the growers,
          and take home something picked that morning.
        </p>
        <a className="about-link" href="/contact">
          Plan a visit
        </a>
      </section>
    </main>
  );
}