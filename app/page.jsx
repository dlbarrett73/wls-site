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
              without wearing out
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
      <section className="wrap pair field">
        <div>
          <span className="tag">Field example / Illustrative property</span>
          <h2>A mature buck shows up only after dark. Now what?</h2>
          <p>
            Before planting another food plot, we’d look at what happens when
            you leave the stand.
          </p>
        </div>
        <MapView />
        <div>
          <p>
            If the walk out pushes deer off the field, we’d check the outer
            route for cover, wind and disturbance. If it works, change the exit
            first. Then compare daylight activity before committing to more
            habitat work.
          </p>
          <a className="more" href="/property-strategy#example">
            Follow the decision into the stand guide →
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
