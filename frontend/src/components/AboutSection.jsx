import { aboutCopy, contactLinks, siteConfig } from "../data/profile";
import { useCopyState } from "../utils/clipboard";
import SectionHeader from "./SectionHeader";

export default function AboutSection() {
  const { copiedId, copyText } = useCopyState();

  return (
    <section
      id="about"
      className="mx-auto max-w-[1040px] border-t border-line px-4 py-12 sm:px-6 sm:py-16"
    >
      <SectionHeader
        index="04"
        label="background & contact"
        title="Education & direct contact"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
          {aboutCopy.paragraphs.map((text) => (
            <p key={text.slice(0, 28)} className="text-sm leading-relaxed text-text/90">
              {text}
            </p>
          ))}

          <div className="border-t border-line pt-4 space-y-3">
            {aboutCopy.education.map((edu) => (
              <div
                key={edu.degree}
                className="border border-line bg-bg p-3.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-text">
                    {edu.degree}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {edu.period}
                  </span>
                </div>
                <div className="mt-1 font-mono text-xs text-accent">
                  {edu.institution}
                </div>
                <div className="mt-1 text-xs text-muted">{edu.focus}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="font-mono text-xs text-accent">reach out</div>
            <p className="mt-2 text-sm text-muted">
              {siteConfig.availability}. Based in {siteConfig.location}; full CV available upon request.
            </p>

            <div className="mt-5 space-y-2.5">
              {contactLinks.map((link) => (
                <div
                  key={link.id}
                  className="flex items-center justify-between gap-2 border border-line bg-bg px-3 py-2.5"
                >
                  <a
                    href={link.href}
                    target={link.id === "email" ? undefined : "_blank"}
                    rel={link.id === "email" ? undefined : "noopener noreferrer"}
                    className="min-w-0 truncate font-mono text-xs text-text no-underline hover:text-accent transition-colors"
                  >
                    <span className="text-muted">{link.label} → </span>
                    {link.value}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(link.copyValue, `contact-${link.id}`)}
                    className="shrink-0 cursor-pointer border border-line bg-surface-elevated px-2 py-0.5 font-mono text-[10px] text-muted transition-colors hover:border-accent hover:text-text"
                  >
                    {copiedId === `contact-${link.id}` ? "copied" : "copy"}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-4 font-mono text-[11px] text-muted">
            Tip: press <span className="text-text">[T]</span> anywhere to switch themes or{" "}
            <span className="text-text">[/]</span> to open quick navigation.
          </div>
        </div>
      </div>
    </section>
  );
}
