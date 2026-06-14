import { sectionHeading } from "./classes";

export default function SectionHeading({ children }) {
  return <h2 className={sectionHeading}>{children}</h2>;
}
