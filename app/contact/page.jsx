import Inquiry from "./inquiry";
export const metadata = {
  title: "Discuss My Property | Whitetail Land Solutions",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  return <Inquiry preview={process.env.VERCEL_ENV !== "production"} />;
}
