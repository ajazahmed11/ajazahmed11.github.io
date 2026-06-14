import { skillGroupName, tagsWrap, tag } from "../utils/classes";

export default function SkillGroup({ name, tags }) {
  return (
    <div className="mb-[26px] last:mb-0">
      <span className={skillGroupName}>{name}</span>
      <div className={tagsWrap}>
        {tags.map((item) => (
          <span key={item} className={tag}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
