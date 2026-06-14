import {
  projectCard,
  projectTitle,
  projectMeta,
  projectDesc,
} from "../utils/classes";

export default function ProjectCard({ title, meta, description, href = "#" }) {
  return (
    <a href={href} className={projectCard}>
      <h3 className={projectTitle}>{title}</h3>
      <div className={projectMeta}>{meta}</div>
      <p className={projectDesc}>{description}</p>
    </a>
  );
}
