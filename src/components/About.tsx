import { ABOUT_HIGHLIGHTS } from '../data/portfolio';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section
      id="about"
      className="bg-[#EAE1F0] text-[#17121C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#5B468A]">About</p>
              <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#17121C] sm:text-4xl">
                A thoughtful approach to engineering.
              </h2>
            </div>

            <div className="space-y-4 lg:col-span-8">
              <p className="max-w-2xl text-base leading-[1.75] text-[#352B42]">
                I&apos;m a Computer Engineering student with hands-on experience in frontend and web
                development through academic projects, internships, and hackathons. I&apos;m
                familiar with JavaScript, React.js, HTML/CSS, Git, and GitHub, and enjoy building
                responsive, user-focused web applications.
              </p>

              <p className="max-w-2xl text-base leading-[1.75] text-[#352B42]">
                Interested in software development and problem-solving, I focus on writing clear
                code and turning ideas into practical, reliable digital solutions that address
                everyday needs.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-14 grid grid-cols-1 gap-y-2 border-t border-[#17121C]/12 pt-8 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-8">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.label}
                className={`min-w-0 py-3 ${
                  idx > 0 ? 'lg:border-l lg:border-[#17121C]/12 lg:pl-8' : ''
                }`}
              >
                <p className="text-xs font-medium text-[#4B4159]">{item.label}</p>
                <p
                  className={`mt-2 font-serif font-medium text-[#17121C] leading-snug ${
                    item.isNumeric ? 'text-2xl tabular-nums' : 'text-[1.25rem]'
                  }`}
                >
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
