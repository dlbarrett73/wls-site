import { Intro, End, MapView } from "../ui";
export const metadata = {
  title: "Blueprint for Giants® Property Strategy | Whitetail Land Solutions",
  description:
    "Explore a sample stand guide, property map and implementation checklist. See how WLS evaluates your ground and builds your hunting plan.",
  alternates: { canonical: "/property-strategy" },
};
export default function Strategy() {
  return (
    <main>
      <Intro
        tag="Whitetail Land Solutions"
        title="Blueprint for Giants® Property Strategy"
      >
        One consulting engagement for landowners who want more chances at mature
        bucks while protecting the quality of future hunts.
      </Intro>
      <section className="wrap field-example" id="example" aria-labelledby="stand-example-title">
        <div className="field-example-copy">
          <span className="tag">Illustrated field example</span>
          <h2 id="stand-example-title">How we’d hunt the higher setup</h2>
          <p>
            Verify the buck still passes the higher setup in daylight and check
            where a light west wind carries scent at last light.
          </p>
        </div>
        <MapView />
        <details className="stand-card" id="stand-card" open>
          <summary>Stand card · Higher setup</summary>
          <dl>
            <div>
              <dt>Season</dt>
              <dd>
                Early archery, while the trail camera shows daylight travel to
                this food plot.
              </dd>
            </div>
            <div>
              <dt>Time of day</dt>
              <dd>Evening only.</dd>
            </div>
            <div>
              <dt>Wind</dt>
              <dd>
                Light west wind carrying scent east, clear of the trail. Pass if
                it won’t hold through entry, the sit, and exit.
              </dd>
            </div>
            <div>
              <dt>Entry and exit</dt>
              <dd>Use the high-side route from parking both ways.</dd>
            </div>
            <div>
              <dt>Sit budget</dt>
              <dd>
                Four sits total across all seasons, with at least two full days
                off between sits.
              </dd>
            </div>
          </dl>
          <p className="stand-card-rule">
            If you bump deer on the way in or out, reassess the route before
            hunting it again.
          </p>
        </details>
      </section>
      <section className="tint">
        <div className="wrap pair">
          <div>
            <span className="tag">Sample implementation checklist</span>
            <h2>Before you move dirt</h2>
            <p>
              These rules belong to the illustrated property. Your
              recommendations depend on your ground, your hunting goals and the
              evidence we find.
            </p>
          </div>
          <ol>
            <li>
              Walk the high-side route. Check cover and observe where scent
              drifts as last light approaches.
            </li>
            <li>
              If the route works, mark it on the shared map and brief everyone
              who hunts the stand.
            </li>
            <li>
              Compare exit observations and daylight activity over time. Revisit
              the route if disturbance continues.
            </li>
          </ol>
        </div>
      </section>
      <section className="wrap pair">
        <div>
          <span className="tag">Working together</span>
          <h2>From the first conversation to your next season</h2>
        </div>
        <div>
          <h3>1. Talk through your goals</h3>
          <p>
            Tell us about the property, who hunts it and what you want to
            change. If it’s a fit, we’ll discuss scope, timing and a
            property-specific fee before you commit.
          </p>
          <h3>2. Read the property</h3>
          <p>
            We review maps, hunting history, observations and neighboring land
            use. A field evaluation as agreed helps us check assumptions about
            security, entry, exit, food and movement.
          </p>
          <h3>3. Build the strategy</h3>
          <p>
            We connect the diagnosis to a mapped design, stand and wind guide,
            stand cards, pressure rules and shared log. Every proposed project
            addresses a specific problem or opportunity.
          </p>
          <h3>4. Walk through the decisions</h3>
          <p>
            We review the map and implementation checklist with you. You’ll know
            where to begin, what to monitor and when to reconsider a decision.
          </p>
        </div>
      </section>
      <section className="wrap faq" id="implementation">
        <h2>Before you get started</h2>
        <details open>
          <summary>Who handles implementation?</summary>
          <p>
            You decide which projects to undertake, when and with whom. Physical
            work, contractor management and recurring stewardship require a
            separate written agreement if available.
          </p>
        </details>
        <details>
          <summary>How much does it cost?</summary>
          <p>
            Access, complexity, travel and the work involved vary by property.
            We provide a written scope and fee after discussing your needs.
          </p>
        </details>
        <details>
          <summary>Do I need trail camera data?</summary>
          <p>
            No. Share what you have. Your observations and experience can help
            us decide which assumptions need checking.
          </p>
        </details>
        <details>
          <summary>Can you guarantee a harvest?</summary>
          <p>
            No. We design for opportunities within the realistic potential of
            your property. Weather, neighboring activity and deer behavior can
            all change.
          </p>
        </details>
      </section>
      <End />
    </main>
  );
}
