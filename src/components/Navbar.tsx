import { useEffect, useState } from 'react';
import { Check, Download, ExternalLink, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    setActiveId(id);
  };

  const handleDownloadResume = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(SITE.resumePath, { cache: 'no-store' });
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('pdf')) {
        throw new Error('Resume PDF unavailable');
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = SITE.resumeFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2000);
    } catch {
      const fallback = document.createElement('a');
      fallback.href = SITE.resumePath;
      fallback.target = '_blank';
      fallback.rel = 'noopener noreferrer';
      document.body.appendChild(fallback);
      fallback.click();
      document.body.removeChild(fallback);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#17121C]/95 backdrop-blur-md border-b border-[#F4F2F7]/10'
          : 'bg-[#17121C] border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="font-serif text-xl font-medium tracking-[0.12em] text-[#F4F2F7] whitespace-nowrap shrink-0 transition-colors hover:text-[#B9A4E8]"
        >
          {SITE.brand}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-normal text-[#A39EB0]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F4F2F7] ${
                  isActive ? 'text-[#F4F2F7]' : ''
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#B9A4E8] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="inline-flex h-[40px] items-center overflow-hidden rounded-full border border-[#B9A4E8]/55 bg-[#B9A4E8]/10 text-[#F4F2F7] shrink-0">
            <a
              href={SITE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF in a new tab"
              className="inline-flex h-full items-center gap-1.5 px-4 text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:bg-[#B9A4E8] hover:text-[#17121C]"
            >
              <span>Resume</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <span aria-hidden="true" className="h-4 w-px bg-[#B9A4E8]/35" />

            <button
              type="button"
              onClick={handleDownloadResume}
              disabled={downloading}
              aria-label="Download Resume PDF"
              title="Download Resume"
              className="inline-flex h-full w-10 items-center justify-center transition-colors duration-200 hover:bg-[#B9A4E8] hover:text-[#17121C] disabled:opacity-60"
            >
              {downloaded ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F2F7]/15 text-[#F4F2F7] transition-colors hover:border-[#B9A4E8]/60 hover:text-[#B9A4E8] lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#F4F2F7]/10 bg-[#17121C] px-6 py-4 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#F4F2F7]/10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-[44px] items-center justify-between text-base transition-colors ${
                    isActive ? 'text-[#B9A4E8] font-medium' : 'text-[#F4F2F7]/85 hover:text-[#F4F2F7]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
