import { SkillDataProvider } from "@/components/sub/skill-data-provider";
import { SkillText } from "@/components/sub/skill-text";

import {
  SKILL_DATA,
  FRONTEND_SKILL,
  BACKEND_SKILL,
} from "@/constants";

export const Skills = () => {
  return (
    <section
      id="skills"
      style={{ transform: "scale(0.95)" }}
      className="flex flex-col items-center justify-center gap-6 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      {/* Core Skills */}
      <div className="flex flex-col items-center">
        <h2 className="text-xl text-white mb-4">Core Skills</h2>
        <div className="flex flex-row justify-center flex-wrap gap-5">
          {SKILL_DATA.map((skill, i) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      </div>

      {/* Web Development */}
      <div className="flex flex-col items-center">
        <h2 className="text-xl text-white mb-4">Web Development</h2>
        <div className="flex flex-row justify-center flex-wrap gap-5">
          {FRONTEND_SKILL.map((skill, i) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
          {BACKEND_SKILL.map((skill, i) => (
            <SkillDataProvider
              key={skill.skill_name}
              src={skill.image}
              name={skill.skill_name}
              width={skill.width}
              height={skill.height}
              index={i}
            />
          ))}
        </div>
      </div>

      {/* AI / Tools */}
      <div className="flex flex-col items-center">
        <h2 className="text-xl text-white mb-4">AI / Tools</h2>
        <div className="flex flex-row justify-center flex-wrap gap-5">
          {/* reuse OTHER_SKILL if needed OR keep minimal */}
        </div>
      </div>

      {/* Background Video */}
      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};