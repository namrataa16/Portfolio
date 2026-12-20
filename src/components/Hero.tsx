import { ArrowDownRight } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#17121C] hero-ambient border-b border-[#F4F2F7]/8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
        <div className="hero-fade-in lg:col-span-7">
          <p className="text-sm font-normal tracking-[0.04em] text-[#B9A4E8]">
            Hello, I&apos;m
          </p>

          <h1
            className="mt-3 font-serif font-medium tracking-[-0.02em] text-[#F4F2F7] leading-[1.12]"
            style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.75rem)' }}
          >
            Namrata Sahane.
          </h1>

          <p className="mt-4 text-base font-normal text-[#CCBBEF] sm:text-lg">
            Computer Engineering Student <span className="mx-2 text-[#A39EB0]/60" aria-hidden="true">|</span> Aspiring Software Developer
          </p>

          <p className="mt-7 font-serif text-xl italic text-[#F4F2F7]/90 sm:text-2xl">
            &ldquo;Building ideas into digital experiences.&rdquo;
          </p>

          <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#A39EB0]">
            I enjoy turning thoughtful concepts into clean, practical web applications—combining
            structured problem-solving with an eye for clarity, usability, and meaningful software
            solutions.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#B9A4E8] px-6 py-2.5 text-sm font-medium text-[#17121C] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#CCBBEF]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#F4F2F7]/25 px-6 py-2.5 text-sm font-medium text-[#F4F2F7] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#B9A4E8] hover:text-[#B9A4E8]"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-fade-in-delayed hidden lg:col-span-5 lg:flex lg:items-center lg:justify-end" aria-hidden="true">
          <div className="relative flex aspect-square w-full max-w-[360px] items-center justify-center">
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#B9A4E8]/18 via-[#8E74CC]/10 to-transparent blur-2xl" />
            <svg
              viewBox="0 0 360 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative h-full w-full"
            >
              <defs>
                <linearGradient id="plumPetalPrimary" x1="60" y1="40" x2="300" y2="320" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#CCBBEF" stopOpacity="0.88" />
                  <stop offset="55%" stopColor="#B9A4E8" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#8E74CC" stopOpacity="0.16" />
                </linearGradient>
                <linearGradient id="plumPetalSecondary" x1="300" y1="60" x2="70" y2="300" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#B9A4E8" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#6D579F" stopOpacity="0.18" />
                </linearGradient>
                <radialGradient id="plumCore" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#241C2E" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#17121C" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="180" cy="180" r="146" stroke="#F4F2F7" strokeOpacity="0.08" strokeWidth="1" />
              <circle cx="180" cy="180" r="112" stroke="#B9A4E8" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 7" />
              <circle cx="180" cy="180" r="76" fill="url(#plumCore)" stroke="#B9A4E8" strokeOpacity="0.24" strokeWidth="1" />

              <ellipse
                cx="180"
                cy="180"
                rx="132"
                ry="56"
                transform="rotate(-32 180 180)"
                stroke="url(#plumPetalPrimary)"
                strokeWidth="1.25"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="132"
                ry="56"
                transform="rotate(32 180 180)"
                stroke="url(#plumPetalSecondary)"
                strokeWidth="1.25"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="102"
                ry="38"
                transform="rotate(90 180 180)"
                stroke="#F4F2F7"
                strokeOpacity="0.18"
                strokeWidth="1"
              />

              <path
                d="M180 128 C196 154, 206 164, 232 180 C206 196, 196 206, 180 232 C164 206, 154 196, 128 180 C154 164, 164 154, 180 128 Z"
                fill="#241C2E"
                fillOpacity="0.72"
                stroke="url(#plumPetalPrimary)"
                strokeWidth="1.2"
              />
              <circle cx="180" cy="180" r="4.5" fill="#B9A4E8" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
