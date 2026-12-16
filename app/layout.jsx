import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/lora/latin-700.css";
import "./style.css";
import { Nav, Metrics } from "./nav";
export const metadata = {
  metadataBase: new URL("https://www.whitetaillandsolutions.com"),
  title: "Whitetail Land Solutions | Blueprint for Giants® Property Strategy",
  description:
    "Plan where to hunt, how to get in and out and which habitat projects to prioritize with David Barrett and Kent Shick.",
  alternates: { canonical: "/" },
  openGraph: {
    images: ["/images/property.jpg"],
    siteName: "Whitetail Land Solutions",
  },
  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: process.env.VERCEL_ENV === "production",
  },
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Nav />
        <div id="content" tabIndex="-1">
          {children}
        </div>
        <footer>
          <div className="wrap">
            <div>
              <strong>Whitetail Land Solutions, LLC</strong>
              <p>NuMine, Pennsylvania</p>
            </div>
            <nav aria-label="Footer">
              <a href="/properties">Properties</a>
              <a href="/support">Support</a>
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </nav>
          </div>
        </footer>
        <Metrics />
      </body>
    </html>
  );
}
