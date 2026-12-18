import Link from "next/link"
import { ArrowUpRight, Github, Globe } from "lucide-react"
import { projectImages } from "./projects/projectImages"
import projectsData from "@/data/projects.json"
import type { StaticImageData } from "next/image"
import { cn } from "@/lib/utils"
import { TechLogoStack } from "./TechLogoStack"

export type Project = (typeof projectsData)[number]

function ProjectImage({ src, alt }: { src: string | StaticImageData; alt: string }) {
  const imgSrc = typeof src === "string" ? src : (src as StaticImageData).src

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={imgSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="max-h-full w-auto max-w-full rounded-md object-contain"
    />
  )
}

export function ProjectRow({
  project,
  showDetailsLink = false,
}: {
  project: Project
  showDetailsLink?: boolean
}) {
  const imageRight = project.layout === "image-right"

  return (
    <article className="grid items-center gap-6 md:grid-cols-12 md:gap-10 lg:gap-14">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.name} project details`}
        className={cn(
          "group flex aspect-[7/4] w-full items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 md:col-span-7",
          imageRight ? "md:order-2" : "md:order-1",
        )}
      >
        <ProjectImage src={projectImages[project.image]} alt={`${project.name} project screenshot`} />
      </Link>

      <div className={cn("min-h-[13.25rem] min-w-0 md:col-span-5 md:min-h-0", imageRight ? "md:order-1" : "md:order-2")}>
        <h3 className="text-xl font-medium tracking-tight text-slate-950">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-3 max-w-prose text-base leading-7 text-slate-600">
          {project.shortDescription}
        </p>

        {project.tech && project.tech.length > 0 && <TechLogoStack items={project.tech} />}

        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {project.link && (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live site (opens in a new tab)`}
              className="group/live inline-flex items-center gap-1.5 text-slate-700 transition-colors hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
            >
              <Globe aria-hidden="true" className="h-4 w-4 text-slate-400" />
              Live site
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ease-out group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5"
              />
            </Link>
          )}

          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} source code on GitHub (opens in a new tab)`}
              className="group/source inline-flex items-center gap-1.5 text-slate-700 transition-colors hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
            >
              <Github aria-hidden="true" className="h-4 w-4 text-slate-400" />
              GitHub
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ease-out group-hover/source:-translate-y-0.5 group-hover/source:translate-x-0.5"
              />
            </Link>
          )}

          {showDetailsLink && (
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`More details about ${project.name}`}
              className="group/more inline-flex items-center gap-1.5 text-slate-700 transition-colors hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
            >
              More
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ease-out group-hover/more:-translate-y-0.5 group-hover/more:translate-x-0.5"
              />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
