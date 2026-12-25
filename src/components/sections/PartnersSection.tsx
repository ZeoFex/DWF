import { PARTNERS_DISCLAIMER } from "@/content";
import { PartnerLogo } from "@/components/cards/PartnerLogo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import type { Partner } from "@/types";

interface PartnersSectionProps {
  partners: Partner[];
  title?: string;
  description?: string;
  className?: string;
  showDisclaimer?: boolean;
}

export function PartnersSection({
  partners,
  title = "Our Partners & Supporters",
  description = "Schools, community organizations and companies help us reach more girls.",
  className,
  showDisclaimer = true,
}: PartnersSectionProps) {
  return (
    <section className={cn("py-16 sm:py-20", className)}>
      <Container>
        <SectionHeading
          title={title}
          description={description}
          align="center"
          className="mb-12"
        />

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {partners.map((partner) => (
            <li key={partner.id}>
              <PartnerLogo partner={partner} />
            </li>
          ))}
        </ul>

        {showDisclaimer && partners.some((p) => p.isPlaceholder) && (
          <p className="mt-8 text-center text-xs text-[#1E1E1E]/50">
            {PARTNERS_DISCLAIMER}
          </p>
        )}
      </Container>
    </section>
  );
}
