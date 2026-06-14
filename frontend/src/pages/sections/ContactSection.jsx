import { contactLinks } from "../../data/portfolio";
import { section } from "../../utils/classes";
import Container from "../../components/Container";
import SectionLabel from "../../components/SectionLabel";
import SectionHeading from "../../components/SectionHeading";
import ContactLinkItem from "../../components/ContactLink";

export default function ContactSection() {
  return (
    <section id="contact" className={section}>
      <Container>
        <SectionLabel>// 04 — contact</SectionLabel>
        <SectionHeading>Get in touch</SectionHeading>
        <div className="mt-2.5 flex flex-col gap-3">
          {contactLinks.map((link) => (
            <ContactLinkItem
              key={link.label}
              label={link.label}
              value={link.value}
              href={link.href}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
