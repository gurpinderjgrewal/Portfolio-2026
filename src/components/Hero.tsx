import { profile } from "@/content/portfolio";
import { accentStyle } from "@/lib/accent";
import { HeroRobot } from "./HeroRobot";
import { Neon } from "./Neon";
import { Parallax } from "./Parallax";
import { FlatStar } from "./Star";
import { TypedHeading } from "./TypedHeading";

export function Hero() {
  return (
    <header className="frame hero">
      <Neon accent="lav" />
      <FlatStar left="62%" top="12%" width="clamp(60px,15vw,190px)" />
      <FlatStar left="83%" top="35%" width="clamp(40px,8vw,100px)" />
      <Parallax speed={0.16}>
        <HeroRobot />
      </Parallax>
      <Parallax speed={0.09}>
        <h1 aria-label={`Welcome to my portfolio. ${profile.name}`}>
          <TypedHeading />
          <span className="g n" style={accentStyle("sky")}>
            {profile.name}
          </span>
        </h1>
      </Parallax>
      <Parallax speed={0.04}>
        <p>{profile.intro}</p>
      </Parallax>
      <div className="btns">
        <a className="btn" href="#work">
          See my work
        </a>
        <a className="btn o" href="#contact">
          Get in touch
        </a>
        <a className="btn o" href={profile.resume} download>
          Download my resume
        </a>
      </div>
    </header>
  );
}
