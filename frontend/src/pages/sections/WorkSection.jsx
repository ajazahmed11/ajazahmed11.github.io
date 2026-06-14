import { projects } from "../../data/portfolio";
import { section } from "../../utils/classes";
import Container from "../../components/Container";
import SectionLabel from "../../components/SectionLabel";
import SectionHeading from "../../components/SectionHeading";
import ProjectCard from "../../components/ProjectCard";

export default function WorkSection() {
  return (
    <section id="work" className={section}>
      <Container>
        <SectionLabel>// 02 — selected work</SectionLabel>
        <SectionHeading>Things I&apos;ve built</SectionHeading>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            meta={project.meta}
            description={project.description}
            href={project.href}
          />
        ))}
      </Container>
    </section>
  );
}
