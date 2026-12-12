import type { EmptyStateModule, EmptyStateTone } from './types';

interface TonePalette {
  bg: string;
  stroke: string;
  accent: string;
  soft: string;
}

const TONE_PALETTES: Record<EmptyStateTone, TonePalette> = {
  neutral: {
    bg: '#F1F5F9',
    stroke: '#475569',
    accent: '#64748B',
    soft: '#CBD5E1',
  },
  indigo: {
    bg: '#EEF2FF',
    stroke: '#4338CA',
    accent: '#6366F1',
    soft: '#C7D2FE',
  },
  emerald: {
    bg: '#ECFDF5',
    stroke: '#047857',
    accent: '#10B981',
    soft: '#A7F3D0',
  },
  amber: {
    bg: '#FFFBEB',
    stroke: '#B45309',
    accent: '#F59E0B',
    soft: '#FDE68A',
  },
  rose: {
    bg: '#FFF1F2',
    stroke: '#BE123C',
    accent: '#F43F5E',
    soft: '#FECDD3',
  },
  sky: {
    bg: '#F0F9FF',
    stroke: '#0369A1',
    accent: '#0EA5E9',
    soft: '#BAE6FD',
  },
};

export interface ModuleIllustrationProps {
  module?: EmptyStateModule;
  tone?: EmptyStateTone;
  mode?: 'empty' | 'error' | 'invalid';
  compact?: boolean;
}

/**
 * Contextual, zero-dependency SVG illustrations tailored to each of the five modules
 * plus error and invalid-input states.
 */
export function ModuleIllustration({
  module = 'custom',
  tone = 'indigo',
  mode = 'empty',
  compact = false,
}: ModuleIllustrationProps) {
  const palette =
    mode === 'error'
      ? TONE_PALETTES.rose
      : mode === 'invalid'
        ? TONE_PALETTES.amber
        : TONE_PALETTES[tone];

  const sizeClass = compact ? 'h-14 w-14' : 'h-24 w-24';

  if (mode === 'error') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden="true"
        className={sizeClass}
      >
        <circle cx="48" cy="48" r="42" fill={palette.bg} />
        <circle cx="48" cy="48" r="31" fill="white" stroke={palette.soft} strokeWidth="2" />
        <path
          d="M48 31L65 61H31L48 31Z"
          fill={palette.bg}
          stroke={palette.stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M48 42V51" stroke={palette.stroke} strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="48" cy="56" r="1.75" fill={palette.stroke} />
      </svg>
    );
  }

  if (mode === 'invalid') {
    return (
      <svg
        viewBox="0 0 96 96"
        fill="none"
        aria-hidden="true"
        className={sizeClass}
      >
        <circle cx="48" cy="48" r="42" fill={palette.bg} />
        <rect
          x="23"
          y="29"
          width="50"
          height="38"
          rx="8"
          fill="white"
          stroke={palette.stroke}
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
        <path d="M35 44H61" stroke={palette.soft} strokeWidth="3" strokeLinecap="round" />
        <path d="M35 53H51" stroke={palette.soft} strokeWidth="3" strokeLinecap="round" />
        <circle cx="65" cy="57" r="10" fill={palette.accent} />
        <path
          d="M61.5 53.5L68.5 60.5M68.5 53.5L61.5 60.5"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  switch (module) {
    case 'inbox':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={sizeClass}>
          <circle cx="48" cy="48" r="42" fill={palette.bg} />
          <rect
            x="21"
            y="29"
            width="54"
            height="38"
            rx="8"
            fill="white"
            stroke={palette.stroke}
            strokeWidth="2.2"
          />
          <path
            d="M23 35L45.3 49.4C46.9 50.4 49.1 50.4 50.7 49.4L73 35"
            stroke={palette.stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="71" cy="27" r="9" fill={palette.accent} />
          <path
            d="M67.5 27L70 29.5L74.5 24.5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'analytics':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={sizeClass}>
          <circle cx="48" cy="48" r="42" fill={palette.bg} />
          <rect
            x="20"
            y="25"
            width="56"
            height="46"
            rx="8"
            fill="white"
            stroke={palette.stroke}
            strokeWidth="2.2"
          />
          <path d="M29 60H67" stroke={palette.soft} strokeWidth="2" strokeLinecap="round" />
          <rect x="31" y="47" width="7" height="13" rx="2" fill={palette.soft} />
          <rect x="44.5" y="39" width="7" height="21" rx="2" fill={palette.accent} opacity="0.7" />
          <rect x="58" y="33" width="7" height="27" rx="2" fill={palette.soft} />
          <path
            d="M31 41L46 33L61 36"
            stroke={palette.stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="3 3"
          />
        </svg>
      );

    case 'search':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={sizeClass}>
          <circle cx="48" cy="48" r="42" fill={palette.bg} />
          <rect
            x="21"
            y="26"
            width="42"
            height="44"
            rx="7"
            fill="white"
            stroke={palette.soft}
            strokeWidth="2"
          />
          <path d="M29 37H53" stroke={palette.soft} strokeWidth="3" strokeLinecap="round" />
          <path d="M29 46H47" stroke={palette.soft} strokeWidth="3" strokeLinecap="round" />
          <path d="M29 55H41" stroke={palette.soft} strokeWidth="3" strokeLinecap="round" />
          <circle
            cx="57"
            cy="53"
            r="13"
            fill="white"
            stroke={palette.stroke}
            strokeWidth="2.5"
          />
          <path
            d="M66.5 62.5L75 71"
            stroke={palette.stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="57" cy="53" r="6" fill={palette.bg} />
        </svg>
      );

    case 'team':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={sizeClass}>
          <circle cx="48" cy="48" r="42" fill={palette.bg} />
          <circle
            cx="39"
            cy="39"
            r="9"
            fill="white"
            stroke={palette.stroke}
            strokeWidth="2.2"
          />
          <path
            d="M24 63C24 55.8 30.2 51 39 51C47.8 51 54 55.8 54 63"
            fill="white"
            stroke={palette.stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="64"
            cy="43"
            r="11"
            fill="white"
            stroke={palette.accent}
            strokeWidth="2.2"
            strokeDasharray="3.5 3"
          />
          <path
            d="M64 38.5V47.5M59.5 43H68.5"
            stroke={palette.accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'billing':
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={sizeClass}>
          <circle cx="48" cy="48" r="42" fill={palette.bg} />
          <rect
            x="24"
            y="24"
            width="48"
            height="48"
            rx="8"
            fill="white"
            stroke={palette.stroke}
            strokeWidth="2.2"
          />
          <path d="M33 36H53" stroke={palette.stroke} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M33 46H63" stroke={palette.soft} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M33 54H57" stroke={palette.soft} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="33" y="60" width="16" height="5" rx="2.5" fill={palette.accent} opacity="0.8" />
          <circle cx="64" cy="34" r="6" fill={palette.bg} stroke={palette.accent} strokeWidth="2" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={sizeClass}>
          <circle cx="48" cy="48" r="42" fill={palette.bg} />
          <rect
            x="25"
            y="27"
            width="46"
            height="42"
            rx="9"
            fill="white"
            stroke={palette.stroke}
            strokeWidth="2.2"
          />
          <circle cx="48" cy="48" r="8" fill={palette.soft} />
        </svg>
      );
  }
}
