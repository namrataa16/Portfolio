import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { SITE } from '../data/portfolio';
import { Reveal } from './Reveal';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#17121C] text-[#F4F2F7] py-20 lg:py-24 section-plum-wash"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-5">
              <p className="text-sm font-medium text-[#B9A4E8]">Contact</p>
              <h2 className="mt-2 font-serif text-3xl font-medium leading-[1.2] tracking-[-0.015em] text-[#F4F2F7] sm:text-4xl">
                Let&apos;s Connect
              </h2>
              <p className="mt-4 max-w-sm text-base leading-[1.7] text-[#A39EB0]">
                Open to conversations about internships, software development opportunities, and
                collaborative projects.
              </p>
            </div>

            <div className="min-w-0 divide-y divide-[#F4F2F7]/12 border-y border-[#F4F2F7]/12 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4 py-6 sm:flex-nowrap">
                <a
                  href={`mailto:${SITE.email}`}
                  className="group flex min-w-0 flex-1 items-center gap-4 text-[#F4F2F7] transition-colors hover:text-[#B9A4E8]"
                >
                  <Mail className="h-5 w-5 shrink-0 text-[#B9A4E8]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#A39EB0]">Email</p>
                    <p className="break-all text-base font-medium leading-snug sm:break-normal sm:truncate sm:text-lg">
                      {SITE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#F4F2F7]/18 px-3.5 py-1.5 text-xs font-medium text-[#F4F2F7]/90 whitespace-nowrap shrink-0 transition-colors hover:border-[#B9A4E8]/65 hover:text-[#B9A4E8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#B9A4E8]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-6 text-[#F4F2F7] transition-colors hover:text-[#B9A4E8]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <Github className="h-5 w-5 shrink-0 text-[#B9A4E8]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#A39EB0]">GitHub</p>
                    <p className="truncate text-base font-medium leading-snug sm:text-lg">
                      {SITE.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#A39EB0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B9A4E8]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={SITE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-6 text-[#F4F2F7] transition-colors hover:text-[#B9A4E8]"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <Linkedin className="h-5 w-5 shrink-0 text-[#B9A4E8]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#A39EB0]">LinkedIn</p>
                    <p className="truncate text-base font-medium leading-snug sm:text-lg">
                      {SITE.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#A39EB0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B9A4E8]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
