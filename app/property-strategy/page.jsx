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
      <section className="wrap pair field" id="example">
        <div>
          <span className="tag">Inside the plan / Fictional example</span>
          <h2>Would you hunt S-01 tonight?</h2>
          <p>
            You’ve got the right wind, but your son hunted the stand yesterday.
            Check the shared log before you head out.
          </p>
        </div>
        <MapView />
        <div className="guide">
          <h3>S-01 · Field corner</h3>
          <dl>
            {[
              ["Wind from", "West or northwest"],
              ["Window", "Evening only"],
              ["Annual limit", "4 sits across all seasons"],
              ["Minimum rest", "2 full days"],
              ["Decision", "Rest this stand tonight"],
            ].map(([a, b]) => (
              <div key={a}>
                <dt>{a}</dt>
                <dd>{b}</dd>
              </div>
            ))}
          </dl>
          <details>
            <summary>Open the S-01 stand card</summary>
            <p>
              After the rest period, confirm the wind and check that deer are
              clear of the outer route. Follow the east edge in and out. If
              you’d disturb feeding deer, pass on this spot.
            </p>
            <strong>Shared log · Yesterday</strong>
            <p>
              Evening, west wind. Second sit this year. Deer on the plot at last
              light. Record how they reacted on exit.
            </p>
          </details>
        </div>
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
              Walk the proposed outer route outside hunting hours. Check
              visibility and cover.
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
