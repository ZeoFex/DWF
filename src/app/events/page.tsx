import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { EventsPageContent } from "@/components/events/EventsPageContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { images } from "@/content/images";
import { getPublicEvents } from "@/lib/public-content";
import { getEventSchema } from "@/lib/seo-schemas";
import { getSiteUrl } from "@/lib/site-url";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Events",
  description:
    "See upcoming workshops, fundraisers, outreach days, and community events hosted by Dr. Wynette's Foundation across Greater Accra, Ghana.",
  openGraph: {
    title: "Events | Dr. Wynette's Foundation",
    description:
      "Register for foundation workshops, galas, volunteer orientations, and community outreach days.",
    url: `${siteUrl}/events`,
    images: [{ url: images.gallery.events, width: 1200, height: 630 }],
  },
  alternates: {
    canonical: `${siteUrl}/events`,
  },
};

export default async function EventsPage() {
  const { upcoming, past, isSample } = await getPublicEvents();
  const eventSchemas = upcoming.map((event) =>
    getEventSchema(event, `${siteUrl}/events#${event.slug}`),
  );

  return (
    <>
      <JsonLd data={eventSchemas} />
      <PageHero
        title="Events"
        description={`Workshops, fundraisers, volunteer orientations and outreach days.${isSample ? " The events listed here are samples until we confirm them." : ""}`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Events" }]}
        backgroundImage={images.gallery.events}
      />
      <EventsPageContent upcoming={upcoming} past={past} isSample={isSample} />
    </>
  );
}
