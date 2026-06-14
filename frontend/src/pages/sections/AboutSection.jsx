import { about } from "../../data/portfolio";
import { section, bodyText } from "../../utils/classes";
import Container from "../../components/Container";
import SectionLabel from "../../components/SectionLabel";
import SectionHeading from "../../components/SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className={section}>
      <Container>
        <SectionLabel>{about.label}</SectionLabel>
        <SectionHeading>{about.title}</SectionHeading>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className={bodyText}>
            {paragraph}
          </p>
        ))}
      </Container>
    </section>
  );
}
