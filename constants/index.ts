import {
  RxGithubLogo,
  RxLinkedinLogo,
} from "react-icons/rx";

/* ================= SKILLS ================= */

export const SKILL_DATA = [
  { skill_name: "Java", image: "java.png", width: 80, height: 80 },
  { skill_name: "Python", image: "python.png", width: 80, height: 80 },
  { skill_name: "SQL", image: "sql.png", width: 80, height: 80 },
  { skill_name: "HTML", image: "html.png", width: 80, height: 80 },
  { skill_name: "CSS", image: "css.png", width: 80, height: 80 },
] as const;

export const FRONTEND_SKILL = [
  { skill_name: "HTML", image: "html.png", width: 80, height: 80 },
  { skill_name: "CSS", image: "css.png", width: 80, height: 80 },
  { skill_name: "JavaScript", image: "js.png", width: 65, height: 65 },
] as const;

export const BACKEND_SKILL = [
  { skill_name: "Java", image: "java.png", width: 80, height: 80 },
  { skill_name: "Python", image: "python.png", width: 80, height: 80 },
  { skill_name: "MySQL", image: "mysql.png", width: 70, height: 70 },
] as const;

export const FULLSTACK_SKILL = [
  { skill_name: "XAMPP", image: "xampp.png", width: 70, height: 70 },
] as const;

export const OTHER_SKILL = [
  { skill_name: "Machine Learning", image: "ml.png", width: 70, height: 70 },
  { skill_name: "CNN", image: "cnn.png", width: 70, height: 70 },
  { skill_name: "GAN", image: "gan.png", width: 70, height: 70 },
  { skill_name: "Git", image: "git.png", width: 70, height: 70 },
  { skill_name: "Power BI", image: "powerbi.png", width: 70, height: 70 },
] as const;

/* ================= PROJECTS ================= */

export const PROJECTS = [
  {
    title: "Dorsal Hand Vein Authentication",
    description:
      "Developed a biometric authentication system using GAN and CNN models with high accuracy. Integrated ResNet-50 and TabNet for secure identity verification and improved performance.",
    image: "/projects/project-1.png",
    link: "#",
  },
  {
    title: "Blockchain Payment System",
    description:
      "Built a decentralized blockchain-based payment system ensuring secure, transparent, and low-cost transactions using Java, Python, MySQL, and web technologies.",
    image: "/projects/project-2.png",
    link: "#",
  },
] as const;

/* ================= SOCIALS ================= */

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: "https://github.com/ragavendrankannan2004-sudo",
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: "https://www.linkedin.com/in/ragavendran-k-081170270/",
  },
] as const;

/* ================= NAV ================= */

export const NAV_LINKS = [
  { title: "About me", link: "#about-me" },
  { title: "Skills", link: "#skills" },
  { title: "Projects", link: "#projects" },
] as const;

/* ================= FOOTER ================= */

export const FOOTER_DATA = [
  {
    title: "Connect",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: "https://github.com/ragavendrankannan2004-sudo",
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: "https://www.linkedin.com/in/ragavendran-k-081170270/",
      },
    ],
  },
] as const;