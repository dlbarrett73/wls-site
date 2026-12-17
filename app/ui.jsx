export function CTA() {
  return (
    <a className="btn" href="/contact">
      Discuss My Property
    </a>
  );
}
export function End() {
  return (
    <section className="dark">
      <div className="wrap end">
        <h2>What’s limiting your property?</h2>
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
  return (
    <figure>
      <svg
        viewBox="0 0 480 305"
        role="img"
        aria-label="Illustrative property. An exit from the northeast stand cuts across the food plot. A longer alternative follows the eastern edge to the road. Both end at the same parking spot."
      >
        <rect width="480" height="305" fill="#d6dfc6" />
        {Array.from({ length: 30 }, (_, i) => (
          <path
            key={i}
            d={"M-10 " + (i * 13 - 65) + "q110 -55 190 0t170 0t180 0"}
            fill="none"
            stroke="#bdcbaa"
          />
        ))}
        <path
          d="M93 112 Q125 47 256 73 T355 164 Q316 236 135 199 Q41 189 93 112Z"
          fill="#adc66e"
          stroke="#78904e"
        />
        <path d="M0 258H480" stroke="#fefcf2" strokeWidth="18" />
        <path
          d="M341 77L165 258"
          stroke="#914022"
          strokeWidth="5"
          strokeDasharray="10 6"
        />
        <path
          d="M341 77Q416 75 425 143V258H165"
          stroke="#113e30"
          strokeWidth="5"
          fill="none"
        />
        <g fill="#14382e" fontSize="16" fontWeight="700">
          <circle cx="341" cy="77" r="8" />
          <circle cx="165" cy="258" r="8" />
          <text x="298" y="54">
            S-01
          </text>
          <text x="119" y="145">
            Food plot
          </text>
          <text x="35" y="240">
            Parking
          </text>
          <text x="270" y="290">
            Farm road
          </text>
        </g>
      </svg>
      <figcaption>
        <span>Across the plot</span>
        <span>Route to check</span>
      </figcaption>
    </figure>
  );
}
