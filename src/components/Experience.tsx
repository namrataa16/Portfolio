import { EXPERIENCES } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#EAE1F0] text-[#17121C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-medium text-[#5B468A]">Experience</p>
          <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#17121C] sm:text-4xl">
            Practical exposure.
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-[#17121C]/12 border-y border-[#17121C]/12">
          {EXPERIENCES.map((exp) => (
            <Reveal key={`${exp.company}-${exp.period}`}>
              <div className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12 md:gap-8">
                <div className="min-w-0 md:col-span-4">
                  <p className="text-sm font-medium text-[#4B4159] tabular-nums">
                    {exp.period}
                  </p>
                  <p className="mt-1 text-sm text-[#4B4159]/85">{exp.location}</p>
                </div>

                <div className="min-w-0 md:col-span-8">
                  <h3 className="font-serif text-2xl font-medium leading-snug text-[#17121C]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#5B468A]">
                    {exp.company}
                  </p>
                  <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#352B42]">
                    {exp.summary}
                  </p>
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="mt-3 max-w-2xl space-y-2 text-[0.95rem] leading-[1.68] text-[#352B42]">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-[#5B468A]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-5 text-sm leading-relaxed text-[#4B4159]">
                    <span className="font-medium text-[#17121C]">Technologies: </span>
                    {exp.technologies.join(' · ')}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
