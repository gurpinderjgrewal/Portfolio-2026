import { education, profile } from "@/content/portfolio";
import { accentStyle } from "@/lib/accent";
import { Neon } from "./Neon";

const withoutProtocol = (url: string) => url.replace("https://", "");

export function Contact() {
  const [user, domain] = profile.email.split("@");
  return (
    <footer id="contact" className="frame end">
      <Neon accent="lime" />
      <div>
        <h2 className="g" style={accentStyle("lime")}>
          Say hello
        </h2>
        <a href={`mailto:${profile.email}`}>
          {user}@<wbr />
          {domain}
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener">
          {withoutProtocol(profile.linkedin)}
        </a>
        <a href={profile.github} target="_blank" rel="noopener">
          {withoutProtocol(profile.github)}
        </a>
        <a href={profile.resume} download>
          Download my resume
        </a>
      </div>
      <div>
        <h3>Education</h3>
        <p>
          {education.school}
          <br />
          {education.detail}
        </p>
        <p className="sm">{education.courses}</p>
      </div>
    </footer>
  );
}
