import { ProjectGrid } from "@/components/project-grid"
import { SiteHeader } from "@/components/site-header"

export default function ProjetosPage() {
  return (
    <main className="min-h-svh bg-background">
      <SiteHeader />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12 md:px-10 lg:py-16">
        <section className="space-y-2">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Projetos
          </h1>
          <p className="text-sm text-muted-foreground md:text-base">
            Trabalhos organizados em um array simples para facilitar a manutenção.
          </p>
        </section>

        <ProjectGrid />
      </div>
    </main>
  )
}
