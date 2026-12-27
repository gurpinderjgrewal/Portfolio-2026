import { Fragment } from "react";
import { skillGroups } from "@/content/portfolio";
import { accentStyle } from "@/lib/accent";

export function Skills() {
  return (
    <section id="skills">
      <h2 className="g" style={accentStyle("sun")}>
        Skills
      </h2>
      <div className="sk">
        {skillGroups.map((group) => (
          <Fragment key={group.name}>
            <h3>{group.name}</h3>
            <div className="tags" style={accentStyle(group.accent)}>
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
