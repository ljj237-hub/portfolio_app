import type {
  ExperienceItem,
  Project,
  SkillCategory,
  SocialLink,
} from "@/lib/types/portfolio";

/** Placeholder: 빈 문자열이면 카드에서 CSS 그라데이션만 사용 (외부 이미지 없음) */
export const heroContent = {
  name: "이재중",
  role: "Frontend Developer",
  tagline:
    "사용자 경험과 성능을 함께 고려하는 인터페이스를 만듭니다. 모던 웹과 접근성에 관심이 많습니다.",
};

export const aboutContent = {
  body: `웹 표준과 컴포넌트 설계를 바탕으로 유지보수하기 쉬운 코드를 지향합니다.
협업과 문서화를 중요하게 생각하며, 작은 개선을 꾸준히 쌓아 제품의 완성도를 높이는 일을 좋아합니다.`,
  keywords: ["TypeScript", "React", "Next.js", "UI/UX", "Web Performance"],
  careerSummary:
    "프론트엔드 개발 3년차 · B2B SaaS 및 콘텐츠 서비스 경험",
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "React / Next.js", level: 90, hint: "App Router, RSC" },
      { name: "TypeScript", level: 88 },
      { name: "HTML / CSS / Tailwind", level: 85 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", level: 65, hint: "경량 API" },
      { name: "REST", level: 72 },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "Git / CI", level: 80 },
      { name: "Figma", level: 70 },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "포트폴리오 웹",
    description:
      "단일 페이지 스크롤 네비게이션과 반응형 레이아웃을 갖춘 개인 포트폴리오입니다.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    imageUrl: "",
    githubUrl: "https://github.com",
    liveUrl: "https://vercel.com",
  },
  {
    title: "대시보드 UI 키트",
    description:
      "데이터 테이블·필터·차트 슬롯을 포함한 관리자 화면 프로토타입.",
    techStack: ["React", "TanStack Table", "Recharts"],
    imageUrl: "",
    githubUrl: "https://github.com",
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    company: "테크 스튜디오",
    period: "2023 — 현재",
    role: "프론트엔드 개발자",
    highlights: [
      "디자인 시스템 컴포넌트 구축 및 문서화",
      "코어 웹 바이탈 개선으로 LCP 단축",
    ],
  },
  {
    company: "스타트업 A",
    period: "2021 — 2023",
    role: "웹 개발자",
    highlights: [
      "랜딩·온보딩 플로우 리뉴얼",
      "API 연동 및 폼 검증 표준화",
    ],
  },
];

export const contactContent = {
  email: "hello@example.com",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ] satisfies SocialLink[],
};

export const footerContent = {
  copyright: `© ${new Date().getFullYear()} ${heroContent.name}. All rights reserved.`,
  links: [
    { label: "이력서 PDF", href: "#contact" },
    { label: "문의", href: "#contact" },
  ] as const,
};
