import projectsData from "@/data/projects.json"
import { cn } from "@/lib/utils"
import { ProjectRow, type Project } from "./ProjectRow"

export function ProjectGrid({
  projects = projectsData,
  className,
}: {
  projects?: Project[]
  className?: string
}) {
  return (
    <ul className={cn("flex flex-col gap-14 sm:gap-16 md:gap-24", className)}>
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectRow project={project} showDetailsLink />
        </li>
      ))}
    </ul>
  )
}
