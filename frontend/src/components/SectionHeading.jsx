import { sectionHeading } from "../utils/classes";

export default function SectionHeading({ children }) {
  return <h2 className={sectionHeading}>{children}</h2>;
}
