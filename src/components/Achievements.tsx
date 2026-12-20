import { ACHIEVEMENTS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-[#17121C] text-[#F4F2F7] py-20 lg:py-24 section-plum-wash"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-medium text-[#B9A4E8]">Achievements</p>
          <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#F4F2F7] sm:text-4xl">
            Recognition and participation.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 70} className="flex min-w-0">
              <div className="flex h-full w-full flex-col border-t border-[#F4F2F7]/14 pt-7 text-left">
                <p className="font-serif text-3xl font-normal text-[#B9A4E8] tabular-nums">
                  {item.number}
                </p>
                <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-[#F4F2F7]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#A39EB0]">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
