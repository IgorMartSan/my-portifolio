export const projects = [
  {
    title: "Dashboard Comercial",
    description:
      "Painel para acompanhamento de vendas, metas e indicadores em tempo real.",
    imageLabel: "Dashboard Comercial",
    link: "https://exemplo.com/dashboard-comercial",
    tag: "React",
  },
  {
    title: "Landing Page Institucional",
    description:
      "Site responsivo para apresentação de serviços com foco em conversão.",
    imageLabel: "Landing Page Institucional",
    link: "https://exemplo.com/landing-page",
    tag: "Next.js",
  },
  {
    title: "Sistema de Agendamentos",
    description:
      "Aplicação para gerenciamento de horários, clientes e confirmações.",
    imageLabel: "Sistema de Agendamentos",
    link: "https://exemplo.com/sistema-agendamentos",
    tag: "Tailwind CSS",
  },
]

export const contactLinks = [
  {
    label: "Currículo",
    href: "/curriculo.pdf",
    value: "Abrir PDF",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/igormartins",
    value: "linkedin.com/in/igormartins",
  },
  {
    label: "GitHub",
    href: "https://github.com/igormartins",
    value: "github.com/igormartins",
  },
]

export const menuItems = [
  { label: "Sobre", href: "/sobre" },
  { label: "Projetos", href: "/projetos" },
]

export function createProjectImage(title: string) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720">
      <rect width="1200" height="720" fill="hsl(0 0% 12%)" />
      <rect x="64" y="64" width="1072" height="592" rx="32" fill="hsl(0 0% 16%)" stroke="hsl(0 0% 28%)" />
      <rect x="124" y="124" width="360" height="24" rx="12" fill="hsl(0 0% 96%)" opacity="0.9" />
      <rect x="124" y="176" width="820" height="16" rx="8" fill="hsl(0 0% 60%)" opacity="0.5" />
      <rect x="124" y="210" width="720" height="16" rx="8" fill="hsl(0 0% 60%)" opacity="0.35" />
      <rect x="124" y="286" width="220" height="220" rx="24" fill="hsl(0 0% 20%)" />
      <rect x="376" y="286" width="220" height="220" rx="24" fill="hsl(0 0% 24%)" />
      <rect x="628" y="286" width="220" height="220" rx="24" fill="hsl(0 0% 28%)" />
      <text x="124" y="590" font-family="Arial, sans-serif" font-size="44" fill="hsl(0 0% 96%)">${title}</text>
    </svg>
  `

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}
