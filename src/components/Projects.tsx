import { ArrowUpRight, Github, Lock } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { Reveal } from './Reveal';

function ProjectVisual({ id }: { id: ProjectItem['id'] }) {
  if (id === 'krushimitra') {
    return (
      <div
        aria-hidden="true"
        className="flex h-[164px] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F4F2F7]/8 bg-gradient-to-br from-[#1B1524] via-[#20192B] to-[#2B2239] p-5"
      >
        <svg viewBox="0 0 260 170" fill="none" className="h-full w-full max-w-[215px]">
          <defs>
            <linearGradient id="krushiArc" x1="20" y1="10" x2="240" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#CCBBEF" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#B9A4E8" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path
            d="M24 134 C62 120, 92 146, 130 134 C168 120, 198 146, 236 134"
            stroke="#B9A4E8"
            strokeOpacity="0.48"
            strokeWidth="1.2"
          />
          <path
            d="M36 150 C70 139, 96 159, 130 150 C164 139, 190 159, 224 150"
            stroke="#8E74CC"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <path
            d="M130 120 C130 80, 130 48, 130 28"
            stroke="url(#krushiArc)"
            strokeWidth="1.3"
          />
          <path
            d="M130 102 C94 96, 76 72, 74 44 C102 46, 124 64, 130 102 Z"
            fill="#B9A4E8"
            fillOpacity="0.09"
            stroke="#B9A4E8"
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <path
            d="M130 88 C164 82, 182 60, 186 36 C160 36, 138 54, 130 88 Z"
            fill="#CCBBEF"
            fillOpacity="0.08"
            stroke="#CCBBEF"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <circle cx="130" cy="28" r="3" fill="#B9A4E8" fillOpacity="0.9" />
        </svg>
      </div>
    );
  }

  if (id === 'ongo') {
    return (
      <div
        aria-hidden="true"
        className="flex h-[164px] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F4F2F7]/8 bg-gradient-to-br from-[#1B1524] via-[#211A2C] to-[#2C233B] p-5"
      >
        <svg viewBox="0 0 260 170" fill="none" className="h-full w-full max-w-[215px]">
          <defs>
            <linearGradient id="ongoRoute" x1="28" y1="130" x2="232" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8E74CC" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#B9A4E8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#CCBBEF" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          {/* Minimalist connected logistics route network */}
          <path
            d="M34 128 C78 128, 86 85, 130 85 C174 85, 182 42, 226 42"
            stroke="url(#ongoRoute)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M34 62 C78 62, 92 122, 148 122 C188 122, 202 88, 226 88"
            stroke="#B9A4E8"
            strokeOpacity="0.32"
            strokeWidth="1.15"
            strokeDasharray="4 6"
          />
          <circle cx="34" cy="128" r="5" fill="#241C2E" stroke="#B9A4E8" strokeWidth="1.4" />
          <circle cx="130" cy="85" r="7" fill="#241C2E" stroke="#CCBBEF" strokeWidth="1.5" />
          <circle cx="130" cy="85" r="2.5" fill="#CCBBEF" />
          <circle cx="226" cy="42" r="5" fill="#B9A4E8" />
          <circle cx="34" cy="62" r="3.5" fill="#241C2E" stroke="#8E74CC" strokeWidth="1.2" />
          <circle cx="226" cy="88" r="3.5" fill="#241C2E" stroke="#8E74CC" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-[164px] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F4F2F7]/8 bg-gradient-to-br from-[#1B1524] via-[#211A2C] to-[#2C233B] p-5"
    >
      <svg viewBox="0 0 260 170" fill="none" className="h-full w-full max-w-[215px]">
        <defs>
          <linearGradient id="floralLoop" x1="40" y1="20" x2="220" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#CCBBEF" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#8E74CC" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <circle cx="130" cy="85" r="62" stroke="#F4F2F7" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 6" />
        <ellipse cx="130" cy="85" rx="50" ry="23" transform="rotate(0 130 85)" stroke="url(#floralLoop)" strokeWidth="1.15" />
        <ellipse cx="130" cy="85" rx="50" ry="23" transform="rotate(60 130 85)" stroke="#B9A4E8" strokeOpacity="0.6" strokeWidth="1.15" />
        <ellipse cx="130" cy="85" rx="50" ry="23" transform="rotate(120 130 85)" stroke="#8E74CC" strokeOpacity="0.55" strokeWidth="1.15" />
        <circle cx="130" cy="85" r="9" fill="#241C2E" stroke="#B9A4E8" strokeOpacity="0.85" strokeWidth="1.2" />
        <circle cx="130" cy="85" r="3" fill="#B9A4E8" />
      </svg>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#17121C] text-[#F4F2F7] border-t border-[#F4F2F7]/8 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#B9A4E8]">Featured Projects</p>
              <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#F4F2F7] sm:text-4xl">
                Selected work built with purpose.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#A39EB0]">
              Projects combining web engineering with practical, real-world themes.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <Reveal
              key={project.id}
              delayMs={idx * 70}
              className={`flex min-w-0 ${idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <article className="group flex h-full w-full min-w-0 flex-col rounded-2xl border border-[#F4F2F7]/10 bg-[#241C2E] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#B9A4E8]/45">
                <ProjectVisual id={project.id} />

                <div className="mt-5 flex flex-1 flex-col text-left">
                  <div className="space-y-1 text-xs leading-relaxed text-[#A39EB0]">
                    {project.achievement && (
                      <p className="font-medium text-[#B9A4E8]">{project.achievement}</p>
                    )}
                    <p>{project.tags.join(' · ')}</p>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#F4F2F7]">
                    {project.title}
                  </h3>

                  {project.subtitle && (
                    <p className="mt-1 text-sm font-normal leading-snug text-[#CCBBEF]">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="mt-3.5 text-sm leading-[1.7] text-[#F4F2F7]/85">
                    {project.description}
                  </p>

                  {project.features && project.features.length > 0 && (
                    <ul className="mt-4 space-y-2 border-t border-[#F4F2F7]/10 pt-4 text-[0.84rem] leading-[1.6] text-[#A39EB0]">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-[#B9A4E8]/85"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-auto pt-6">
                    <div className="flex min-h-[56px] items-end border-t border-[#F4F2F7]/10 pt-4">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#B9A4E8]/55 bg-[#B9A4E8]/8 px-5 py-2 text-sm font-medium text-[#F4F2F7] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#B9A4E8] hover:text-[#17121C] hover:border-[#B9A4E8]"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="inline-flex min-h-[40px] items-center gap-2 text-xs font-normal text-[#A39EB0]">
                          <Lock className="h-3.5 w-3.5 shrink-0 text-[#B9A4E8]/75" aria-hidden="true" />
                          <span>{project.availabilityNote}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
