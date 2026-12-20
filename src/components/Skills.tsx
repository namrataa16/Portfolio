import { Reveal } from './Reveal';
import { SKILL_LOGOS } from './SkillIcons';

export function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#17121C] text-[#F4F2F7] py-20 lg:py-24 section-plum-wash"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#F4F2F7]/12 pb-8 md:flex-row md:items-end">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#B9A4E8]">Technical Skills</p>
              <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#F4F2F7] sm:text-4xl">
                Tools and foundations I work with.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#A39EB0]">
              Core programming languages, web technologies, databases, and development tools.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:gap-5">
            {SKILL_LOGOS.map((skill) => (
              <div
                key={skill.name}
                className="group flex min-h-[124px] flex-col items-center justify-center gap-3 rounded-xl border border-[#F4F2F7]/8 bg-[#241C2E]/75 px-4 py-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B9A4E8]/40 hover:bg-[#241C2E]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  {skill.renderIcon()}
                </div>
                <span className="text-sm font-medium leading-tight text-[#F4F2F7]/90">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <p className="mt-8 border-t border-[#F4F2F7]/10 pt-5 text-sm leading-relaxed text-[#A39EB0]">
            <span className="font-medium text-[#CCBBEF]">Also experienced with:</span>{' '}
            Responsive Web Design
          </p>
        </Reveal>
      </div>
    </section>
  );
}
