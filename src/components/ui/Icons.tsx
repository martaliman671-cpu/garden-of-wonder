/**
 * SVG-иконки в стиле Gardens by the Bay для бренда Garden of Wonder (1:1).
 */

interface IconProps {
  className?: string;
  "aria-hidden"?: boolean;
}

/** Логотип Gardens by the Bay: символ (розовый) + текст. */
export function LogoIcon({ className = "h-9 w-auto" }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      style={{ flexShrink: 0, display: "block" }}
    >
      {/* Символ: стилизованный цветок/стрекоза — два крыла, центральные штрихи, точка */}
      <g fill="#e6007e" stroke="#e6007e" strokeLinecap="round">
        {/* Верхнее крыло/лепесток */}
        <path
          d="M22 20c-2-4-6-6-10-5-2 .5-3 2-2.5 4 .6 2 2.5 3 5 2.5 3-.5 6-2 7.5-1.5z"
          fill="#e6007e"
        />
        {/* Нижнее крыло/лепесток */}
        <path
          d="M20 24c-1.5 3-2 7 .5 9.5 1.5 1.5 4 1 5-1 1-2 0-5-1.5-7-1-1.5-3-1.5-4-.5z"
          fill="#e6007e"
        />
        {/* Центральные штрихи */}
        <path
          d="M14 14c2-1 6-.5 8 1M16 20c2 0 5 .5 6 2M12 26c1.5 .5 4 0 6-1"
          strokeWidth="1.1"
          fill="none"
          opacity="0.85"
        />
        {/* Точка */}
        <circle cx="20" cy="18" r="1.6" fill="#e6007e" />
      </g>
      {/* Текст: Gardens */}
      <text
        x="50"
        y="18"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontSize="17"
        fontWeight="600"
        fill="#5a5a5a"
        style={{ letterSpacing: "-0.02em" }}
      >
        Gardens
      </text>
      {/* Текст: by the Bay */}
      <text
        x="50"
        y="35"
        fontFamily="system-ui, -apple-system, 'Segoe UI', sans-serif"
        fontSize="13"
        fontWeight="500"
        fill="#5a5a5a"
        style={{ letterSpacing: "0.02em" }}
      >
        by the Bay
      </text>
    </svg>
  );
}

/** Иконка пользователя (Member Login) */
export function PersonIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );
}

/** Поиск */
export function SearchIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

/** Traveller's Choice: карта + метка + «звёздочки» */
export function MapChoiceIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 14l4-8 6 4 6-4 4 8v14l-6 4-8-2-6 2-4-6V14z" />
      <circle cx="20" cy="14" r="3" fill="currentColor" stroke="none" />
      <path d="M14 8l1 1M26 8l-1 1M12 20l1.5 1.5M28 20l-1.5 1.5" strokeWidth="1" />
    </svg>
  );
}

/** Посетители: человек + камера / силуэт на фоне деревьев */
export function VisitorsIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="14" cy="10" r="4" />
      <path d="M6 28c0-4 3-6 8-6s8 2 8 6" />
      <rect x="22" y="12" width="12" height="8" rx="1" />
      <circle cx="28" cy="16" r="2.5" />
      <path d="M26 24v4h4v-4M28 22v-2" />
      <path d="M30 32H18l-2-4h16l-2 4z" />
    </svg>
  );
}

/** Топ-10 Instagrammable: телефон с сердечками */
export function PhoneHeartsIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="10" y="4" width="20" height="28" rx="2" />
      <path d="M15 32h10" />
      <path d="M20 10v2M18 14c0 1.5 1 2 2 2s2-.5 2-2c0-1.2-1.5-2.5-2-3-.5.5-2 1.8-2 3z" fill="currentColor" stroke="none" />
      <path d="M22 18l1 1 2-2" strokeWidth="1.2" />
    </svg>
  );
}

/** Листья / растения */
export function LeafBranchIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 36V12c0-4-3-8-8-8M20 12c0-4 3-8 8-8" />
      <path d="M12 12c0 6 4 10 8 14 4-4 8-8 8-14M12 12c4 2 8 2 16 0" />
      <path d="M20 20v16" />
    </svg>
  );
}

/** Метка на карте (Directions) */
export function LocationPinIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

/** Часы (Opening hours) */
export function ClockIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

/** Предупреждение (Alert) */
export function AlertIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4M12 16h.01" />
    </svg>
  );
}

/** Декоративный цветочный узор для кнопки CTA (один экземпляр на странице) */
export function FloralPatternSVG() {
  return (
    <svg
      width="100%"
      height="100%"
      preserveAspectRatio="none"
      viewBox="0 0 120 60"
      className="absolute inset-0 rounded overflow-hidden opacity-20 pointer-events-none"
      aria-hidden
    >
      <defs>
        <pattern id="floral-petals-cta" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M15 4c0 0-2 3-2 6s1 5 2 5 2-2 2-5-2-6-2-6z" fill="currentColor" />
          <path d="M15 26c0 0 2-3 2-6s-1-5-2-5-2 2-2 5 2 6 2 6z" fill="currentColor" />
          <path d="M4 15c0 0 3-2 6-2s5 1 5 2-2 2-5 2-6 2-6-2z" fill="currentColor" />
          <path d="M26 15c0 0-3-2-6-2s-5 1-5 2 2 2 5 2 6 2 6-2z" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#floral-petals-cta)" fillOpacity="0.35" />
    </svg>
  );
}
