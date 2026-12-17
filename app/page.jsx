import { CTA, End, MapView } from "./ui";
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <div className="pitch">
            <span className="tag">
              Blueprint for Giants® / Property Strategy
            </span>
            <h1>
              Hunt mature bucks
              <br />
              without burning
              <br />
              your best spots.
            </h1>
            <p>
              We study how deer use your land and how you hunt it. Then we show
              you where to hunt, how to get in and out, and which projects
              deserve your time and money.
            </p>
            <CTA />
          </div>
        </div>
      </section>
      <section className="wrap field-example" id="field-example" aria-labelledby="field-example-title">
        <div className="field-example-copy">
          <span className="tag">Illustrated field example</span>
          <h2 id="field-example-title">He’s moving in daylight. Can you hunt him here?</h2>
          <p>
            A trail camera catches him on the trail to the food plot. As last
            light approaches, a wind check shows falling thermals carrying scent
            from the hollow stand across the buck’s trail.
          </p>
        </div>
        <MapView />
        <div className="field-call">
          <h3>The call</h3>
          <p>
            At the higher setup, the light west wind carries scent east, clear
            of his route. We’d hunt it only if that wind holds through the walk
            in, the sit, and the walk out.
          </p>
          <p className="field-rest">
            For this stand, we’d leave at least two full days between sits to
            protect that daylight pattern.
          </p>
        </div>
        <div className="field-actions">
          <CTA />
          <a href="/property-strategy#stand-card">
            See the stand card
          </a>
        </div>
      </section>
      <section className="dark">
        <div className="wrap pair">
          <div>
            <span className="tag">The whole property</span>
            <h2>Which decisions affect your next hunt?</h2>
            <p>
              What happens on the other side of your boundary matters, too. We
              start with your goals, the surrounding ground and the places deer
              can use without being disturbed.
            </p>
          </div>
          <ol>
            {[
              "Protect the places deer feel secure.",
              "Plan the walk in and the walk out.",
              "Use native food and plantings to shape where deer feed.",
              "Work with the routes deer already travel.",
              "Limit disturbance and give stands time to rest.",
            ].map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap pair">
        <img
          loading="lazy"
          className="photo"
          alt="Field work at the edge of a planting"
          src="/images/implementation.jpg"
        />
        <div>
          <span className="tag">What you take home</span>
          <h2>One plan everyone on your land can use.</h2>
          <p>
            The Blueprint for Giants® Property Strategy connects a property map,
            stand and wind guide, shared hunting log and prioritized projects.
            You’ll know what to change first, what to leave alone and what to
            watch as conditions change.
          </p>
          <a className="more" href="/property-strategy">
            Explore the Property Strategy →
          </a>
          <p>
            Based in western Pennsylvania, David Barrett and Kent Shick bring a
            landowner’s perspective and forestry experience to the same table.
          </p>
          <a className="more" href="/about">
            Meet David and Kent →
          </a>
        </div>
      </section>
      <End />
    </main>
  );
}
