import Inquiry from "../../contact/inquiry";
export const metadata = {
  title: "Buyer inquiry | WLS",
  alternates: { canonical: "/capture/buyer" },
};
export default function Buyer() {
  return <Inquiry buyer preview={process.env.VERCEL_ENV !== "production"} />;
}
