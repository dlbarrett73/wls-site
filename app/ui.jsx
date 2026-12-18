export function CTA() {
  return (
    <a className="btn" href="/contact">
      Discuss My Property
    </a>
  );
}
export function End({ children }) {
  return (
    <section className="dark">
      <div className="wrap end">
        <div className="end-copy">
          <h2>What’s limiting your property?</h2>
          {children && <p>{children}</p>}
        </div>
        <CTA />
      </div>
    </section>
  );
}
export function Intro({ tag, title, children }) {
  return (
    <section className="dark">
      <div className="wrap intro">
        <span className="tag">{tag}</span>
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}
export function MapView() {
  const map = "/images/field-example-map.webp";
  return (
    <figure className="field-map">
      <img
        src={map}
        width="1680"
        height="1036"
        loading="lazy"
        decoding="async"
        alt="Illustrated property. Deer travel from daytime cover to the food plot. A high-side route leads from parking to the higher setup. Last-light thermals carry scent from the hollow stand across the deer trail. At the higher setup, a light west wind carries scent east, clear of the trail."
      />
      <figcaption>
        <ul className="field-map-legend" aria-label="Map legend">
          <li className="legend-travel">Deer travel</li>
          <li className="legend-access">Hunter access</li>
          <li className="legend-thermal">Last-light thermal</li>
          <li className="legend-wind">Light west wind</li>
        </ul>
        <a href={map} target="_blank" rel="noreferrer" aria-label="Enlarge map (opens in a new tab)">
          Enlarge map
        </a>
      </figcaption>
    </figure>
  );
}
