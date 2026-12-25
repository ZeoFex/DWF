import type { Metadata } from "next";
import { Building2, Handshake, School } from "lucide-react";
import {
  Container,
  CtaSection,
  PageHero,
  PartnersSection,
  PartnerForm,
  SectionHeading,
} from "@/components";
import { images } from "@/content";
import { getPublicPartners } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Partner With Us",
  description:
    "Partner with Dr. Wynette's Foundation in Ghana through corporate sponsorship, school partnerships, in-kind donations or community work.",
};

const partnershipTypes = [
  {
    icon: Building2,
    title: "Corporate Sponsorship",
    description:
      "Sponsor a campaign, send employees to volunteer or work with us on a CSR project.",
  },
  {
    icon: School,
    title: "School Partnerships",
    description:
      "Bring menstrual health, wellness, and career programs to your students. We plan the sessions with you and provide trained facilitators.",
  },
  {
    icon: Handshake,
    title: "Community Collaborations",
    description:
      "NGOs, faith organizations, and community groups can co-host outreach events, pad drives, and parent dialogues.",
  },
];

export default async function PartnerPage() {
  const partners = await getPublicPartners();

  return (
    <>
      <PageHero
        title="Partner With Us"
        description="Help us reach more girls with health, wellness and career support."
        backgroundImage={images.gallery.communityOutreach}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Partner" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="Partnership Opportunities"
            description="We work with businesses, schools, NGOs and community leaders who want to support girls."
            align="center"
            className="mb-12"
          />
          <ul className="grid gap-8 md:grid-cols-3">
            {partnershipTypes.map((type) => {
              const Icon = type.icon;
              return (
                <li
                  key={type.title}
                  className="rounded-2xl border border-[#46A0DC]/10 bg-white p-6 text-center shadow-sm"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#782882]/10 text-[#782882]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#1E1E1E]">
                    {type.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1E1E1E]/70">
                    {type.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-[#F5FAFE] py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <SectionHeading
                title="Send an Inquiry"
                description="Tell us about your organization and how you'd like to partner. Our team will review your inquiry and respond within 5 business days."
              />
            </div>
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
                <PartnerForm />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PartnersSection partners={partners} />
      <CtaSection />
    </>
  );
}
