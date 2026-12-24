import type { Metadata } from "next";
import { ThankYou } from "../../components/thank-you";

export const metadata: Metadata = {
  title: "Thank you – Ayush Mantra",
  description: "Your consultation request has been received. Our team will call you shortly.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <ThankYou />;
}
