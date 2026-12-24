import { images } from "@/content/images";
import type { ImpactData } from "@/types";

/**
 * Impact data — ALL values are illustrative placeholders, not verified facts.
 * Replace with audited figures before public reporting.
 */
export const impactData: ImpactData = {
  statistics: [
    {
      label: "Girls reached since founding",
      value: 4200,
      suffix: "+",
      note: "Sample figure: total reach across all programs",
      isIllustrative: true,
    },
    {
      label: "Partner schools",
      value: 32,
      suffix: "",
      note: "Sample figure: active and past school partnerships",
      isIllustrative: true,
    },
    {
      label: "Dignity kits distributed",
      value: 6800,
      suffix: "+",
      note: "Sample figure: kits including pads, soap, and educational materials",
      isIllustrative: true,
    },
    {
      label: "Volunteer hours contributed",
      value: 12400,
      suffix: "+",
      note: "Sample figure: volunteer time logged through 2025",
      isIllustrative: true,
    },
    {
      label: "Mentorship pairs formed",
      value: 210,
      suffix: "+",
      note: "Sample figure: active and graduated mentor-mentee matches",
      isIllustrative: true,
    },
    {
      label: "Communities served",
      value: 18,
      suffix: "",
      note: "Sample figure: communities across Greater Accra and Eastern Region",
      isIllustrative: true,
    },
  ],

  programBreakdown: [
    {
      programSlug: "menstrual-health",
      programTitle: "Menstrual Health & Dignity",
      percentage: 40,
      description:
        "Dignity kits, school workshops, washroom advocacy, and community stigma-reduction dialogues.",
      isIllustrative: true,
    },
    {
      programSlug: "mental-health",
      programTitle: "Mental Health & Wellness",
      percentage: 25,
      description:
        "Wellness circles, counseling referrals, stress management workshops, and educator training.",
      isIllustrative: true,
    },
    {
      programSlug: "career-development",
      programTitle: "Career Development & Leadership",
      percentage: 35,
      description:
        "Mentorship matching, skills workshops, STEM exposure, and scholarship support.",
      isIllustrative: true,
    },
  ],

  locations: [
    {
      name: "East Legon & Adenta",
      region: "Greater Accra",
      girlsReached: 980,
      schoolsPartnered: 8,
      isIllustrative: true,
    },
    {
      name: "Tema & Ashaiman",
      region: "Greater Accra",
      girlsReached: 720,
      schoolsPartnered: 6,
      isIllustrative: true,
    },
    {
      name: "Koforidua & Nsawam",
      region: "Eastern Region",
      girlsReached: 640,
      schoolsPartnered: 5,
      isIllustrative: true,
    },
    {
      name: "Rural Eastern Communities",
      region: "Eastern Region",
      girlsReached: 520,
      schoolsPartnered: 10,
      isIllustrative: true,
    },
    {
      name: "Madina & Legon",
      region: "Greater Accra",
      girlsReached: 450,
      schoolsPartnered: 3,
      isIllustrative: true,
    },
  ],

  successStories: [
    {
      id: "ss-1",
      title: "From Absentee to Class Representative",
      summary:
        "After receiving dignity kits and joining a peer ambassador club, one student went from missing a week each month to becoming her class representative. (Sample story.)",
      programSlug: "menstrual-health",
      imageUrl: images.programs.menstrualHealth.gallery[0],
      isIllustrative: true,
    },
    {
      id: "ss-2",
      title: "A Scholarship to Study Public Health",
      summary:
        "Through mentorship and application support, a program graduate secured a partial scholarship to study public health. (Sample story.)",
      programSlug: "career-development",
      imageUrl: images.programs.careerDevelopment.gallery[1],
      isIllustrative: true,
    },
    {
      id: "ss-3",
      title: "Finding Her Voice in Wellness Circle",
      summary:
        "A shy teenager who struggled with anxiety learned coping strategies in our wellness circle and now co-facilitates sessions for younger girls. (Sample story.)",
      programSlug: "mental-health",
      imageUrl: images.programs.mentalHealth.gallery[0],
      isIllustrative: true,
    },
    {
      id: "ss-4",
      title: "Community Leaders Become Allies",
      summary:
        "A parent workshop in a rural community changed the minds of fathers, who now support their daughters' education. (Sample story.)",
      programSlug: "menstrual-health",
      imageUrl: images.gallery.communityOutreach,
      isIllustrative: true,
    },
  ],

  beforeAfterStories: [
    {
      id: "ba-1",
      title: "School Attendance",
      before:
        "Girls in partner schools missed an average of 5 to 7 days per term because of their periods (sample figure).",
      after:
        "After joining the program, they missed 1 to 2 days per term (sample figure).",
      programSlug: "menstrual-health",
      isIllustrative: true,
    },
    {
      id: "ba-2",
      title: "Confidence to Seek Help",
      before:
        "78% of surveyed girls said they would not tell an adult about emotional struggles (sample figure).",
      after:
        "After the wellness sessions, 62% said they know at least one trusted person to talk to (sample figure).",
      programSlug: "mental-health",
      isIllustrative: true,
    },
    {
      id: "ba-3",
      title: "Career Vision",
      before:
        "65% of mentees could not name a professional woman in the field they wanted to work in (sample figure).",
      after:
        "After six months of mentorship, 89% had role models and clear education or career goals (sample figure).",
      programSlug: "career-development",
      isIllustrative: true,
    },
  ],

  annualReports: [
    {
      year: 2024,
      title: "2024 Annual Impact Report",
      summary:
        "Sample summary covering program expansion, Eastern Region outreach completion, and volunteer growth.",
      downloadUrl: "#",
      isIllustrative: true,
    },
    {
      year: 2023,
      title: "2023 Annual Impact Report",
      summary:
        "Sample summary of founding-year milestones, first school partnerships, and initial dignity kit distributions.",
      downloadUrl: "#",
      isIllustrative: true,
    },
    {
      year: 2022,
      title: "2022 Founding Report",
      summary:
        "Sample document outlining the foundation's launch, mission, and first community engagements.",
      downloadUrl: "#",
      isIllustrative: true,
    },
  ],

  donationUsage: [
    {
      category: "Program Delivery",
      percentage: 55,
      description:
        "Direct costs for dignity kits, workshop materials, mentor training, and field program staff.",
      isIllustrative: true,
    },
    {
      category: "Community Outreach",
      percentage: 20,
      description:
        "Transportation, venue costs, and materials for rural and community-based engagements.",
      isIllustrative: true,
    },
    {
      category: "Education & Resources",
      percentage: 12,
      description:
        "Development and printing of guides, infographics, and digital learning materials.",
      isIllustrative: true,
    },
    {
      category: "Operations & Administration",
      percentage: 8,
      description:
        "Office costs, communications, and essential administrative support.",
      isIllustrative: true,
    },
    {
      category: "Fundraising & Growth",
      percentage: 5,
      description:
        "Donor relations, campaign materials and staff training.",
      isIllustrative: true,
    },
  ],
};

/** Disclaimer text for impact statistics display. */
export const IMPACT_DATA_DISCLAIMER =
  "All impact figures on this page are sample figures. Verified statistics will be published after an independent audit.";
