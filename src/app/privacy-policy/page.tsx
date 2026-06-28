import type { Metadata } from "next";
import { hotel } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Amber Seaside collects, uses, and protects your information.",
};

const sections = [
  {
    title: "Information we collect",
    body: "When you make an enquiry or booking with Amber Seaside, we may collect your name, contact details, stay dates, and any preferences or requests you share with us.",
  },
  {
    title: "How we use your information",
    body: "We use this information to respond to enquiries, process reservations, coordinate transfers, and provide the services you request during your stay.",
  },
  {
    title: "Third-party booking",
    body: "Reservations made through our booking partner are subject to that provider's own privacy practices in addition to this policy.",
  },
  {
    title: "Data security",
    body: "We take reasonable measures to protect the information you share with us from unauthorised access, loss, or misuse.",
  },
  {
    title: "Contact us",
    body: `If you have questions about this policy or your information, please contact us at ${hotel.email} or ${hotel.phone}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-36 pb-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-12">
        <p className="label text-amber-600">Legal</p>
        <h1 className="font-display mt-6 text-4xl text-ink sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-ink-soft">Last updated June 2026</p>

        <div className="hairline mt-10 text-ink/30" />

        <div className="divide-y divide-ink/10">
          {sections.map((section) => (
            <div key={section.title} className="py-10">
              <h2 className="font-display text-xl text-ink">{section.title}</h2>
              <p className="mt-3 text-ink-soft leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
