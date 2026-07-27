import type { FC } from "react";

type IconProps = { className?: string };

const JsIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="3" fill="#F7DF1E" />
    <path d="M6.5 18.5L8.2 13.2C8.2 13.2 8.3 12.7 7.8 12.3C7.3 11.9 6.7 12.3 6.7 12.3L3.5 18.5" fill="#323330" />
    <path d="M10.5 18.5L12.2 13.2C12.2 13.2 12.3 12.7 11.8 12.3C11.3 11.9 10.7 12.3 10.7 12.3L7.5 18.5" fill="#323330" />
    <path d="M14.5 18.5L16.2 13.2C16.2 13.2 16.3 12.7 15.8 12.3C15.3 11.9 14.7 12.3 14.7 12.3L11.5 18.5" fill="#323330" />
    <path d="M16 8H20L19.5 9.5C19.5 9.5 18.8 11.8 18 12.3C17.4 12.6 17.1 12 17.1 12L18.5 8.2C18.5 8.2 18.6 7.8 18.2 7.6C17.8 7.4 17.3 7.9 17.3 7.9L14.5 8" fill="#323330" />
  </svg>
);

const PythonIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M11.998 2C6.478 2 6 4.236 6 5.5V8h6.05v1H4.5C2.015 9 2 11.525 2 12.5V18c0 2.485 2.015 4 4.5 4h3v-2.5c0-1.5 1-2.5 2.5-2.5h5c1.5 0 2.5-1 2.5-2.5V5.5C19.5 3.015 17.515 2 15.498 2h-3.5z" fill="#3776AB" />
    <path d="M12.002 22c5.52 0 6-2.236 6-3.5V16h-6.05v-1H19.5c2.485 0 2.5-2.525 2.5-3.5V6c0-2.485-2.015-4-4.5-4h-3v2.5c0 1.5-1 2.5-2.5 2.5h-5c-1.5 0-2.5 1-2.5 2.5v8c0 2.485 2.015 4 4.5 4h3.5z" fill="#FFD43B" />
    <circle cx="9.5" cy="5.5" r="1.2" fill="#3776AB" />
    <circle cx="14.5" cy="18.5" r="1.2" fill="#FFD43B" />
  </svg>
);

const JavaIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M8.5 18.5C8.5 18.5 9.5 16.5 7 14C4.5 11.5 5 8 5 8L7 8.5C7 8.5 7.2 10.5 9 12C10.8 13.5 12 12 12 12L8.5 18.5Z" fill="#ED8B00" />
    <path d="M15.5 18.5C15.5 18.5 14.5 16.5 17 14C19.5 11.5 19 8 19 8L17 8.5C17 8.5 16.8 10.5 15 12C13.2 13.5 12 12 12 12L15.5 18.5Z" fill="#ED8B00" />
    <path d="M10 20C10 20 11 19 12 19C13 19 14 20 14 20L13.5 22L10.5 22L10 20Z" fill="#ED8B00" />
    <text x="9" y="16" fontFamily="serif" fontSize="7" fontWeight="bold" fill="#ED8B00">J</text>
  </svg>
);

const CppIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M2 3H9L7 5H3C2.45 5 2 5.45 2 6V9H4V6.5L5.5 5H9V7H6.5L5 8.5V15.5L6.5 17H9V19H5L3 17V18C3 18.55 3.45 19 4 19H8.5L7 21H2V19C0.9 19 0 18.1 0 17V5C0 3.9 0.9 3 2 3Z" fill="#00599C" />
    <text x="4" y="14" fontFamily="monospace" fontSize="6" fontWeight="bold" fill="#659AD2">C++</text>
    <path d="M15 3H22C23.1 3 24 3.9 24 5V17C24 18.1 23.1 19 22 19H15.5L17 21H12V19C12 18.45 12.45 18 13 18H17V15.5L15.5 17H13V7H17L18.5 5.5V8H21V5C21 4.45 20.55 4 20 4H16L14 6V5C14 4.45 14.45 4 15 4" fill="#659AD2" />
  </svg>
);

const TsIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="3" fill="#3178C6" />
    <path d="M5 12V18H7.5V12H5Z" fill="white" />
    <path d="M9 18H11.5L14 12L2.5 12L2.5 10L14 10L14 12" fill="white" />
    <path d="M15 18L16.5 14L18 18H20.5L18 10H15.5L13 18H15Z" fill="white" opacity="0.7" />
    <path d="M16.5 11.5L18 15.5L19.5 11.5H16.5Z" fill="white" />
  </svg>
);

const CsharpIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M11.92 2C6.39 2 6 4.42 6 5.7V8.5H6.08C6.08 8.5 4 8.5 4 12.5C4 16.5 6.08 16.5 6.08 16.5H7V19C7 19.55 7.45 20 8 20C8.55 20 9 19.55 9 19V16.5H11V19C11 19.55 11.45 20 12 20C12.55 20 13 19.55 13 19V5.5C13 4.67 12.33 4 11.5 4H8.5C8.5 4 8.5 5.5 6.5 5.5C6.5 5.5 6.5 4 8.5 4C10.99 4 13 5.5 13 8H15V5.7C15 3.5 14.2 2 11.92 2Z" fill="#68217A" />
    <text x="7" y="14" fontFamily="monospace" fontSize="7" fontWeight="bold" fill="#9B4F96">C#</text>
  </svg>
);

const GoIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M1 6C1 6 3.5 3 8 3C12.5 3 14 6 14 6V8H1V6Z" fill="#00ADD8" />
    <path d="M14 8C14 8 16 5.5 20 5.5C24 5.5 24 8 24 8V10H14V8Z" fill="#00ADD8" />
    <path d="M3 10H13V20C13 22 11 22 11 22H5C3 22 3 20 3 20V10Z" fill="#00ADD8" />
    <circle cx="6.5" cy="14.5" r="1.5" fill="white" />
    <path d="M16 10H23C23 10 23 20 19 21C15 22 16 20 16 20V10Z" fill="#00ADD8" />
    <circle cx="19.5" cy="15.5" r="1.5" fill="white" />
  </svg>
);

const RustIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="12" cy="12" r="10" fill="#CE422B" />
    <path d="M7 17L9 12L7 7H9L11 10L13 7H15L13 12L15 17H13L11 14L9 17H7Z" fill="white" opacity="0.9" />
    <path d="M5 12H7M17 12H19M12 5V7M12 17V19" stroke="white" strokeWidth="1" opacity="0.5" />
  </svg>
);

const PhpIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <ellipse cx="12" cy="14" rx="8" ry="6" fill="#777BB4" />
    <text x="7" y="16" fontFamily="monospace" fontSize="7" fontWeight="bold" fill="white">PHP</text>
    <path d="M7 8L8 12" stroke="#777BB4" strokeWidth="2" />
  </svg>
);

const SqlIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <ellipse cx="12" cy="5" rx="8" ry="3" fill="#336791" />
    <path d="M4 5V19C4 20.66 7.58 22 12 22C16.42 22 20 20.66 20 19V5" stroke="#336791" strokeWidth="0" fill="#336791" opacity="0.8" />
    <path d="M4 12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12" stroke="white" strokeWidth="1" fill="none" opacity="0.4" />
    <text x="5.5" y="18" fontFamily="monospace" fontSize="6" fontWeight="bold" fill="white">SQL</text>
  </svg>
);

const ReactIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <ellipse cx="12" cy="12" rx="2" ry="2" fill="#61DAFB" />
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(0 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.2" fill="none" transform="rotate(120 12 12)" />
  </svg>
);

const NextjsIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <circle cx="12" cy="12" r="10" fill="#000" stroke="#333" strokeWidth="0.5" />
    <path d="M9 8V16L16 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 8V16" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
  </svg>
);

const TailwindIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M7 6C5.5 6 4.5 7.5 3 9C4.5 9 6 9 7.5 10.5C9 12 9 15 7.5 16.5C6 18 4 18 2.5 18C2.5 18 4 18 5.5 19.5C7 21 9 21 10.5 19.5C12 18 12 15 10.5 13.5C9 12 7.5 12 6 10.5C4.5 9 3 9 1.5 9" fill="#06B6D4" />
    <path d="M17 6C15.5 6 14.5 7.5 13 9C14.5 9 16 9 17.5 10.5C19 12 19 15 17.5 16.5C16 18 14 18 12.5 18C12.5 18 14 18 15.5 19.5C17 21 19 21 20.5 19.5C22 18 22 15 20.5 13.5C19 12 17.5 12 16 10.5C14.5 9 13 9 11.5 9" fill="#06B6D4" />
  </svg>
);

const NodejsIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" fill="#339933" />
    <path d="M12 2L3 7V17L12 22L21 17V7L12 2Z" stroke="#2D7D2D" strokeWidth="0.5" fill="none" />
    <text x="8" y="16" fontFamily="monospace" fontSize="7" fontWeight="bold" fill="white">JS</text>
  </svg>
);

const ExpressIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="3" fill="#333" />
    <text x="3.5" y="16" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#fff">ex</text>
    <path d="M20 6V18" stroke="#fff" strokeWidth="1.5" opacity="0.3" />
  </svg>
);

const DjangoIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M7 4H12C15.31 4 18 6.69 18 10V14C18 17.31 15.31 20 12 20H7V4Z" fill="#092E20" />
    <text x="9" y="15" fontFamily="sans-serif" fontSize="6" fontWeight="bold" fill="#44B78B">dj</text>
  </svg>
);

const FlaskIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M9 3V10L4 19C3.5 20 4.2 21 5.5 21H18.5C19.8 21 20.5 20 20 19L15 10V3" stroke="#666" strokeWidth="1.5" fill="none" />
    <path d="M9 3H15" stroke="#666" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M4 19L8 11L12 17L16 11L20 19" fill="#44B78B" opacity="0.3" />
    <circle cx="10" cy="16" r="1" fill="#44B78B" />
    <circle cx="14" cy="15" r="0.8" fill="#44B78B" />
  </svg>
);

const MongoIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M12 2C12 2 8 6 8 12C8 18 12 22 12 22C12 22 16 18 16 12C16 6 12 2 12 2Z" fill="#47A248" />
    <path d="M6 8C6 8 4 11 4 14C4 17 6 20 8 21" stroke="#47A248" strokeWidth="1.5" fill="none" />
    <path d="M18 8C18 8 20 11 20 14C20 17 18 20 16 21" stroke="#47A248" strokeWidth="1.5" fill="none" />
    <path d="M12 2L6 8M12 2L18 8" stroke="#47A248" strokeWidth="1" opacity="0.5" />
  </svg>
);

const PostgresIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <ellipse cx="12" cy="6" rx="7" ry="3" fill="#336791" />
    <path d="M5 6V18C5 19.66 8.13 21 12 21C15.87 21 19 19.66 19 18V6" fill="#336791" opacity="0.85" />
    <path d="M5 13C5 14.66 8.13 16 12 16C15.87 16 19 14.66 19 13" stroke="white" strokeWidth="0.8" fill="none" opacity="0.3" />
    <text x="8.5" y="19" fontFamily="serif" fontSize="5" fontWeight="bold" fill="white" opacity="0.8">PG</text>
  </svg>
);

const MysqlIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <ellipse cx="12" cy="5" rx="8" ry="3" fill="#4479A1" />
    <path d="M4 5V18C4 19.66 7.58 21 12 21C16.42 21 20 19.66 20 18V5" fill="#4479A1" opacity="0.85" />
    <path d="M4 12C4 13.66 7.58 15 12 15C16.42 15 20 13.66 20 12" stroke="white" strokeWidth="0.8" fill="none" opacity="0.3" />
    <path d="M15 3L18 7M18 3L15 7" stroke="#4479A1" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const RedisIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M4 8L8 4L12 2L16 4L20 8V12L16 16L12 18L8 16L4 12V8Z" fill="#DC382D" />
    <path d="M4 8L8 12L12 10L16 12L20 8" stroke="white" strokeWidth="0.8" fill="none" opacity="0.3" />
    <path d="M8 12L12 16L16 12" stroke="white" strokeWidth="0.8" fill="none" opacity="0.3" />
    <text x="8.5" y="13" fontFamily="monospace" fontSize="5" fontWeight="bold" fill="white">R</text>
  </svg>
);

const DockerIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M3 12C3 12 3 8 8 8C13 8 13 10 16 10C19 10 21 8 21 8V14C21 14 20 18 14 18C10 18 9 15 6 15C3 15 3 12 3 12Z" fill="#2496ED" />
    <path d="M6 12H8M10 12H12M14 12H16" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
    <circle cx="19" cy="10" r="1" fill="#2496ED" />
  </svg>
);

const GitIcon: FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M21.6 11.2L13.1 2.7C12.7 2.3 12.1 2.1 11.5 2.1L10.5 2.1C9.9 2.1 9.3 2.3 8.9 2.7L7.3 4.3L9.1 6.1C9.6 5.8 10.3 5.9 10.7 6.3L10.7 6.3C10.9 6.5 11 6.7 11 7V7.3L7.7 7.3C7.1 7.3 6.6 7.8 6.6 8.4C6.6 9 7.1 9.5 7.7 9.5H8V10.7C8 11.3 7.5 11.8 6.9 11.8C6.3 11.8 5.8 11.3 5.8 10.7V9.1C5.8 8 4.9 7.1 3.8 7.1C2.7 7.1 1.8 8 1.8 9.1V10.7C1.8 12.3 2.5 13.8 3.7 14.8L3.7 14.8C4.2 16.7 5.9 18.1 8 18.4V19.6C8 20.7 8.9 21.6 10 21.6H14C15.1 21.6 16 20.7 16 19.6V18.2C18 17.8 19.6 16.3 19.9 14.4L22.2 12.1C22.6 11.7 22.6 11.2 21.6 11.2Z" fill="#F05032" />
  </svg>
);

const iconComponents: Record<string, FC<IconProps>> = {
  javascript: JsIcon,
  python: PythonIcon,
  java: JavaIcon,
  cpp: CppIcon,
  typescript: TsIcon,
  csharp: CsharpIcon,
  go: GoIcon,
  rust: RustIcon,
  php: PhpIcon,
  sql: SqlIcon,
  react: ReactIcon,
  nextjs: NextjsIcon,
  tailwind: TailwindIcon,
  nodejs: NodejsIcon,
  express: ExpressIcon,
  django: DjangoIcon,
  flask: FlaskIcon,
  mongodb: MongoIcon,
  postgresql: PostgresIcon,
  mysql: MysqlIcon,
  redis: RedisIcon,
  docker: DockerIcon,
  git: GitIcon,
};

export function LanguageIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconComponents[name];
  if (Icon) {
    return <Icon className={className} />;
  }

  // Category fallback icons
  const categoryMap: Record<string, string> = {
    Languages: "Languages",
    Frontend: "Frontend",
    Backend: "Backend",
    Databases: "Databases",
    DevOps: "DevOps",
    All: "All",
    notes: "notes",
    projects: "projects",
  };

  // For categories, return a simple colored circle with letter
  const firstLetter = name.charAt(0).toUpperCase();
  const colorMap: Record<string, string> = {
    Languages: "#a78bfa",
    Frontend: "#38bdf8",
    Backend: "#4ade80",
    Databases: "#fb923c",
    DevOps: "#f472b6",
    All: "#fafafa",
    notes: "#a78bfa",
    projects: "#38bdf8",
  };

  const color = colorMap[name] || "#6b7280";

  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <rect width="24" height="24" rx="5" fill={color} opacity="0.15" />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
        fontSize="11"
        fontWeight="600"
        fill={color}
      >
        {firstLetter}
      </text>
    </svg>
  );
}
