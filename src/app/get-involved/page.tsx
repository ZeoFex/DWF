import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  HandHeart,
  Heart,
  Users,
} from "lucide-react";
import {
  Button,
  Container,
  CtaSection,
  PageHero,
  SectionHeading,
} from "@/components";
import { images } from "@/content";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Volunteer with Dr. Wynette's Foundation, partner with us, donate to our campaigns or sponsor a girl.",
};

const participationOptions = [
  {
    title: "Volunteer",
    description:
      "Join our volunteers and help with workshops, kit assembly, mentorship, and community outreach across Ghana.",
    href: "/volunteer",
    icon: HandHeart,
    cta: "Apply to Volunteer",
    variant: "primary" as const,
  },
  {
    title: "Partner With Us",
    description:
      "Schools, businesses, and community organizations can partner with us through sponsorships, in-kind donations, and program collaborations.",
    href: "/partner",
    icon: Building2,
    cta: "Start a Partnership",
    variant: "secondary" as const,
  },
  {
    title: "Donate",
    description:
      "Your money pays for dignity kits, wellness programs, mentorship and career workshops for girls.",
    href: "/donate",
    icon: Heart,
    cta: "Make a Donation",
    variant: "coral" as const,
  },
];

const sponsorOptions = [
  {
    title: "Sponsor a Girl",
    description:
      "Support one girl for a full program year with health kits, mentorship sessions and workshops at school.",
    href: "/donate",
    icon: Users,
    cta: "Sponsor a Girl",
  },
  {
    title: "Corporate Sponsorship",
    description:
      "Your organization can sponsor a campaign, send employees to volunteer or set up a branded partnership with us.",
    href: "/partner",
    icon: Building2,
    cta: "Explore Corporate Options",
  },
  {
    title: "Fund an Outreach Event",
    description:
      "Sponsor a community health fair, pad drive, or wellness workshop in an underserved neighborhood.",
    href: "/donate",
    icon: HandHeart,
    cta: "Fund an Event",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        title="Get Involved"
        description="Give your time, partner with us or donate, and help us reach more girls."
        backgroundImage={images.gallery.volunteerActivities}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Ways to Participate"
            title="Choose How You'd Like to Help"
            description="You can help with an hour a week, or with money and supplies."
            align="center"
            className="mb-12"
          />
          <ul className="grid gap-8 md:grid-cols-3">
            {participationOptions.map((option) => {
              const Icon = option.icon;
              return (
                <li
                  key={option.title}
                  className="flex flex-col rounded-2xl border border-[#46A0DC]/10 bg-white p-8 shadow-sm"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#46A0DC]/10 text-[#46A0DC]">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-[#1E1E1E]">
                    {option.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#1E1E1E]/70">
                    {option.description}
                  </p>
                  <Button
                    href={option.href}
                    variant={option.variant}
                    className="mt-6"
                  >
                    {option.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-[#F5FAFE] py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Sponsorship Opportunities"
            title="Choose What You Sponsor"
            description="Sponsor a girl, fund an outreach event, or explore corporate partnership options."
            align="center"
            className="mb-12"
          />
          <ul className="grid gap-8 md:grid-cols-3">
            {sponsorOptions.map((option) => {
              const Icon = option.icon;
              return (
                <li
                  key={option.title}
                  className="rounded-2xl bg-white p-8 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#782882]/10 text-[#782882]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-[#1E1E1E]">
                    {option.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1E1E1E]/70">
                    {option.description}
                  </p>
                  <Link
                    href={option.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#46A0DC] hover:text-[#2E86C1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#46A0DC] focus-visible:ring-offset-2 rounded"
                  >
                    {option.cta}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
