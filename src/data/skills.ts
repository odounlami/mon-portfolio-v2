import { Code2, Server, Database, Container, PenTool, Smartphone } from "lucide-react";

export const skillGroups = [
  { title: "Front-end", icon: Code2, skills: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"] },
  { title: "Back-end", icon: Server, skills: ["Python", "Node.js", "Express", "Laravel", "PHP", "API REST"] },
  { title: "Données et architecture", icon: Database, skills: ["PostgreSQL", "MySQL", "MongoDB", "Cloudflare D1", "UML", "Merise"] },
  { title: "DevOps et qualité", icon: Container, skills: ["Git", "GitHub Actions", "GitLab CI", "Docker", "Cloudflare Workers", "Tests automatisés"] },
  { title: "Design produit", icon: PenTool, skills: ["Figma", "Design systems", "Prototypage", "Responsive design", "UX/UI"] },
  { title: "Mobile", icon: Smartphone, skills: ["React Native", "Flutter", "Dart"] },
] as const;
