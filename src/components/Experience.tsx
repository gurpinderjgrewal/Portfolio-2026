import { jobs } from "@/content/portfolio";
import { accentStyle } from "@/lib/accent";
import { Star } from "./Star";

export function Experience() {
  return (
    <section id="work">
      <h2 className="g" style={accentStyle("lime")}>
        Experience
      </h2>
      {jobs.map((job) => (
        <div className="job" key={job.role}>
          <div>
            <div className="org">{job.org}</div>
            <div className="when">{job.when}</div>
          </div>
          <Star accent={job.accent} filled />
          <div>
            <h3 className="g" style={accentStyle(job.accent)}>
              {job.role}
            </h3>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
