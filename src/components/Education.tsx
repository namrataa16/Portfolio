import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Education() {
  return (
    <section
      id="education"
      className="bg-[#EAE1F0] text-[#17121C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-medium text-[#5B468A]">Education</p>
          <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#17121C] sm:text-4xl">
            Academic background.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.degree} delayMs={idx * 70} className="flex min-w-0">
              <article className="flex h-full w-full min-w-0 flex-col justify-between rounded-2xl border border-[#17121C]/10 bg-[#F4F2F7] p-7 sm:p-8 text-left shadow-[0_1px_3px_rgba(23,18,28,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5B468A]/30">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAE1F0] text-[#5B468A]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="text-right">
                      <p className="text-xs font-medium text-[#4B4159]">{edu.metaLabel}</p>
                      <p className="mt-0.5 font-serif text-xl font-medium text-[#17121C] tabular-nums">
                        {edu.metaValue}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-medium leading-snug text-[#17121C]">
                    {edu.degree}
                  </h3>

                  <p className="mt-2 text-base leading-relaxed text-[#352B42]">
                    {edu.institution}
                    <span className="mx-2 text-[#4B4159]/50" aria-hidden="true">·</span>
                    <span className="text-[#4B4159]">{edu.location}</span>
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
