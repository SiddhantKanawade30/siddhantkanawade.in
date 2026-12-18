import { Container } from "./Container"
import { MemoryGallery } from "./MemoryGallery"
import { getMemoryGallery } from "@/lib/memory"

export async function Memory() {
  const { rowOne, rowTwo } = await getMemoryGallery()
  if (rowOne.length === 0 && rowTwo.length === 0) return null

  return (
    <section id="memories" aria-labelledby="memories-heading" className="scroll-mt-24 pt-12 md:pt-16">
      <Container>
        <header className="border-b border-neutral-200/80 pb-4">
          <h2 id="memories-heading" className="text-2xl font-medium tracking-tight text-slate-950">
            Memories
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-600">
            Hackathons, conferences and a few moments in between. Click any photo for the story.
          </p>
        </header>
      </Container>

      {/* The strip sits on a slightly wider grid than the rest of the page, with a soft fade at its edges. */}
      <div className="mx-auto mt-7 w-full max-w-7xl px-5 sm:mt-8 sm:px-6 lg:px-8">
        <MemoryGallery rowOne={rowOne} rowTwo={rowTwo} />
      </div>
    </section>
  )
}
