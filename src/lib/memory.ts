import { promises as fs } from "fs"
import path from "path"
import memoryDescriptions from "@/data/memory.json"

export type MemoryPhoto = {
  src: string
  width: number
  height: number
  alt: string
  description: string
}

export type MemoryGallery = {
  rowOne: MemoryPhoto[]
  rowTwo: MemoryPhoto[]
}

/**
 * Every image dropped into `public/portfolio/memory/` is picked up here, so the
 * gallery never needs a hand-maintained list. `public/portfolio-pics/` is kept
 * as a fallback for older checkouts.
 */
const MEMORY_DIRECTORIES = ["public/portfolio/memory", "public/portfolio-pics"]

const SUPPORTED_EXTENSIONS = new Set([".webp", ".jpg", ".jpeg", ".png", ".avif"])

/** Short descriptions live in `src/data/memory.json`, keyed by file name. */
const DESCRIPTIONS: Record<string, string> = memoryDescriptions

function altFromFilename(fileName: string) {
  const words = fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

async function findImageDirectory() {
  for (const candidate of MEMORY_DIRECTORIES) {
    const absolute = path.join(process.cwd(), candidate)
    try {
      const stats = await fs.stat(absolute)
      if (stats.isDirectory()) {
        // Strip the "public/" prefix so the path works inside Next/Image:
        //  public/foo → /foo   rather than /public/foo
        const trimmed = candidate.replace(/^public\//, "")
        return { absolute, publicPath: `/${trimmed}` }
      }
    } catch {
      // Directory is absent in this checkout; try the next candidate.
    }
  }
  return null
}

async function readDimensions(buffer: Buffer, fallback: { width: number; height: number }) {
  try {
    const sharp = (await import("sharp")).default
    const metadata = await sharp(buffer).metadata()
    if (metadata.width && metadata.height) {
      return { width: metadata.width, height: metadata.height }
    }
  } catch {
    // Sharp is unavailable; the aspect ratio estimate keeps the layout stable.
  }
  return fallback
}

/**
 * Sorts photos into two rows of roughly equal total width, then arranges each
 * row so landscape and portrait frames sit next to each other.
 */
function buildRows(photos: MemoryPhoto[]): MemoryGallery {
  const rows: MemoryPhoto[][] = [[], []]
  const widths = [0, 0]

  const widestFirst = [...photos].sort(
    (a, b) => b.width / b.height - a.width / a.height,
  )

  for (const photo of widestFirst) {
    const target = widths[0] <= widths[1] ? 0 : 1
    rows[target].push(photo)
    widths[target] += photo.width / photo.height
  }

  return { rowOne: interleave(rows[0]), rowTwo: interleave(rows[1]) }
}

function interleave(photos: MemoryPhoto[]) {
  const wide = photos.filter((photo) => photo.width >= photo.height)
  const tall = photos.filter((photo) => photo.width < photo.height)
  const arranged: MemoryPhoto[] = []

  while (wide.length || tall.length) {
    const nextWide = wide.shift()
    const nextTall = tall.shift()
    if (nextWide) arranged.push(nextWide)
    if (nextTall) arranged.push(nextTall)
  }

  return arranged
}

export async function getMemoryGallery(): Promise<MemoryGallery> {
  const directory = await findImageDirectory()
  if (!directory) {
    return { rowOne: [], rowTwo: [] }
  }

  const entries = await fs.readdir(directory.absolute)
  const imageFiles = entries
    .filter((file) => SUPPORTED_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b))

  const photos = await Promise.all(
    imageFiles.map(async (file) => {
      const buffer = await fs.readFile(path.join(directory.absolute, file))
      const dimensions = await readDimensions(buffer, { width: 4, height: 3 })
      const key = file.toLowerCase()
      const description = DESCRIPTIONS[key] ?? altFromFilename(file)
      return {
        src: `${directory.publicPath}/${file}`,
        width: dimensions.width,
        height: dimensions.height,
        alt: description,
        description,
      }
    }),
  )

  return buildRows(photos)
}
