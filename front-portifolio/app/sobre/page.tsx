import { SiteHeader } from "@/components/site-header"
import { contactLinks } from "@/lib/portfolio"

export default function SobrePage() {
  return (
    <main className="min-h-svh bg-background">
      <SiteHeader />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-12 md:px-10 lg:py-16">
        <section className="border-b border-border/60 pb-12 md:pb-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
            <div className="max-w-3xl space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-balance md:text-6xl">
                  Igor Martins Santos
                </h1>
                <p className="text-lg text-muted-foreground md:text-xl">
                  Bem-vindo ao meu portfólio
                </p>
              </div>

              <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
                Meu nome e Igor Martins Santos. Sou formado em Engenharia de Computacao pelo CEFET e tenho grande interesse no desenvolvimento de interfaces modernas, aplicacoes web e experiencias digitais bem construidas. Busco criar projetos que unam organizacao, criatividade e funcionalidade, sempre com foco em entregar solucoes praticas e visualmente bem apresentadas.
              </p>

              <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                <p>
                  <span className="font-medium text-foreground">Telefone:</span>{" "}
                  (31) 98884-9136
                </p>

                {contactLinks.map((item) => (
                  <p key={item.label}>
                    <span className="font-medium text-foreground">{item.label}:</span>{" "}
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
                    >
                      {item.value}
                    </a>
                  </p>
                ))}

                <p>
                  <span className="font-medium text-foreground">Atuação:</span>{" "}
                  Front-end e aplicações web
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border/60 bg-muted/30 p-6 shadow-sm">
              <p className="mb-4 text-sm font-medium text-foreground">Programador</p>
              <pre className="overflow-x-auto text-xs leading-5 text-muted-foreground md:text-sm">
{String.raw`    .--.
   |o_o |
   |:_/ |
  //   \ \
 (|     | )
/\_   _/\
\___)=(___/
   |   |
  /_| |_\
  coder()`}
              </pre>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
