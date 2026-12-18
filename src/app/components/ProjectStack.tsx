import projectsData from "@/data/projects.json"
import { cn } from "@/lib/utils"
import { ProjectRow, type Project } from "./ProjectRow"

/**
 * Homepage stack: each project pins under the header while the next one scrolls
 * up over it. Once the last project has covered the one before it, the stack
 * scrolls away with the rest of the page.
 */
export function ProjectStack({
  projects = projectsData.slice(0, 4),
  className,
}: {
  projects?: Project[]
  className?: string
}) {
  return (
    <ol className={cn("flex flex-col gap-6 md:gap-10", className)}>
      {projects.map((project, index) => (
        <li
          key={project.slug}
          style={{ zIndex: index + 1 }}
          className="sticky top-[4.5rem] border-t border-neutral-200/80 bg-[#fcfcfb] pb-10 pt-8 first:border-t-0 motion-reduce:static md:top-20 md:pb-16 md:pt-12"
        >
          <ProjectRow project={project} />
        </li>
      ))}
    </ol>
  )
}
