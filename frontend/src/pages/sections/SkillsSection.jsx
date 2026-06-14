import { skillGroups } from "../../data/portfolio";
import { section } from "../../utils/classes";
import Container from "../../components/Container";
import SectionLabel from "../../components/SectionLabel";
import SectionHeading from "../../components/SectionHeading";
import SkillGroup from "../../components/SkillGroup";

export default function SkillsSection() {
  return (
    <section id="skills" className={section}>
      <Container>
        <SectionLabel>// 03 — toolkit</SectionLabel>
        <SectionHeading>What I work with</SectionHeading>
        {skillGroups.map((group) => (
          <SkillGroup key={group.name} name={group.name} tags={group.tags} />
        ))}
      </Container>
    </section>
  );
}
