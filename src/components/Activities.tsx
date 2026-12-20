import { ACTIVITIES } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Activities() {
  return (
    <section
      id="activities"
      className="bg-[#17121C] text-[#F4F2F7] border-b border-[#F4F2F7]/8 py-20 lg:py-24 section-plum-wash"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-medium text-[#B9A4E8]">Activities</p>
          <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#F4F2F7] sm:text-4xl">
            Volunteering and community involvement.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2">
          {ACTIVITIES.map((activity, idx) => (
            <Reveal key={activity.title} delayMs={idx * 70} className="flex min-w-0">
              <div className="flex h-full w-full flex-col rounded-2xl border border-[#F4F2F7]/10 bg-[#241C2E]/70 p-7 text-left transition-colors duration-200 hover:border-[#B9A4E8]/35">
                <p className="font-serif text-2xl font-normal text-[#B9A4E8] tabular-nums">
                  {activity.number}
                </p>
                <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-[#F4F2F7]">
                  {activity.title}
                </h3>
                <p className="mt-2.5 text-[0.95rem] leading-[1.7] text-[#A39EB0]">
                  {activity.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
