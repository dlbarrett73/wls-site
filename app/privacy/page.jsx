// app/privacy/page.tsx
import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy — Whitetail Land Solutions",
  description:
    "How Whitetail Land Solutions collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <main className="wrap legal">
      {/* Hero */}
      <section>
        <p>LEGAL</p>
        <h1>Privacy Policy</h1>
        <p>Last updated: September 19, 2025</p>
      </section>

      {/* Body */}
      <section>
        <div>
          <p>
            Whitetail Land Solutions (“we,” “us,” or “our”) respects your
            privacy. This Privacy Policy explains what information we collect,
            how we use it, and the choices you have. By using our website and
            services (the “Services”), you agree to this Policy.
          </p>

          <div>
            <h2>Information We Collect</h2>
            <ul>
              <li>
                <span>Information you provide</span>: name, email, phone,
                acreage, county, goals, timeline, and messages you submit via
                forms.
              </li>
              <li>
                <span>Automatic data</span>: device and browser information, IP
                address, pages viewed, and general analytics events.
              </li>
              <li>
                <span>Cookies</span>: small files used to remember preferences
                and improve the site. You can typically disable cookies in your
                browser settings.
              </li>
            </ul>
          </div>

          <div>
            <h2>How We Use Information</h2>
            <ul>
              <li>Provide, operate, and improve our Services and website.</li>
              <li>
                Respond to inquiries and schedule consultations or strategy
                calls.
              </li>
              <li>
                Send administrative messages and, if you opt in, marketing
                communications (you can opt out anytime).
              </li>
              <li>
                Analyze usage to maintain security, performance, and
                reliability.
              </li>
            </ul>
          </div>

          <div>
            <h2>Sharing of Information</h2>
            <p>
              We do not sell your personal information. We may share it with:
            </p>
            <ul>
              <li>
                <span>Service providers</span> who help us run the website,
                analytics, communications, or forms.
              </li>
              <li>
                <span>Legal/Compliance</span> if required by law, to protect
                rights, or to respond to lawful requests.
              </li>
              <li>
                <span>Business transfers</span> in the event of a merger,
                acquisition, or similar transaction.
              </li>
            </ul>
          </div>

          <div>
            <h2>Data Retention</h2>
            <p>
              We keep personal information only as long as needed for the
              purposes above, unless a longer period is required by law or for
              legitimate business needs (e.g., records, security).
            </p>
          </div>

          <div>
            <h2>Your Choices & Rights</h2>
            <ul>
              <li>
                Opt out of marketing communications by using the “unsubscribe”
                link in our emails or contacting us.
              </li>
              <li>
                Disable cookies in your browser settings (site functionality may
                be affected).
              </li>
              <li>
                Request access, correction, deletion, or restriction of your
                personal information, as applicable under your local laws.
              </li>
            </ul>
          </div>

          <div>
            <h2>Security</h2>
            <p>
              We use reasonable administrative, technical, and physical
              safeguards to protect personal information. However, no method of
              transmission or storage is completely secure.
            </p>
          </div>

          <div>
            <h2>Children’s Privacy</h2>
            <p>
              Our Services are not directed to children under 13, and we do not
              knowingly collect personal information from children.
            </p>
          </div>

          <div>
            <h2>International Users</h2>
            <p>
              If you access our Services from outside the United States, you
              understand your information may be processed in the U.S. where
              laws may differ from those in your country.
            </p>
          </div>

          <div>
            <h2>Changes to This Policy</h2>
            <p>
              We may update this Policy from time to time. The “Last updated”
              date above reflects the most recent changes. Material changes will
              be posted on this page.
            </p>
          </div>

          <div>
            <h2>Contact Us</h2>
            <p>
              Questions or requests? Email{" "}
              <a href="mailto:info@whitetaillandsolutions.com">
                info@whitetaillandsolutions.com
              </a>{" "}
              or write to:
            </p>
            <address>
              Whitetail Land Solutions, LLC
              <br />
              PO Box 167
              <br />
              NuMine, PA 16244
              <br />
              United States
            </address>
          </div>

          <div>
            <Link href="/">Back to Home</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
