import { SITE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#17121C] border-t border-[#F4F2F7]/10 text-[#A39EB0]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <a
            href="#home"
            className="font-serif text-base font-medium tracking-[0.12em] text-[#F4F2F7] transition-colors hover:text-[#B9A4E8]"
          >
            {SITE.brand}
          </a>
          <span className="hidden text-[#F4F2F7]/20 sm:inline" aria-hidden="true">·</span>
          <p className="text-xs text-[#A39EB0]">
            © {year} {SITE.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-[#A39EB0]">
          <a
            href={`mailto:${SITE.email}`}
            className="transition-colors hover:text-[#F4F2F7] whitespace-nowrap shrink-0"
          >
            Email
          </a>
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F2F7] whitespace-nowrap shrink-0"
          >
            GitHub
          </a>
          <a
            href={SITE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#F4F2F7] whitespace-nowrap shrink-0"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
