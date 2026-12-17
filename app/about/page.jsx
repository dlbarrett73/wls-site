import { Intro, End } from "../ui";
export const metadata = {
  title: "David Barrett and Kent Shick | Whitetail Land Solutions",
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <main>
      <Intro
        tag="About WLS / NuMine, Pennsylvania"
        title="Ground worth passing down."
      >
        When several generations hunt one property, a decision made on Friday
        can change someone else’s hunt on Saturday. We help families make those
        decisions together.
      </Intro>
      <section className="wrap pair">
        <div>
          <img
            className="portrait"
            src="/images/team-david.jpg"
            alt="David Barrett in the woods"
          />
          <span className="tag">Co-founder / CEO</span>
          <h2>David Barrett</h2>
          <p>
            David leads Whitetail Land Solutions and brings a landowner’s
            perspective to the work. His focus is a plan you can use with your
            family, from setting priorities for the year to deciding which stand
            to rest tonight.
          </p>
        </div>
        <div>
          <img
            className="portrait kent"
            src="/images/team-kent.jpg"
            alt="Kent Shick with a harvested whitetail"
          />
          <span className="tag">Co-founder / Forestry and habitat</span>
          <h2>Kent Shick</h2>
          <p>
            Kent is a consulting forester and habitat designer. He evaluates how
            timber, cover, terrain and human activity fit together, then
            translates what he sees on the ground into practical
            recommendations.
          </p>
        </div>
      </section>
      <section className="wrap faq">
        <h2>Our standard for every project</h2>
        <p>
          What problem does it solve? What opportunity does it create? If we
          can’t answer either question, the project doesn’t belong on your list.
          Protecting a quiet hillside can matter more than planting another
          acre.
        </p>
      </section>
      <End />
    </main>
  );
}
