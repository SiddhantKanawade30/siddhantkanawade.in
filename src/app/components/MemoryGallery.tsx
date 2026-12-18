"use client"

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react"
import { X } from "lucide-react"
import type { MemoryPhoto } from "@/lib/memory"

const ROW_ONE = { height: 255, className: "h-[165px] sm:h-[220px] lg:h-[255px]", speed: 32 }
const ROW_TWO = { height: 205, className: "h-[135px] sm:h-[175px] lg:h-[205px]", speed: 24 }

/** Rough width of one full set of frames, used to keep scrolling speed steady between rows. */
function setWidth(photos: MemoryPhoto[], height: number) {
  const images = photos.reduce((total, photo) => total + (photo.width / photo.height) * height, 0)
  return images + photos.length * 12
}

function PhotoFrame({
  photo,
  height,
  onOpen,
  duplicate,
}: {
  photo: MemoryPhoto
  height: number
  onOpen: (photo: MemoryPhoto) => void
  duplicate?: boolean
}) {
  const width = Math.min(Math.max((photo.width / photo.height) * height, 124), 460)

  return (
    <button
      type="button"
      onClick={() => onOpen(photo)}
      tabIndex={duplicate ? -1 : undefined}
      aria-label={duplicate ? undefined : `Open photo: ${photo.description}`}
      className="group/photo relative block h-full shrink-0 cursor-zoom-in overflow-hidden rounded-lg bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      style={{ width }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/photo:scale-[1.03]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent px-3 pb-2.5 pt-8 text-left text-[0.72rem] leading-[1.35] text-white opacity-0 transition-opacity duration-200 group-hover/photo:opacity-100 group-focus-visible/photo:opacity-100 sm:block"
      >
        <span className="line-clamp-2">{photo.description}</span>
      </span>
    </button>
  )
}

function Row({
  photos,
  row,
  direction,
  label,
  onOpen,
  onPressChange,
}: {
  photos: MemoryPhoto[]
  row: typeof ROW_ONE | typeof ROW_TWO
  direction: "rtl" | "ltr"
  label: string
  onOpen: (photo: MemoryPhoto) => void
  onPressChange: (pressed: boolean) => void
}) {
  if (photos.length === 0) return null

  const duration = Math.max(Math.round(setWidth(photos, row.height) / row.speed), 30)
  const style = { "--memory-duration": `${duration}s` } as CSSProperties

  return (
    <div
      role="group"
      aria-label={label}
      className="memory-row overflow-hidden motion-reduce:overflow-x-auto"
    >
      <div
        className="memory-track flex w-max"
        data-direction={direction}
        style={style}
        onPointerDown={() => onPressChange(true)}
        onPointerUp={() => onPressChange(false)}
        onPointerCancel={() => onPressChange(false)}
        onPointerLeave={() => onPressChange(false)}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className={`flex shrink-0 gap-3 pr-3 ${row.className}`}
          >
            {photos.map((photo) => (
              <PhotoFrame
                key={`${copy}-${photo.src}`}
                photo={photo}
                height={row.height}
                onOpen={onOpen}
                duplicate={copy === 1}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export function MemoryGallery({
  rowOne,
  rowTwo,
}: {
  rowOne: MemoryPhoto[]
  rowTwo: MemoryPhoto[]
}) {
  const [active, setActive] = useState<MemoryPhoto | null>(null)
  const [pressing, setPressing] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Open/close the native dialog as the selected photo changes.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (active && !dialog.open) {
      dialog.showModal()
    } else if (!active && dialog.open) {
      dialog.close()
    }
  }, [active])

  // Keep the page behind the popup still while a photo is open.
  useEffect(() => {
    if (!active) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [active])

  const close = useCallback(() => setActive(null), [])

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) close()
  }

  const activeRatio = active ? Math.min(active.width / active.height, 4) : 1

  return (
    <div className="memory-gallery" data-paused={pressing || active ? "true" : undefined}>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
        <div className="flex flex-col gap-3 sm:gap-4">
          <Row
            photos={rowOne}
            row={ROW_ONE}
            direction="ltr"
            label="Memory photos, top row"
            onOpen={setActive}
            onPressChange={setPressing}
          />
          <Row
            photos={rowTwo}
            row={ROW_TWO}
            direction="rtl"
            label="Memory photos, bottom row"
            onOpen={setActive}
            onPressChange={setPressing}
          />
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={handleBackdropClick}
        aria-labelledby="memory-photo-caption"
        className="memory-dialog m-auto w-fit max-w-[min(94vw,72rem)] bg-transparent p-0"
      >
        {active && (
          <figure
            className="relative rounded-2xl bg-white p-3 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.55)]"
            style={{ width: `min(94vw, 72rem, calc(70vh * ${activeRatio} + 1.5rem))` }}
          >
            <div className="relative overflow-hidden rounded-lg bg-neutral-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="mx-auto block max-h-[70vh] w-auto max-w-full object-contain"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close photo"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 ring-1 ring-slate-950/10 transition-colors hover:bg-white hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
            <figcaption
              id="memory-photo-caption"
              className="mt-3 max-w-[60ch] px-1 pb-1 text-sm leading-6 text-slate-600"
            >
              {active.description}
            </figcaption>
          </figure>
        )}
      </dialog>
    </div>
  )
}
