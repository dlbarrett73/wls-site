import Inquiry from "./inquiry";
import { inquiryMode } from "../api/inquiry/accept.mjs";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Discuss My Property | Whitetail Land Solutions",
  alternates: { canonical: "/contact" },
};
export default function Contact() {
  const mode = inquiryMode(process.env);
  return <Inquiry qualification={mode === "qualification"} preview={mode === "preview"} />;
}
