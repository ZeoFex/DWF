import { images } from "@/content/images";
import type { Program, ProgramSlug } from "@/types";

/** Program content — illustrative placeholder data, not verified facts. */
export const programs: Program[] = [
  {
    slug: "menstrual-health",
    title: "Menstrual Health & Dignity",
    shortDescription:
      "We teach girls about menstruation, provide pads and other supplies, and work to end the stigma around periods.",
    intro:
      "Our Menstrual Health & Dignity program gives girls accurate information, reusable and disposable supplies, and support at school, so that a period does not keep them out of class. We work with teachers, parents and community leaders to make menstrual health easier to talk about.",
    problem:
      "Across Ghana, many girls miss school during menstruation because they lack supplies, their schools have poor facilities, and the subject carries stigma. Girls without accurate information or regular access to products face embarrassment and isolation, and often drop out altogether.",
    activities: [
      "School-based menstrual health workshops for girls and mixed-gender peer educators",
      "Distribution of dignity kits containing pads, soap, underwear, and informational materials",
      "Training sessions for teachers and school nurses on how to support girls without shaming them",
      "Community dialogues with parents and faith leaders to challenge harmful myths",
      "Advocacy for improved washroom facilities and pad disposal systems in partner schools",
      "Peer ambassador clubs that keep the conversation going all year",
    ],
    beneficiaries:
      "Primary focus on girls aged 10–18 in public and community schools across Greater Accra and Eastern Region. Secondary beneficiaries include teachers, parents, and male peers who join sessions on supporting girls.",
    approach:
      "We combine evidence-based health education, supplies and regular work in the community. We plan each program with the school's leadership and check results through attendance records, confidence surveys and feedback.",
    stats: [
      { label: "Girls reached (sample)", value: "2,400+", isIllustrative: true },
      { label: "Schools partnered (sample)", value: "18", isIllustrative: true },
      { label: "Dignity kits distributed (sample)", value: "3,200", isIllustrative: true },
      { label: "Peer ambassadors trained (sample)", value: "96", isIllustrative: true },
    ],
    relatedProjectSlugs: ["1000-girl-project", "pad-drive-accra", "rural-outreach-eastern"],
    galleryImageUrls: [...images.programs.menstrualHealth.gallery],
    resources: [
      {
        title: "Understanding Your Cycle: A Guide for Young Women",
        description: "Illustrated guide covering anatomy, cycle tracking, and self-care basics.",
        href: "/resources/understanding-your-cycle",
        type: "guide",
      },
      {
        title: "Menstrual Health FAQ for Parents & Guardians",
        description: "Answers to common questions about supporting daughters through puberty.",
        href: "/resources/menstrual-health-parent-faq",
        type: "faq",
      },
      {
        title: "Breaking the Silence: Community Conversation Toolkit",
        description: "Facilitator guide for community leaders hosting stigma-reduction dialogues.",
        href: "/resources/community-conversation-toolkit",
        type: "guide",
      },
    ],
    testimonials: [
      {
        id: "mh-t1",
        quote:
          "Before the workshop, I used to stay home every month. Now I know how to manage and I don't feel ashamed anymore.",
        author: "Ama K.",
        role: "Student",
        organization: "Partner School, Accra",
        programSlug: "menstrual-health",
        isIllustrative: true,
      },
      {
        id: "mh-t2",
        quote:
          "The teacher training helped our staff respond with empathy instead of embarrassment. It changed our whole school culture.",
        author: "Mrs. Adwoa Mensah",
        role: "Headmistress",
        organization: "Community Junior High School",
        programSlug: "menstrual-health",
        isIllustrative: true,
      },
    ],
    heroImageUrl: images.programs.menstrualHealth.hero,
    icon: "heart",
    isIllustrative: true,
  },
  {
    slug: "mental-health",
    title: "Mental Health & Wellness",
    shortDescription:
      "Group sessions, peer support and counseling referrals that help girls look after their emotional wellbeing.",
    intro:
      "Our Mental Health & Wellness program helps young women deal with academic stress, family expectations, social media and trauma. We offer counseling referrals and group support circles, and we teach girls about mental health so they can ask for help without shame.",
    problem:
      "Mental health challenges among adolescents in Ghana are often unrecognized or dismissed. Girls face unique pressures around appearance, performance, and safety, yet counseling for young people is limited. Stigma stops many from getting help early.",
    activities: [
      "Weekly wellness circles facilitated by trained counselors and peer mentors",
      "Stress management and mindfulness workshops tailored for exam seasons",
      "Referral partnerships with licensed psychologists and social workers",
      "Digital wellbeing sessions on healthy social media habits",
      "Crisis awareness training for teachers to identify warning signs",
      "Parent workshops on supporting adolescent emotional development",
    ],
    beneficiaries:
      "Girls aged 12–22 in secondary schools, youth groups, and community centers. Programs also engage parents, educators, and volunteer mentors.",
    approach:
      "Our facilitators are trained to work with trauma and to respect local culture. Sessions are voluntary, confidential where possible, and build on each girl's strengths. We do not replace clinical care. We refer girls to professional support and teach everyday coping skills.",
    stats: [
      { label: "Wellness sessions held (sample)", value: "340+", isIllustrative: true },
      { label: "Girls in support circles (sample)", value: "580", isIllustrative: true },
      { label: "Counselor referrals made (sample)", value: "72", isIllustrative: true },
      { label: "Educators trained (sample)", value: "45", isIllustrative: true },
    ],
    relatedProjectSlugs: ["mentor-circle-2025", "1000-girl-project"],
    galleryImageUrls: [...images.programs.mentalHealth.gallery],
    resources: [
      {
        title: "Five Breathing Techniques for Exam Stress",
        description: "Short video demonstrating practical calming exercises.",
        href: "/resources/breathing-techniques-exam-stress",
        type: "video",
      },
      {
        title: "When to Seek Help: Mental Health Warning Signs",
        description: "Infographic for students and caregivers on recognizing when support is needed.",
        href: "/resources/when-to-seek-help",
        type: "infographic",
      },
      {
        title: "Peer Support Circle Facilitator Manual",
        description: "Structured guide for running safe, inclusive group sessions.",
        href: "/resources/peer-support-manual",
        type: "guide",
      },
    ],
    testimonials: [
      {
        id: "mhw-t1",
        quote:
          "The wellness circle was the first place I felt I could talk about anxiety without being told to pray it away. It saved my semester.",
        author: "Efua A.",
        role: "Student",
        organization: "Senior High School, Tema",
        programSlug: "mental-health",
        isIllustrative: true,
      },
      {
        id: "mhw-t2",
        quote:
          "As a volunteer facilitator, I've seen girls transform from withdrawn to confident in just a few sessions. The curriculum is thoughtful and real.",
        author: "Kofi Asante",
        role: "Volunteer Facilitator",
        programSlug: "mental-health",
        isIllustrative: true,
      },
    ],
    heroImageUrl: images.programs.mentalHealth.hero,
    icon: "brain",
    isIllustrative: true,
  },
  {
    slug: "career-development",
    title: "Career Development & Leadership",
    shortDescription:
      "Mentorship, skills training and career guidance for girls and young women.",
    intro:
      "Our Career Development & Leadership program connects girls with mentors, skills workshops, and people working in fields such as STEM, business, healthcare and the arts. We believe every girl should have someone who helps her plan for her future.",
    problem:
      "Gender gaps in education and employment persist in Ghana, particularly in rural and low-income communities. Many girls lack role models, career guidance, and practical skills training. Without them, talented young women may never hear about opportunities that suit them.",
    activities: [
      "One-on-one and group mentorship matching with professional women",
      "Skills workshops: public speaking, CV writing, digital literacy, and financial basics",
      "Career shadowing days with partner organizations",
      "STEM and entrepreneurship bootcamps during school breaks",
      "Scholarship application support and university prep sessions",
      "Alumni network connecting program graduates with ongoing opportunities",
    ],
    beneficiaries:
      "Girls and young women aged 14–24, with priority for students from underserved communities who demonstrate motivation but lack access to professional networks.",
    approach:
      "Most of this program is mentorship. We match mentors and mentees, give them a set curriculum, and track progress through goal-setting sessions. Universities and employers we partner with let girls see real workplaces and courses.",
    stats: [
      { label: "Mentorship pairs active (sample)", value: "120", isIllustrative: true },
      { label: "Workshops delivered (sample)", value: "85", isIllustrative: true },
      { label: "Scholarship applications supported (sample)", value: "64", isIllustrative: true },
      { label: "Partner professionals (sample)", value: "40+", isIllustrative: true },
    ],
    relatedProjectSlugs: ["stem-girls-workshop", "mentor-circle-2025", "1000-girl-project"],
    galleryImageUrls: [...images.programs.careerDevelopment.gallery],
    resources: [
      {
        title: "Building Your First CV: A Step-by-Step Guide",
        description: "PDF guide with templates tailored for Ghanaian students.",
        href: "/resources/building-your-cv",
        type: "pdf",
      },
      {
        title: "Women in STEM: Career Pathways in Ghana",
        description: "Article profiling diverse STEM careers and entry requirements.",
        href: "/resources/women-in-stem-ghana",
        type: "article",
      },
      {
        title: "Mentorship Expectations: Guide for Mentees",
        description: "How to prepare for and get the most from a mentorship relationship.",
        href: "/resources/mentorship-guide-mentees",
        type: "guide",
      },
    ],
    testimonials: [
      {
        id: "cd-t1",
        quote:
          "My mentor helped me apply for a scholarship I didn't know existed. I'm now studying nursing, something I never thought was possible.",
        author: "Abena O.",
        role: "Program Graduate",
        organization: "University of Ghana",
        programSlug: "career-development",
        isIllustrative: true,
      },
      {
        id: "cd-t2",
        quote:
          "The public speaking workshop gave our daughter confidence she carries into every classroom presentation. Worth every Saturday morning.",
        author: "Mr. & Mrs. Boateng",
        role: "Parents",
        programSlug: "career-development",
        isIllustrative: true,
      },
    ],
    heroImageUrl: images.programs.careerDevelopment.hero,
    icon: "briefcase",
    isIllustrative: true,
  },
];

/** Retrieve a program by its slug. */
export function getProgramBySlug(slug: ProgramSlug): Program | undefined {
  return programs.find((program) => program.slug === slug);
}

/** Retrieve a program by slug string (returns undefined if invalid). */
export function getProgramBySlugString(slug: string): Program | undefined {
  return programs.find((program) => program.slug === slug);
}
