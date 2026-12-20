import { ReactNode } from 'react';

export interface SkillLogoItem {
  name: string;
  renderIcon: () => ReactNode;
}

export const SKILL_LOGOS: SkillLogoItem[] = [
  {
    name: 'Java',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          d="M20.5 7.5c2.2 2.4-2.2 4.6-2.4 7.4-.1 1.6 1 2.9 2.4 4.1-2.6-.7-4.7-2.6-4.4-5.2.3-2.7 3.8-4 4.4-6.3Z"
          fill="#E76F00"
        />
        <path
          d="M27.2 5.5c2.8 2.8-2.4 5.8-2.4 9.1 0 1.8 1.2 3.1 2.5 4.4-3-.9-5-3-4.6-6 .4-2.9 4.2-4.8 4.5-7.5Z"
          fill="#E76F00"
        />
        <path
          d="M14 23h18v7c0 4.9-3.9 8.5-9 8.5s-9-3.6-9-8.5v-7Z"
          fill="#5382A1"
        />
        <path
          d="M32 25.5h2.3c2.5 0 4.2 1.6 4.2 3.8s-1.7 3.7-4.2 3.7H32"
          stroke="#5382A1"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse cx="23" cy="23" rx="9" ry="2.2" fill="#6F9FC0" />
        <path
          d="M11 39.2c4.4 2.2 19.6 2.2 24 0"
          stroke="#5382A1"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M15.5 42.3c3.4 1.3 11.6 1.3 15 0"
          stroke="#E76F00"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <rect x="6" y="6" width="36" height="36" rx="5" fill="#F7DF1E" />
        <path
          d="M25.6 33.4c.7 1.2 1.6 2.1 3.3 2.1 1.4 0 2.3-.7 2.3-1.7 0-1.2-.9-1.6-2.5-2.3l-.9-.4c-2.5-1.1-4.1-2.4-4.1-5.2 0-2.6 2-4.6 5.1-4.6 2.2 0 3.8.8 4.9 2.8l-2.7 1.7c-.6-1.1-1.2-1.5-2.2-1.5-1 0-1.7.6-1.7 1.5 0 1 .6 1.4 2.1 2.1l.9.4c2.9 1.2 4.6 2.5 4.6 5.4 0 3.1-2.4 4.8-5.7 4.8-3.2 0-5.3-1.5-6.3-3.5l3-1.6Z"
          fill="#17121C"
        />
        <path
          d="M15.2 33.8c.5.9 1 1.7 2.2 1.7 1.1 0 1.8-.4 1.8-2.1V21.7h3.5v11.8c0 3.6-2.1 5.2-5.2 5.2-2.8 0-4.4-1.4-5.2-3.2l2.9-1.7Z"
          fill="#17121C"
        />
      </svg>
    ),
  },
  {
    name: 'C',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          d="M24 4.5 41 14.3v19.4L24 43.5 7 33.7V14.3L24 4.5Z"
          fill="#283593"
        />
        <path
          d="M24 4.5 41 14.3v19.4L24 24V4.5Z"
          fill="#3949AB"
        />
        <path
          d="M7 33.7V14.3L24 24l17 9.7L24 43.5 7 33.7Z"
          fill="#5C6BC0"
          fillOpacity="0.45"
        />
        <path
          d="M32.4 28.4A9.8 9.8 0 1 1 32.3 19.4l-4.2 2.4a5.1 5.1 0 1 0 .1 4.2l4.2 2.4Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Python',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          d="M23.9 6.5c-8.2 0-7.7 3.6-7.7 3.6v3.7h7.9V15H13.1S7.8 14.4 7.8 22.8s4.6 8.1 4.6 8.1h2.8v-3.9s-.1-4.6 4.5-4.6h7.8s4.4.1 4.4-4.2v-7.1s.7-4.6-8-4.6Zm-4.3 2.7a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Z"
          fill="#3776AB"
        />
        <path
          d="M24.1 41.5c8.2 0 7.7-3.6 7.7-3.6v-3.7h-7.9V33h11s5.3.6 5.3-7.8-4.6-8.1-4.6-8.1h-2.8V21s.1 4.6-4.5 4.6h-7.8s-4.4-.1-4.4 4.2v7.1s-.7 4.6 8 4.6Zm4.3-2.7a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    name: 'React.js',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
        <ellipse cx="24" cy="24" rx="18" ry="7" stroke="#61DAFB" strokeWidth="2.1" />
        <ellipse
          cx="24"
          cy="24"
          rx="18"
          ry="7"
          transform="rotate(60 24 24)"
          stroke="#61DAFB"
          strokeWidth="2.1"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="18"
          ry="7"
          transform="rotate(120 24 24)"
          stroke="#61DAFB"
          strokeWidth="2.1"
        />
      </svg>
    ),
  },
  {
    name: 'HTML5',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path d="M9 6h30l-2.7 31L24 41.5 11.7 37 9 6Z" fill="#E34F26" />
        <path d="M24 8.8v30l9.8-3.4 2.3-26.6H24Z" fill="#EF652A" />
        <path
          d="M15 13h18l-.4 4.2H19.4l.4 4.3h12.4l-1 11.1L24 35l-7.2-2.4-.5-5.6h4.2l.2 2.5 3.3 1 3.3-1 .4-4.2H16.2L15 13Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'CSS3',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path d="M9 6h30l-2.7 31L24 41.5 11.7 37 9 6Z" fill="#1572B6" />
        <path d="M24 8.8v30l9.8-3.4 2.3-26.6H24Z" fill="#33A9DC" />
        <path
          d="M15 13h18l-.4 4.2H19.3l.3 4.1h12.6l-1 11.3L24 35l-7.2-2.4-.5-5.6h4.2l.2 2.5 3.3 1 3.3-1 .4-4.1H16.1l-.4-4.1h12.4l.4-4.1H15.4L15 13Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          d="M24 4.5 41 14.3v19.4L24 43.5 7 33.7V14.3L24 4.5Z"
          fill="#5FA04E"
        />
        <path
          d="M24 4.5 41 14.3v19.4L24 43.5V4.5Z"
          fill="#6FB45C"
        />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14.5"
          fontWeight="700"
          fontFamily="DM Sans, Arial, sans-serif"
          letterSpacing="-0.5"
        >
          JS
        </text>
      </svg>
    ),
  },
  {
    name: 'MongoDB',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          d="M24 5.5c5.8 6.8 10 13.7 10 20.6 0 7.2-4.4 11.8-8.8 13.6L24 43l-1.2-3.3C18.4 37.9 14 33.3 14 26.1 14 19.2 18.2 12.3 24 5.5Z"
          fill="#47A248"
        />
        <path
          d="M24 5.5c5.8 6.8 10 13.7 10 20.6 0 7.2-4.4 11.8-8.8 13.6L24 43V5.5Z"
          fill="#58B659"
        />
        <path d="M24 11v27.5" stroke="#DFF3DE" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Git',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <rect
          x="24"
          y="4.5"
          width="27.5"
          height="27.5"
          rx="3.5"
          transform="rotate(45 24 4.5)"
          fill="#F05032"
        />
        <path
          d="M19.5 13.5 28.5 22.5M23.5 17.5v13"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="23.5" cy="17.5" r="2.6" fill="#FFFFFF" />
        <circle cx="28.5" cy="22.5" r="2.6" fill="#FFFFFF" />
        <circle cx="23.5" cy="30.5" r="2.6" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M24 5.5C13.78 5.5 5.5 13.78 5.5 24c0 8.18 5.3 15.11 12.66 17.56.92.17 1.26-.4 1.26-.89 0-.44-.02-1.9-.02-3.44-5.15 1.12-6.24-2.18-6.24-2.18-.84-2.14-2.06-2.71-2.06-2.71-1.68-1.15.13-1.13.13-1.13 1.86.13 2.84 1.91 2.84 1.91 1.65 2.83 4.33 2.01 5.39 1.54.17-1.2.65-2.01 1.17-2.48-4.11-.47-8.44-2.06-8.44-9.15 0-2.02.72-3.68 1.9-4.97-.19-.47-.83-2.35.18-4.9 0 0 1.55-.5 5.08 1.9a17.6 17.6 0 0 1 9.24 0c3.52-2.4 5.07-1.9 5.07-1.9 1.01 2.55.37 4.43.18 4.9 1.19 1.29 1.9 2.95 1.9 4.97 0 7.11-4.33 8.68-8.46 9.14.66.57 1.26 1.7 1.26 3.43 0 2.48-.02 4.47-.02 5.08 0 .49.33 1.07 1.27.89A18.51 18.51 0 0 0 42.5 24C42.5 13.78 34.22 5.5 24 5.5Z"
          fill="#F4F2F7"
        />
      </svg>
    ),
  },
  {
    name: 'VS Code',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10" aria-hidden="true">
        <path
          d="M34.2 6.8 18.8 20.8 10.6 14.5 7.2 16.4v15.2l3.4 1.9 8.2-6.3 15.4 14 6.6-3.2V10l-6.6-3.2Z"
          fill="#007ACC"
        />
        <path
          d="M34.2 6.8v34.4l6.6-3.2V10l-6.6-3.2Z"
          fill="#1F9CF0"
        />
        <path
          d="M34.2 16.2 22.8 24l11.4 7.8V16.2Z"
          fill="#17121C"
          fillOpacity="0.22"
        />
        <path
          d="M11 19.6 16.4 24 11 28.4v-8.8Z"
          fill="#17121C"
          fillOpacity="0.25"
        />
      </svg>
    ),
  },
];
