import type { Metadata } from "next";
import { Container, PageHero, SectionHeading } from "@/components";
import { images } from "@/content";
import { getPublicProjects } from "@/lib/public-projects";
import { ProjectsFilter } from "./ProjectsFilter";

export const metadata: Metadata = {
  title: "Projects & Campaigns",
  description:
    "Explore active, upcoming, and completed projects from Dr. Wynette's Foundation, including the 1000 Girl Project.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getPublicProjects();

  return (
    <>
      <PageHero
        title="Projects & Campaigns"
        description="The 1000 Girl Project, community pad drives, mentorship circles and more."
        backgroundImage={images.projects.thousandGirl}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects" },
        ]}
      />

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            title="All Our Projects"
            description="Filter by status to see active, upcoming and completed projects."
            className="mb-10"
          />
          <ProjectsFilter projects={projects} />
        </Container>
      </section>
    </>
  );
}
