import { cache } from "react";
import {
  galleryAlbums as sampleAlbums,
  getFeaturedTestimonials,
  getPastEvents as getSamplePastEvents,
  getProgramBySlug as getSampleProgramBySlug,
  getUpcomingEvents as getSampleUpcomingEvents,
  images,
  impactData,
  navigation,
  partners as samplePartners,
  programs as samplePrograms,
  resources as sampleResources,
  siteConfig,
} from "@/content";
import type {
  Event,
  GalleryAlbum,
  NavItem,
  Partner,
  Program,
  Resource,
  SiteConfig,
  SocialLink,
  StatItem,
  SuccessStory,
  Testimonial,
} from "@/types";
import {
  getImpactStats,
  getPublishedEvents,
  getPublishedGalleryAlbums,
  getPublishedPartners,
  getPublishedPrograms,
  getPublishedResources,
  getPublishedSuccessStories,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/cms";
import {
  asEventCategory,
  asProgramIcon,
  asResourceTopic,
  asResourceType,
} from "@/lib/content-options";

/*
 * What the public pages show: entries from the admin, or the sample entries in
 * src/content while the admin has none. The first published entry in a section
 * replaces all of that section's samples.
 */

const SAMPLE_NOTE = "Sample figure";

function asSocialLinks(value: unknown): SocialLink[] {
  if (!Array.isArray(value)) return siteConfig.social;
  return value.flatMap((item) => {
    const row = (item ?? {}) as Record<string, unknown>;
    const known = siteConfig.social.find((s) => s.platform === row.platform);
    const platform =
      known?.platform ?? (row.platform === "tiktok" ? "tiktok" : null);
    if (!platform || typeof row.href !== "string" || !row.href) return [];
    const label =
      typeof row.label === "string" && row.label
        ? row.label
        : known?.label ?? "TikTok";
    return [{ platform, label, href: row.href }];
  });
}

export interface PublicSite extends SiteConfig {
  hero: { headline: string; supporting: string; imageUrl: string };
  about: { preview: string; imageUrl: string };
}

const DEFAULT_HERO = {
  headline:
    "Empowering Communities Through Health Education, Menstrual Dignity and Youth Development.",
  supporting: siteConfig.description,
  imageUrl: images.hero.home as string,
};

const DEFAULT_ABOUT = {
  preview:
    "Dr. Wynette's Foundation gives girls health education, emotional support and career guidance, and treats every girl with dignity.",
  imageUrl: images.hero.about as string,
};

export const getPublicSite = cache(async (): Promise<PublicSite> => {
  const s = await getSiteSettings();
  if (!s) return { ...siteConfig, hero: DEFAULT_HERO, about: DEFAULT_ABOUT };

  return {
    ...siteConfig,
    name: s.siteName,
    tagline: s.tagline,
    description: s.description,
    contact: {
      email: s.email,
      phone: s.phone,
      whatsapp: s.whatsapp,
      whatsappLink: s.whatsappLink,
      address: {
        line1: s.addressLine1,
        line2: s.addressLine2 ?? undefined,
        city: s.city,
        region: s.region,
        country: s.country,
      },
      hours: {
        weekdays: s.hoursWeekdays,
        saturday: s.hoursSaturday ?? undefined,
        sunday: s.hoursSunday ?? undefined,
        note: s.hoursNote ?? undefined,
      },
    },
    social: asSocialLinks(s.socialLinks),
    announcementBar: {
      ...siteConfig.announcementBar,
      text: s.announcementActive ? s.announcementText ?? "" : "",
      href: s.announcementHref || undefined,
    },
    hero: {
      headline: s.heroHeadline || DEFAULT_HERO.headline,
      supporting: s.heroSupporting || s.description,
      imageUrl: s.heroImageUrl || DEFAULT_HERO.imageUrl,
    },
    about: {
      preview: s.aboutPreview || DEFAULT_ABOUT.preview,
      imageUrl: s.aboutImageUrl || DEFAULT_ABOUT.imageUrl,
    },
  };
});

const getAdminTestimonials = cache(async (): Promise<Testimonial[]> =>
  (await getPublishedTestimonials()).map((t) => ({
    id: t.id,
    quote: t.quote,
    author: t.author,
    role: t.role,
    organization: t.organization ?? undefined,
    imageUrl: t.imageUrl ?? undefined,
    programSlug: t.programSlug ?? undefined,
    isIllustrative: false,
  }))
);

export async function getPublicTestimonials(limit = 6): Promise<Testimonial[]> {
  const items = await getAdminTestimonials();
  return items.length > 0
    ? items.slice(0, limit)
    : getFeaturedTestimonials(limit);
}

export const getPublicPrograms = cache(async (): Promise<Program[]> => {
  const [items, testimonials] = await Promise.all([
    getPublishedPrograms(),
    getAdminTestimonials(),
  ]);
  const withTestimonials = (program: Program): Program =>
    testimonials.length === 0
      ? program
      : {
          ...program,
          testimonials: testimonials.filter(
            (t) => t.programSlug === program.slug
          ),
        };
  if (items.length === 0) return samplePrograms.map(withTestimonials);

  return items.map((p) => {
    const sample = getSampleProgramBySlug(p.slug);
    const stats = Array.isArray(p.stats)
      ? (p.stats as unknown[]).flatMap((item) => {
          const row = (item ?? {}) as Record<string, unknown>;
          if (typeof row.label !== "string" || row.value == null) return [];
          return [
            {
              label: row.label,
              value: String(row.value),
              isIllustrative: true,
            },
          ];
        })
      : [];
    return withTestimonials({
      slug: p.slug,
      title: p.title,
      shortDescription: p.shortDescription,
      intro: p.intro,
      problem: p.problem,
      activities: p.activities,
      beneficiaries: p.beneficiaries,
      approach: p.approach,
      stats,
      relatedProjectSlugs: sample?.relatedProjectSlugs ?? [],
      galleryImageUrls:
        p.galleryUrls.length > 0
          ? p.galleryUrls
          : sample?.galleryImageUrls ?? [],
      resources: sample?.resources ?? [],
      testimonials: sample?.testimonials ?? [],
      heroImageUrl:
        p.heroImageUrl || sample?.heroImageUrl || images.hero.programs,
      icon: asProgramIcon(p.icon),
      isIllustrative: true,
    });
  });
});

export async function getPublicProgramBySlug(
  slug: string
): Promise<Program | undefined> {
  return (await getPublicPrograms()).find((program) => program.slug === slug);
}

/** The menu, with the programs that are published now. */
export async function getPublicNavigation(): Promise<NavItem[]> {
  const programs = await getPublicPrograms();
  return navigation.map((item) => {
    if (item.href !== "/programs") return item;
    return {
      ...item,
      children: programs.map((program) => {
        const href = `/programs/${program.slug}`;
        const renamed =
          getSampleProgramBySlug(program.slug)?.title !== program.title;
        const short = item.children?.find((child) => child.href === href);
        return {
          href,
          label: short && !renamed ? short.label : program.title,
        };
      }),
    };
  });
}

/** Ghana is on GMT all year, so event times are shown in Accra time. */
function accraDate(date: Date): string {
  return date.toLocaleDateString("en-CA", { timeZone: "Africa/Accra" });
}

function accraTime(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    timeZone: "Africa/Accra",
    hour: "numeric",
    minute: "2-digit",
  });
}

export async function getPublicEvents(now = new Date()): Promise<{
  upcoming: Event[];
  past: Event[];
  isSample: boolean;
}> {
  const items = await getPublishedEvents();
  if (items.length === 0) {
    return {
      upcoming: getSampleUpcomingEvents(),
      past: getSamplePastEvents(),
      isSample: true,
    };
  }

  const events = items.map((e): Event => {
    // With no end time, an event counts as past from the day after it starts.
    const over = e.endsAt
      ? e.endsAt < now
      : accraDate(e.startsAt) < accraDate(now);
    return {
      id: e.id,
      slug: e.slug,
      title: e.title,
      category: asEventCategory(e.category),
      date: accraDate(e.startsAt),
      time: e.endsAt
        ? `${accraTime(e.startsAt)} – ${accraTime(e.endsAt)}`
        : accraTime(e.startsAt),
      location: e.location,
      description: e.description,
      registrationRequired: e.registrationRequired,
      imageUrl: e.imageUrl || images.gallery.events,
      galleryImageUrls: e.galleryUrls,
      isPast: e.isPast || over,
      isIllustrative: false,
    };
  });
  return {
    upcoming: events.filter((e) => !e.isPast),
    past: events.filter((e) => e.isPast).reverse(),
    isSample: false,
  };
}

export async function getPublicResources(): Promise<Resource[]> {
  const items = await getPublishedResources();
  if (items.length === 0) return sampleResources;
  return items.map((r) => ({
    id: r.id,
    slug: r.slug,
    title: r.title,
    description: r.description,
    type: asResourceType(r.format),
    topic: asResourceTopic(r.topic),
    href: r.externalUrl || r.fileUrl || "",
    imageUrl: r.imageUrl ?? undefined,
    publishedAt: r.createdAt.toISOString().slice(0, 10),
    isIllustrative: false,
  }));
}

export async function getPublicGalleryAlbums(): Promise<{
  albums: GalleryAlbum[];
  isSample: boolean;
}> {
  const albums = (await getPublishedGalleryAlbums())
    .map((album) => ({
      slug: album.slug,
      title: album.title,
      description: album.description ?? "",
      images: album.items
        .filter((item) => item.mediaType === "IMAGE")
        .map((item) => ({
          url: item.url,
          alt: item.alt || item.caption || album.title,
          caption: item.caption ?? "",
        })),
      coverImageUrl: album.coverUrl ?? "",
    }))
    .filter((album) => album.images.length > 0)
    .map((album) => ({
      ...album,
      coverImageUrl: album.coverImageUrl || album.images[0].url,
    }));
  return albums.length > 0
    ? { albums, isSample: false }
    : { albums: sampleAlbums, isSample: true };
}

export async function getPublicPartners(): Promise<Partner[]> {
  const items = await getPublishedPartners();
  if (items.length === 0) return samplePartners;
  return items.map((p) => ({
    id: p.id,
    name: p.name,
    logoUrl: p.logoUrl || images.placeholders.partnerLogo(p.name),
    website: p.websiteUrl ?? undefined,
    description: p.description ?? "",
    isPlaceholder: false,
  }));
}

export async function getPublicStatistics(): Promise<StatItem[]> {
  const items = await getImpactStats();
  if (items.length === 0) return impactData.statistics;
  return items.map((s) => {
    // A figure still equal to the one the site was set up with is a sample.
    const isSample = impactData.statistics.some(
      (sample) => sample.label === s.label && sample.value === s.value
    );
    return {
      label: s.label,
      value: s.value,
      prefix: s.prefix ?? undefined,
      suffix: s.suffix ?? undefined,
      note: s.note || (isSample ? SAMPLE_NOTE : undefined),
      isIllustrative: isSample,
    };
  });
}

/** The line under the figures, or null when none of them is a sample. */
export function getStatisticsDisclaimer(
  stats: StatItem[],
  allSampleText: string
): string | null {
  if (stats.every((stat) => stat.isIllustrative)) return allSampleText;
  if (stats.some((stat) => stat.isIllustrative)) {
    return `Figures marked "${SAMPLE_NOTE}" have not been verified yet.`;
  }
  return null;
}

export async function getPublicSuccessStories(): Promise<SuccessStory[]> {
  const items = await getPublishedSuccessStories();
  if (items.length === 0) return impactData.successStories;
  return items.map((s) => ({
    id: s.id,
    title: s.title,
    summary: s.summary,
    quote: s.quote ?? undefined,
    href: s.href ?? undefined,
    imageUrl: s.imageUrl || images.hero.impact,
    isIllustrative: false,
  }));
}
