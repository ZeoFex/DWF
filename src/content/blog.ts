import { images } from "@/content/images";
import type { BlogCategory, BlogPost } from "@/types";

/** Blog posts — illustrative placeholder content, not verified news. */
export const blogPosts: BlogPost[] = [
  {
    slug: "1000-girl-project-milestone-642",
    title: "642 Girls and Counting: 1000 Girl Project Mid-Campaign Update",
    excerpt:
      "Our flagship campaign has reached 642 girls across 12 partner schools. What we have learned so far, and what comes next.",
    content: [
      "When we launched the 1000 Girl Project in January 2025, we set a goal to reach 1,000 girls with health kits, mentorship and school support by the end of 2026. Today 642 girls are enrolled (sample figure). Thank you to our team, volunteers and donors.",
      "Each enrolled girl receives a dignity kit, quarterly mentorship sessions, and access to wellness and career workshops. We've also trained 96 peer ambassadors who keep the conversations going in their schools after our visits end.",
      "Our mid-campaign review showed a 23% improvement (sample figure) in school attendance among enrolled girls compared to the term before enrollment. These figures are placeholders until a formal evaluation is done. Feedback from teachers and parents has been positive.",
      "Next, we're expanding to three additional schools in the Eastern Region and recruiting 22 new volunteer mentors for the spring cohort. If you'd like to support the next 358 girls, visit our donation page or contact us about corporate partnerships.",
      "(This article uses sample data. Verified figures will be published after an independent audit.)",
    ],
    category: "programs",
    publishedAt: "2025-11-20",
    author: "Akosua Frimpong",
    imageUrl: images.projects.thousandGirl,
    featured: true,
    isIllustrative: true,
  },
  {
    slug: "breaking-menstrual-stigma-parent-workshops",
    title: "How Parent Workshops Are Breaking Menstrual Stigma in Accra Communities",
    excerpt:
      "Talking to fathers and mothers together is changing attitudes and keeping girls in school. This is how our parent workshops work.",
    content: [
      "Menstrual stigma grows when homes, schools and communities stay silent about it. Our Menstrual Health program includes workshops where parents can talk about it openly.",
      "Across East Legon, Madina and Tema, we have held sessions with over 200 parents (sample figure). Each one starts with a talk that corrects common myths, followed by small-group discussions where parents share their own experiences and concerns.",
      "In one sample story, fathers who first declined to attend later took part the most, asking practical questions about how to support their daughters. Several said they bought supplies without being asked for the first time.",
      "We respect cultural values and still challenge harmful beliefs. We work with community leaders and faith representatives so that sessions are welcome. We want attitudes to change for good.",
      "(Sample article. The community feedback described here is a placeholder.)",
    ],
    category: "programs",
    publishedAt: "2025-10-08",
    author: "Grace Adomako",
    imageUrl: images.programs.menstrualHealth.gallery[0],
    featured: true,
    isIllustrative: true,
  },
  {
    slug: "volunteer-spotlight-daniel-kwarteng",
    title: "Volunteer Spotlight: Daniel Kwarteng on Finding Purpose in Service",
    excerpt:
      "Daniel has volunteered with the foundation for two years, sorting kits and facilitating workshops. He shares why he keeps coming back.",
    content: [
      "Daniel Kwarteng first heard about Dr. Wynette's Foundation through a colleague at his accounting firm. 'I wanted to do something beyond writing a cheque,' he says. 'I wanted to see the impact with my own eyes.'",
      "Since joining as a volunteer in 2023 (sample date), Daniel has participated in over 30 kit assembly days and co-facilitated five career workshops for secondary school girls. 'The workshops are my favorite,' he notes. 'These girls are sharp. They just need someone to tell them they belong in any room.'",
      "Daniel says the foundation treats volunteers as partners. 'There's real training, clear expectations, and you always know how your time connects to the bigger mission. That's rare.'",
      "Interested in volunteering? Our next orientation is scheduled for March 2026. Visit our Get Involved page to register.",
      "(Sample volunteer profile. The details are placeholders.)",
    ],
    category: "impact",
    publishedAt: "2025-09-15",
    author: "Kwame Ansah",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
    featured: false,
    isIllustrative: true,
  },
  {
    slug: "wellness-circles-mental-health-ghana",
    title: "Why Wellness Circles Matter for Adolescent Mental Health in Ghana",
    excerpt:
      "Mental health support for young people is scarce. Our wellness circles give girls somewhere to talk and help them reach professional care.",
    content: [
      "Adolescent mental health gets few resources in Ghana. Stigma, cost and a shortage of counselors for young people leave many girls struggling without support.",
      "Dr. Wynette's Foundation wellness circles are structured, voluntary group sessions facilitated by trained counselors and peer mentors. They do not replace therapy. Girls share how they feel, learn ways to cope and make friends.",
      "In 2025, 580 girls joined wellness circles at eight partner sites (sample figures). Of those surveyed (placeholder sample), 62% reported knowing at least one trusted person to talk to about emotional struggles, up from 22% before they joined.",
      "When a girl needs clinical support, our referral network connects her with licensed psychologists and social workers. We follow up to check that she kept the appointment and to help with anything in the way.",
      "We want every girl we work with to feel safe asking for help.",
      "(Sample statistics. Verified data will follow a formal evaluation.)",
    ],
    category: "programs",
    publishedAt: "2025-08-22",
    author: "Dr. Esi Hammond",
    imageUrl: images.programs.mentalHealth.hero,
    featured: false,
    isIllustrative: true,
  },
  {
    slug: "eastern-region-outreach-complete",
    title: "Eastern Region Rural Outreach Complete: 520 Girls Reached",
    excerpt:
      "Our 2024 rural outreach project has ended. This is a summary of what we did, who we reached and what happens next.",
    content: [
      "After nine months of mobile outreach across the Eastern Region, our rural outreach project has ended. It reached 520 girls in 10 rural schools (sample figures), above our target of 500.",
      "Activities included dignity kit distribution, school-based health education, peer ambassador training, and community meetings with traditional leaders and parents. Each partner school received a plan, written with local committees, for keeping the work going.",
      "All partner schools completed ambassador training, and eight community committees adopted plans to raise money locally and keep providing kits (sample figures).",
      "The full impact report is available for download on our Impact page (placeholder link). We're grateful to every donor and volunteer who made this project possible.",
      "(Sample project summary. Verified figures will be published in an audited report.)",
    ],
    category: "impact",
    publishedAt: "2024-12-01",
    author: "Grace Adomako",
    imageUrl: images.projects.ruralOutreach,
    featured: false,
    isIllustrative: true,
  },
  {
    slug: "stem-workshop-registration-open",
    title: "STEM Girls Workshop Series: Registration Now Open for March 2026",
    excerpt:
      "Six hands-on workshops covering coding, robotics, and lab science. Girls aged 14–18 are invited to apply.",
    content: [
      "Registration is open for our STEM Girls Workshop Series, launching March 2026 in Tema and Accra. Six weekend workshops will introduce girls to science, technology, engineering and mathematics.",
      "Workshop modules include Introduction to Coding, Robotics Basics, Lab Science Experiments, and a final team project presented at a public science fair. Ghanaian women who work in STEM will talk about their careers.",
      "The program targets 60 girls across two cohorts (sample projection). Girls need no STEM experience, but they should be able to attend all six sessions.",
      "Early supporters can donate to help us secure equipment and materials. Visit the STEM Girls Workshop project page for details and registration.",
      "(Sample announcement. Dates and capacity are not confirmed.)",
    ],
    category: "events",
    publishedAt: "2025-12-01",
    author: "Samuel Osei",
    imageUrl: images.projects.stemWorkshop,
    featured: false,
    isIllustrative: true,
  },
  {
    slug: "five-ways-support-girls-education",
    title: "Five Ways You Can Support Girls' Education in Your Community",
    excerpt:
      "You don't need to work for a foundation to make a difference. Five things anyone can do.",
    content: [
      "Everyone in a community can support girls' education. Here are five ways to help, whether you have five minutes or five hours.",
      "**1. Normalize conversations about health.** Talk openly with the young people in your life about menstruation, emotions, and wellbeing.",
      "**2. Donate supplies.** Pads, soap, and underwear are always needed. Check if local schools or organizations run collection drives, or start one yourself.",
      "**3. Mentor a girl.** Professional women can offer one hour a month to guide a teenager exploring career options. Contact us about our Mentor Circle program.",
      "**4. Advocate at your school.** Ask school leadership about washroom facilities, pad availability, and counselor access.",
      "**5. Share resources responsibly.** Forward accurate health information and foundation resources to parents, teachers, and community groups.",
      "Any one of these helps.",
    ],
    category: "resources",
    publishedAt: "2025-07-14",
    author: "Dr. Wynette Mensah",
    imageUrl: images.blog.default,
    featured: false,
    isIllustrative: true,
  },
  {
    slug: "foundation-welcomes-new-board-advisors",
    title: "Foundation Welcomes New Advisory Board Members",
    excerpt:
      "Three professionals join our advisory board to advise on growth and program quality.",
    content: [
      "Dr. Wynette's Foundation has added three advisory board members. They will advise on program expansion, governance and fundraising. (Sample announcement.)",
      "The new advisors bring expertise in public health policy, nonprofit governance, and corporate social responsibility. They will meet quarterly to review program outcomes and advise on organizational growth.",
      "Founder Dr. Wynette Mensah welcomed the advisors: 'Their experience and commitment to girls' empowerment will help us serve more communities responsibly.'",
      "Advisory board profiles will be published on our About page following onboarding. (Sample announcement.)",
    ],
    category: "news",
    publishedAt: "2025-06-01",
    author: "Akosua Frimpong",
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200&q=80",
    featured: false,
    isIllustrative: true,
  },
];

/** Retrieve a blog post by slug. */
export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** Retrieve the n most recent blog posts. */
export function getLatestPosts(n: number): BlogPost[] {
  return [...blogPosts]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, n);
}

/** Retrieve featured blog posts. */
export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter((post) => post.featured);
}

/** Retrieve related posts by category, excluding the current post. */
export function getRelatedPosts(
  slug: string,
  limit: number = 3
): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return getLatestPosts(limit);

  return blogPosts
    .filter(
      (post) => post.slug !== slug && post.category === current.category
    )
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

/** Filter posts by category. */
export function getPostsByCategory(category: BlogCategory): BlogPost[] {
  return blogPosts
    .filter((post) => post.category === category)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
