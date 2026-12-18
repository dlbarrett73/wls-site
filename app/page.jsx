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
            <li>
              <span>
                <strong>Protect secure cover.</strong>{" "}
                Give mature bucks places to bed and move in daylight without
                being disturbed.
              </span>
            </li>
            <li>
              <span>
                <strong>Get in and out clean.</strong>{" "}
                Plan routes for the right winds so deer are less likely to see,
                hear, or smell you on the way to and from the stand.
              </span>
            </li>
            <li>
              <span>
                <strong>Put food where it helps.</strong>{" "}
                Use existing food and new plantings to help keep deer on your
                land and influence how they travel from cover.
              </span>
            </li>
            <li>
              <span>
                <strong>Set up where daylight travel gives you a chance.</strong>{" "}
                Use terrain, cover, and existing trails to find where a buck is
                likely to pass within range.
              </span>
            </li>
            <li>
              <span>
                <strong>Know when to hunt and when to stay out.</strong>{" "}
                Set limits for each stand, give it time to rest, and adjust when
                cameras or sightings show the pattern changing.
              </span>
            </li>
          </ol>
        </div>
      </section>
      <section className="wrap home-deliverables" aria-labelledby="home-deliverables-title">
        <div className="pair">
          <div>
            <span className="tag">What you take home</span>
            <h2 id="home-deliverables-title">Know where to hunt and what to improve first.</h2>
            <ul>
              <li>
                <strong>Maps and stand cards.</strong>{" "}
                Choose a stand that fits the wind, time of day, phase of the
                season, and pressure rules.
              </li>
              <li>
                <strong>Pressure rules and a shared hunting log.</strong>{" "}
                Know how often to hunt a stand and when it’s ready to hunt again.
              </li>
              <li>
                <strong>A project checklist in priority order.</strong>{" "}
                See what to change first and what to leave alone.
              </li>
            </ul>
            <a className="more" href="/property-strategy">
              Explore the Property Strategy →
            </a>
          </div>
          <figure className="home-plan-excerpt">
            <figcaption>
              <span className="tag">Redacted client plan excerpt</span>
              <h3>Implementation checklist</h3>
            </figcaption>
            <img
              src="/images/property-strategy-checklist-excerpt.webp"
              width="1512"
              height="537"
              loading="lazy"
              decoding="async"
              alt="Checklist entries for before planting and before each hunt, with private details redacted."
            />
            <p>See what the plan asks you to check before planting and before each hunt.</p>
            <a className="more" href="/property-strategy#plan-excerpt">
              Read the redacted excerpt →
            </a>
          </figure>
        </div>
        <div className="home-team">
          <h3>Who builds your plan</h3>
          <p>
            <strong>Kent Shick</strong> has worked in habitat management and
            consulting since 2011. A Penn State graduate, he studied forestry
            and wildlife management and helped pioneer studies at the
            university’s Deer Lab. He harvested a target buck on his third sit
            in each of three consecutive seasons.
          </p>
          <p>
            <strong>David Barrett</strong> brings the perspective of a landowner
            who hunts with his family and wants to pass that tradition on to the
            next generation. He helps families agree on what to protect, what
            to improve, and how to hunt the property together.
          </p>
          <a className="more" href="/about">
            Meet David and Kent →
          </a>
        </div>
      </section>
      <End>
        Tell us about your land and the decision you’re facing. If it’s a fit,
        we’ll talk through your goals, scope, and cost before you commit.
      </End>
    </main>
  );
}
