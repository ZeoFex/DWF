import type {
  EventCategory,
  Program,
  ResourceTopic,
  ResourceType,
} from "@/types";

/** Choices shared by the admin forms and the public pages. */
export const eventCategories: { value: EventCategory; label: string }[] = [
  { value: "workshop", label: "Workshop" },
  { value: "outreach", label: "Outreach" },
  { value: "fundraiser", label: "Fundraiser" },
  { value: "training", label: "Training" },
  { value: "community", label: "Community" },
];

export const resourceTypes: { value: ResourceType; label: string }[] = [
  { value: "article", label: "Article" },
  { value: "pdf", label: "PDF" },
  { value: "video", label: "Video" },
  { value: "infographic", label: "Infographic" },
  { value: "faq", label: "FAQ" },
];

export const resourceTopics: { value: ResourceTopic; label: string }[] = [
  { value: "general", label: "General" },
  { value: "menstrual-health", label: "Menstrual health" },
  { value: "mental-health", label: "Mental health" },
  { value: "career-development", label: "Career development" },
];

export const programIcons: { value: Program["icon"]; label: string }[] = [
  { value: "heart", label: "Heart" },
  { value: "brain", label: "Brain" },
  { value: "briefcase", label: "Briefcase" },
];

/** Matches a stored value to a choice, so "Mental Health" finds "mental-health". */
function match<T extends string>(
  options: { value: T }[],
  stored: string | null | undefined,
  fallback: T
): T {
  const key = (stored ?? "").trim().toLowerCase().replace(/[\s_]+/g, "-");
  return options.find((option) => option.value === key)?.value ?? fallback;
}

export const asEventCategory = (value?: string | null) =>
  match(eventCategories, value, "community");
export const asResourceType = (value?: string | null) =>
  match(resourceTypes, value, "article");
export const asResourceTopic = (value?: string | null) =>
  match(resourceTopics, value, "general");
export const asProgramIcon = (value?: string | null) =>
  match(programIcons, value, "heart");
