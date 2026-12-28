import Hero from "@/app/_components/hero";
import WorkExperience from "@/app/_components/work";
import Education from "@/app/_components/education";
import Projects from "@/app/_components/projects";
import OpenSourceContributions from "@/app/_components/open-source";
import Navigation from "@/app/_components/navigation";
import BackToTop from "@/app/_components/back-to-top";
import { personSchema } from "@/data/site";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Navigation />
      <main className="flex min-h-screen flex-col mx-auto text-black dark:text-white m-10 max-w-3xl gap-4 px-4 lg:px-0">
        <Hero />
        <section id="work">
          <WorkExperience />
        </section>
        <section id="education">
          <Education />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="opensource">
          <OpenSourceContributions />
        </section>
      </main>
      <BackToTop />
    </>
  );
}
