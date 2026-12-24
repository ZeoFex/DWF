import { images } from "@/content/images";
import type { TeamMember } from "@/types";

/**
 * Team member profiles — illustrative public-facing bios.
 * Sensitive private details are not included. Replace with verified information before launch.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "founder",
    name: "Dr. Wynette Mensah",
    role: "Founder & Executive Director",
    bio:
      "Dr. Wynette Mensah founded Dr. Wynette's Foundation after working in health education and community service. She had seen how menstrual stigma and a lack of mentors affect girls' education in Ghana, and she set up the foundation to work on health, wellness and careers together. Dr. Mensah holds advanced qualifications in health sciences and has spent over a decade working with schools, community organizations, and youth groups across Greater Accra. Under her leadership, the foundation has grown from a small local project into an organization with several programs, working with schools and volunteers across the region. (Sample bio. Details are still to be confirmed by the foundation.)",
    imageUrl: images.team.founder,
    email: "wynette.mensah@drwynettesfoundation.org",
    linkedin: "https://linkedin.com/in/wynette-mensah",
    isFounder: true,
    isIllustrative: true,
  },
  {
    id: "programs-director",
    name: "Grace Adomako",
    role: "Director of Programs",
    bio:
      "Grace oversees the design and delivery of all foundation programs. With a background in social work and youth development, she coordinates school partnerships, volunteer training, and program evaluation. (Sample bio.)",
    imageUrl: images.team.members[0],
    email: "grace.adomako@drwynettesfoundation.org",
    isIllustrative: true,
  },
  {
    id: "operations-manager",
    name: "Samuel Osei",
    role: "Operations Manager",
    bio:
      "Samuel manages day-to-day foundation operations including logistics, supply chain for dignity kits, event coordination, and volunteer scheduling. He keeps outreach teams equipped and on schedule. (Sample bio.)",
    imageUrl: images.team.members[1],
    email: "samuel.osei@drwynettesfoundation.org",
    isIllustrative: true,
  },
  {
    id: "communications-lead",
    name: "Akosua Frimpong",
    role: "Communications & Outreach Lead",
    bio:
      "Akosua runs the foundation's communications, social media and community engagement. She works with program teams to share girls' stories responsibly and manages media partnerships. (Sample bio.)",
    imageUrl: images.team.members[2],
    email: "akosua.frimpong@drwynettesfoundation.org",
    isIllustrative: true,
  },
  {
    id: "mental-health-coordinator",
    name: "Dr. Esi Hammond",
    role: "Mental Health Program Coordinator",
    bio:
      "Dr. Hammond is a licensed counselor who designs and supervises the foundation's wellness circles and counseling referral network. She trains volunteer facilitators to work with trauma and checks that all mental health sessions meet professional ethical standards. (Sample bio.)",
    imageUrl: images.team.members[3],
    email: "esi.hammond@drwynettesfoundation.org",
    isIllustrative: true,
  },
  {
    id: "volunteer-coordinator",
    name: "Kwame Ansah",
    role: "Volunteer Coordinator",
    bio:
      "Kwame recruits, trains, and supports the foundation's volunteers, including workshop facilitators and mentors. He keeps the volunteer database and makes sure every volunteer gets orientation and support. (Sample bio.)",
    imageUrl: images.team.members[4],
    email: "kwame.ansah@drwynettesfoundation.org",
    isIllustrative: true,
  },
];

/** Retrieve the founder team member. */
export function getFounder(): TeamMember | undefined {
  return teamMembers.find((member) => member.isFounder);
}

/** Retrieve non-founder team members. */
export function getTeamMembers(): TeamMember[] {
  return teamMembers.filter((member) => !member.isFounder);
}
