import Inquiry from "../../contact/inquiry";
import { inquiryMode } from "../../api/inquiry/accept.mjs";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Buyer inquiry | WLS",
  alternates: { canonical: "/capture/buyer" },
};
export default function Buyer() {
  const mode = inquiryMode(process.env);
  return <Inquiry qualification={mode === "qualification"} buyer preview={mode === "preview"} />;
}
