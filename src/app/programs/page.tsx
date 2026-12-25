import type { Metadata } from "next";
import {
  Container,
  CtaSection,
  PageHero,
  ProgramCard,
  SectionHeading,
} from "@/components";
import { images } from "@/content";
import { getPublicPrograms } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Dr. Wynette's Foundation programs in menstrual health, mental wellness and career development for girls across Ghana.",
};

export default async function ProgramsPage() {
  const programs = await getPublicPrograms();

  return (
    <>
      <PageHero
        title="Our Programs"
        description="Our programs cover physical health, emotional wellbeing and careers."
        backgroundImage={images.hero.programs}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Programs" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="What We Offer"
            description="Each program can stand alone, and they also work together."
            className="mb-12"
          />
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <li key={program.slug}>
                <ProgramCard program={program} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaSection
        title="Support Our Programs"
        description="Your donation pays for dignity kits, wellness circles, mentorship and skills workshops for girls."
      />
    </>
  );
}
