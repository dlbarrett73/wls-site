import { CTA, End, MapView } from "../ui";
import "./strategy.css";

export const metadata = {
  title: "Blueprint for Giants® Property Strategy | Whitetail Land Solutions",
  description:
    "See what’s limiting your mature-buck opportunities. Get a mapped hunting plan and a prioritized list of improvements for your property.",
  alternates: { canonical: "/property-strategy" },
};

const checklistExcerpt = "/images/property-strategy-checklist-excerpt.webp";

export default function Strategy() {
  return (
    <main>
      <section className="dark strategy-intro">
        <div className="wrap strategy-split">
          <div>
            <span className="tag">Blueprint for Giants® Property Strategy</span>
            <h1>Know what’s holding your property back and what to do first.</h1>
            <p className="strategy-lead">
              We study how deer use your land and how your access, habitat, and
              hunting pressure affect daylight opportunities. You get a mapped
              plan for where and when to hunt, what to protect, and which
              improvements are worth doing first.
            </p>
            <div className="strategy-actions">
              <CTA />
              <a href="#what-you-get">See what you get</a>
            </div>
          </div>
          <div className="strategy-fit">
            <h2>Sound familiar?</h2>
            <ul>
              <li>You have mature bucks on camera, mostly after dark.</li>
              <li>You can get to a good stand but struggle to leave it cleanly.</li>
              <li>You’re ready to improve the property and want to spend on the work that matters most.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap strategy-section" id="what-you-get" aria-labelledby="deliverables-title">
        <h2 id="deliverables-title">What you get</h2>
        <p className="strategy-lead">
          One consulting engagement gives you a written strategy, linked maps,
          and a walkthrough so everyone who hunts or works on the property
          knows how to use the plan.
        </p>
        <div className="strategy-deliverables-layout">
          <div className="strategy-deliverables">
            <div>
              <h3>Property diagnosis</h3>
              <p>Understand what’s limiting daylight opportunities, where surrounding land comes into play, and which parts of your property are already working.</p>
            </div>
            <div>
              <h3>Maps and stand guides</h3>
              <p>See what to protect or improve on the planning map. Use the hunting map and stand cards to pick a setup, find parking, and check wind, season, entry, and exit.</p>
            </div>
            <div>
              <h3>Pressure rules and shared hunting log</h3>
              <p>Keep everyone on the same page about when a stand can be hunted, how often it can be used, and what to watch for in camera images and field observations.</p>
            </div>
            <div>
              <h3>Prioritized project checklist</h3>
              <p>See which work comes first, what needs to happen before each project, and how to tell when the work is done.</p>
            </div>
          </div>
          <figure className="strategy-excerpt" id="plan-excerpt">
            <figcaption>
              <span className="tag">Redacted plan excerpt</span>
              <h3>Implementation checklist</h3>
            </figcaption>
            <img
              src={checklistExcerpt}
              width="1512"
              height="537"
              alt="Two redacted checklist entries, before planting and each hunt. The text version follows."
              loading="lazy"
              decoding="async"
            />
            <a
              className="strategy-excerpt-link"
              href={checklistExcerpt}
              target="_blank"
              rel="noreferrer"
              aria-label="Enlarge excerpt (opens in a new tab)"
            >
              Enlarge excerpt
            </a>
            <details className="strategy-excerpt-text">
              <summary>Read excerpt as text</summary>
              <h4>Before planting</h4>
              <p><strong>Work and completion check.</strong> P-04 · Standing grain. Leave the last [distances and stand IDs redacted] unplanted. At harvest, leave grain standing in strips [strip IDs redacted].</p>
              <p><strong>Maintenance.</strong> Mark lanes with the grower. Check rotation, concealment and daylight feeding.</p>
              <h4>Each hunt</h4>
              <p><strong>Work and completion check.</strong> Check wind, pressure, evidence and access. Use a stand only when all four support it. Otherwise choose a lower-impact location or pass.</p>
              <p><strong>Maintenance.</strong> Log wind, route, sightings and disturbance. Record sits left and the earliest return date.</p>
            </details>
          </figure>
        </div>
      </section>

      <section className="wrap field-example strategy-example" id="example" aria-labelledby="stand-example-title">
        <div className="field-example-copy">
          <span className="tag">Illustrated field example</span>
          <h2 id="stand-example-title">How we’d hunt the higher setup</h2>
          <p>
            Verify the buck still passes the higher setup in daylight and check
            where a light west wind carries scent at last light.
          </p>
        </div>
        <div className="strategy-example-media">
          <MapView />
          <details className="strategy-field-check">
            <summary>How we’d check the route before hunting</summary>
            <ol>
              <li>Walk the high-side route. Check cover and observe where scent drifts as last light approaches.</li>
              <li>If the route works, mark it on the shared map and brief everyone who hunts the stand.</li>
              <li>Compare exit observations and daylight activity over time. Revisit the route if disturbance continues.</li>
            </ol>
          </details>
        </div>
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
      <section className="tint strategy-case" aria-labelledby="property-decision-title">
        <div className="wrap strategy-split">
          <div>
            <span className="tag">From a western Pennsylvania property strategy</span>
            <h2 id="property-decision-title">Before planting, protect the way out.</h2>
            <p>
              The fields already drew deer from the surrounding timber. At one
              plot, hunters needed a way out that stayed clear of the cover
              where deer pause before feeding. Enlarging the plot could expose
              more of that approach.
            </p>
          </div>
          <div className="strategy-case-call">
            <h3>What went in the plan</h3>
            <p>
              Keep the cover adjoining the plot. Turn the screen so it shields
              the access lane, and set back the grain planting to keep the lane
              open. Set that layout before planting.
            </p>
            <p className="strategy-case-reason">
              This gave the owner a specific access problem to solve before
              spending on the plot.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap strategy-section strategy-split strategy-process" aria-labelledby="process-title">
        <div>
          <h2 id="process-title">How we work with you</h2>
          <p>
            Kent Shick brings forestry and habitat design experience. David
            Barrett brings a landowner’s perspective on how a family will use
            the plan, from the first project to the next hunt.
          </p>
          <a className="more" href="/about">Meet David and Kent</a>
        </div>
        <ol className="strategy-steps">
          <li>
            <div>
              <h3>Talk through your goals</h3>
              <p>Tell us about your land, who uses it, and the decision you’re facing. If it’s a fit, we’ll discuss scope, timing, and fee before you commit.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Read the property</h3>
              <p>We review maps, hunting history, observations, and neighboring land use. The field evaluation in your agreed scope helps us check cover, food, deer travel, and hunter access on the ground.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Build the strategy</h3>
              <p>We connect the diagnosis to the maps, hunting instructions, and project priorities. Each proposed improvement addresses a specific problem or opportunity.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Walk through the decisions</h3>
              <p>We review the maps and checklist with you so you know where to start, what to monitor, and when to revisit a decision.</p>
            </div>
          </li>
        </ol>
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
          <summary>Where do you work?</summary>
          <p>We’re based in western Pennsylvania. Tell us your county and state and we’ll confirm whether we can visit your property when we discuss scope.</p>
        </details>
        <details>
          <summary>When should I reach out?</summary>
          <p>Reach out ahead of the hunting season or habitat work you’re planning. We’ll discuss when we can visit and deliver the strategy and put the agreed schedule in writing.</p>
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
