import Link from "next/link"
import { cn } from "@/lib/utils"
import type { getBlogs } from "@/utils/mdx"

type Blog = Awaited<ReturnType<typeof getBlogs>>[number]

export function BlogIndex({ blogs, className }: { blogs: Blog[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-neutral-200/80 border-b border-neutral-200/80", className)}>
      {blogs.map((blog) => (
        <li key={blog.slug}>
          <Link
            href={`/blogs/${blog.slug}`}
            className="group grid grid-cols-1 gap-x-6 gap-y-2 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900 sm:grid-cols-[7.5rem_minmax(0,1fr)_7.5rem] sm:items-start"
          >
            {blog.date && (
              <time
                dateTime={blog.date}
                className="text-xs tabular-nums text-slate-500 sm:pt-1.5"
              >
                {new Date(`${blog.date}T00:00:00`).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            )}

            <span className="min-w-0">
              <span className="block text-lg font-medium leading-snug tracking-tight text-slate-950 transition-colors group-hover:text-slate-600">
                {blog.title}
              </span>
              {blog.description && (
                <span className="mt-1.5 line-clamp-2 block text-sm leading-6 text-slate-600">
                  {blog.description}
                </span>
              )}
            </span>

            {blog.image && (
              <span className="relative hidden h-[4.5rem] w-full overflow-hidden rounded-md border border-neutral-200/80 bg-white sm:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={blog.image}
                  alt=""
                  width={120}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  )
}
