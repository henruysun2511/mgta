import styles from "./home.module.css";
export function ZoomIllustration() {
  return (
    <svg viewBox="0 -34 400 310" role="img" aria-label="Lớp học Zoom nhóm nhỏ">
      <defs>
        <symbol id="mgta-zoom-avatar" viewBox="0 0 96 84">
          <circle cx="48" cy="32" r="15" fill="#fff" />
          <path d="M20 84a28 28 0 0 1 56 0z" fill="#fff" />
        </symbol>
      </defs>
      <rect
        x="40"
        y="8"
        width="320"
        height="200"
        rx="14"
        fill="#fff"
        stroke="#2d2540"
        strokeWidth="4"
      />
      <g stroke="#2d2540" strokeWidth="2.5">
        <rect x="54" y="22" width="96" height="84" rx="8" fill="#e88ec6" />
        <rect x="152" y="22" width="96" height="84" rx="8" fill="#69dfe1" />
        <rect x="250" y="22" width="96" height="84" rx="8" fill="#f6c964" />
        <rect x="54" y="110" width="96" height="84" rx="8" fill="#69dfe1" />
        <rect x="152" y="110" width="96" height="84" rx="8" fill="#f6c964" />
        <rect x="250" y="110" width="96" height="84" rx="8" fill="#e88ec6" />
      </g>
      <use href="#mgta-zoom-avatar" x="54" y="22" width="96" height="84" />
      <use href="#mgta-zoom-avatar" x="152" y="22" width="96" height="84" />
      <use href="#mgta-zoom-avatar" x="250" y="22" width="96" height="84" />
      <use href="#mgta-zoom-avatar" x="54" y="110" width="96" height="84" />
      <use href="#mgta-zoom-avatar" x="152" y="110" width="96" height="84" />
      <use href="#mgta-zoom-avatar" x="250" y="110" width="96" height="84" />
      <rect
        x="14"
        y="206"
        width="372"
        height="18"
        rx="9"
        fill="#f6c964"
        stroke="#2d2540"
        strokeWidth="4"
      />
      <g stroke="#2d2540" strokeWidth="3">
        <rect x="262" y="-28" width="104" height="38" rx="19" fill="#e88ec6" />
        <rect x="34" y="238" width="128" height="36" rx="18" fill="#69dfe1" />
      </g>
      <text
        className={styles.handwriting}
        x="314"
        y="-3"
        textAnchor="middle"
        fontSize="22"
        fill="#2d2540"
      >
        Hello!
      </text>
      <text
        className={styles.handwriting}
        x="98"
        y="263"
        textAnchor="middle"
        fontSize="22"
        fill="#2d2540"
      >
        Good job!
      </text>
    </svg>
  );
}

export function TeacherIllustration() {
  return (
    <svg viewBox="0 0 240 300" role="img" aria-label="Cô Trà">
      <g stroke="#2d2540" strokeWidth="3" strokeLinejoin="round">
        <path d="M30 300C30 230 70 205 120 205s90 25 90 95z" fill="#e88ec6" />
        <rect x="105" y="175" width="30" height="42" fill="#f2c3a1" />
        <ellipse cx="120" cy="130" rx="48" ry="56" fill="#ffd9bf" />
        <circle cx="120" cy="46" r="22" fill="#2d2540" />
        <path
          d="M70 125C65 70 100 60 120 60c25 0 56 15 50 65-10-25-30-33-50-33s-40 8-50 33z"
          fill="#2d2540"
        />
        <circle cx="100" cy="130" r="15" fill="#fff" fillOpacity=".5" />
        <circle cx="140" cy="130" r="15" fill="#fff" fillOpacity=".5" />
        <path
          d="M115 130h10M104 156q16 14 32 0"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="46" cy="76" r="32" fill="#f6c964" />
      </g>
      <circle cx="100" cy="130" r="3" fill="#2d2540" />
      <circle cx="140" cy="130" r="3" fill="#2d2540" />
      <text
        x="46"
        y="73"
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill="#2d2540"
      >
        IELTS
      </text>
      <text
        x="46"
        y="89"
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        fill="#2d2540"
      >
        7.0+
      </text>
    </svg>
  );
}

export function NotebookIcon() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <rect
        x="34"
        y="10"
        width="52"
        height="70"
        rx="5"
        fill="#fff"
        stroke="#2d2540"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M44 30h32M44 42h32M44 54h20"
        stroke="#e88ec6"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M80 66l22-30 8 6-22 30-10 4z"
        fill="#f6c964"
        stroke="#2d2540"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <rect
        x="22"
        y="16"
        width="76"
        height="58"
        rx="6"
        fill="#fff"
        stroke="#2d2540"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <rect
        x="22"
        y="16"
        width="76"
        height="16"
        rx="6"
        fill="#f6c964"
        stroke="#2d2540"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <text
        x="60"
        y="63"
        textAnchor="middle"
        fontSize="28"
        fontWeight="800"
        fill="#2d2540"
      >
        12
      </text>
    </svg>
  );
}

export function ClockIcon() {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <circle
        cx="60"
        cy="45"
        r="32"
        fill="#fff"
        stroke="#2d2540"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M60 25v21l14 8"
        fill="none"
        stroke="#2d2540"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="60" cy="45" r="4" fill="#e88ec6" />
    </svg>
  );
}

export function ClockTower() {
  return (
    <svg className={styles.tower} viewBox="0 0 100 260" aria-hidden="true">
      <g stroke="#2d2540" strokeWidth="3" strokeLinejoin="round">
        <path d="M30 70h40v180H30z" fill="#fff" />
        <path d="M24 70h52V54H24z" fill="#69dfe1" />
        <path d="M30 54L50 6l20 48z" fill="#e88ec6" />
        <circle cx="50" cy="104" r="17" fill="#fff" />
        <path
          d="M50 92v13l8 5M40 150v40M50 150v40M60 150v40"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M20 250h60" />
      </g>
    </svg>
  );
}
