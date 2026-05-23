import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { createProjectImage, projects } from "@/lib/portfolio"

export function ProjectGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <Card
          key={project.title}
          className="h-full border border-border/70 transition-colors hover:border-foreground/20"
        >
          <div className="relative h-52 w-full overflow-hidden">
            <Image
              src={createProjectImage(project.imageLabel)}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            />
          </div>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>{project.title}</CardTitle>
              <Badge variant="outline">{project.tag}</Badge>
            </div>
            <CardDescription>{project.description}</CardDescription>
          </CardHeader>
          <CardFooter className="mt-auto">
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Acessar projeto
            </a>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
