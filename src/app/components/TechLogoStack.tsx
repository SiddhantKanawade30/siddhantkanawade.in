import { Cable, Code2, KeyRound, Mail, PenTool, type LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type TechMeta = {
  /** Glyph SVG stored in /public/logos. */
  src?: string
  /** Fallback glyph when a technology has no logo. */
  Icon?: LucideIcon
  /** Circle colour behind the glyph. */
  bg: string
}

const TECH: Record<string, TechMeta> = {
  "Next.js": { src: "/logos/nextjs.svg", bg: "bg-[#0b0b0b]" },
  "Node.js": { src: "/logos/nodejs.svg", bg: "bg-[#5FA04E]" },
  "Bun.js": { src: "/logos/bun.svg", bg: "bg-[#17181C]" },
  "Gemini API": { src: "/logos/gemini.svg", bg: "bg-[#8E75B2]" },
  "WhatsApp Cloud API": { src: "/logos/whatsapp.svg", bg: "bg-[#25D366]" },
  MongoDB: { src: "/logos/mongodb.svg", bg: "bg-[#47A248]" },
  WebSockets: { Icon: Cable, bg: "bg-[#0D9488]" },
  Deepgram: { src: "/logos/deepgram.svg", bg: "bg-[#13EF93]" },
  ElevenLabs: { src: "/logos/elevenlabs.svg", bg: "bg-[#111827]" },
  BIP39: { Icon: KeyRound, bg: "bg-amber-600" },
  Solana: { src: "/logos/solana.svg", bg: "bg-[#9945FF]" },
  Ethereum: { src: "/logos/ethereum.svg", bg: "bg-[#3C3C5F]" },
  "ethers.js": { src: "/logos/ethers.svg", bg: "bg-[#2535A0]" },
  Figma: { src: "/logos/figma.svg", bg: "bg-[#F24E1E]" },
  "UI/UX Design": { Icon: PenTool, bg: "bg-[#EC4899]" },
  "Drizzle ORM": { src: "/logos/drizzle.svg", bg: "bg-[#C5F74F]" },
  Prisma: { src: "/logos/prisma.svg", bg: "bg-[#2D3748]" },
  PostgreSQL: { src: "/logos/postgresql.svg", bg: "bg-[#4169E1]" },
  Postgres: { src: "/logos/postgresql.svg", bg: "bg-[#4169E1]" },
  "Browser Extension": { src: "/logos/chrome.svg", bg: "bg-[#4285F4]" },
  "Open Source": { src: "/logos/opensource.svg", bg: "bg-[#3DA639]" },
  TypeScript: { src: "/logos/typescript.svg", bg: "bg-[#3178C6]" },
  "Tailwind CSS": { src: "/logos/tailwindcss.svg", bg: "bg-[#06B6D4]" },
  NodeMailer: { Icon: Mail, bg: "bg-sky-500" },
  React: { src: "/logos/react.svg", bg: "bg-[#087EA4]" },
}

const FALLBACK: TechMeta = { Icon: Code2, bg: "bg-slate-600" }

/**
 * Overlapping circular tech logos. The circles stay put; hovering (or
 * keyboard-focusing) one only reveals its name in a small tooltip above it.
 */
export function TechLogoStack({ items }: { items: string[] }) {
  if (items.length === 0) return null

  return (
    <div className="mt-4">
      <ul className="flex items-center" aria-label={`Tech stack: ${items.join(", ")}`}>
        {items.map((name, index) => {
          const meta = TECH[name] ?? FALLBACK
          const Icon = meta.Icon

          return (
            <li
              key={name}
              tabIndex={0}
              className={cn(
                "group/tech relative rounded-full outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2",
                index === 0 ? "ml-0" : "-ml-3.5",
              )}
              aria-label={name}
            >
              <span
                className={cn(
                  "relative flex h-7 w-7 items-center justify-center rounded-full ring-1 ring-white",
                  meta.bg,
                )}
              >
                {meta.src ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={meta.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-4 w-4 object-contain"
                  />
                ) : Icon ? (
                  <Icon aria-hidden="true" className="h-4 w-4 text-white" strokeWidth={2.2} />
                ) : null}
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute bottom-full z-30 mb-1.5 whitespace-nowrap rounded bg-slate-900 px-1.5 py-0.5 text-[0.62rem] font-medium leading-none text-white opacity-0 group-hover/tech:opacity-100 group-focus-visible/tech:opacity-100",
                  index === 0 ? "left-0" : "left-1/2 -translate-x-1/2",
                )}
              >
                {name}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
