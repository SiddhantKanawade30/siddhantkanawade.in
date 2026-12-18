import { Container } from "./Container"
import { SectionHeader } from "./SectionHeader"
import Link from "next/link"

export const HeroWork = () => {
    const work = [
        {
            title: "Codence Studio",
            role: "Frontend Developer",
            date: "July 2025 - November 2025",
            description: "Worked on multiple projects as a frontend developer and have built polished products.",
            href: "https://codencestudio.com",
            logo: "/codence_studio.webp",
            logoAlt: "Codence Studio",
        },
        {
            title: "Wecodecrunchers",
            role: "Technical Team Member",
            date: "February 2025 - Present",
            description: "Worked as a technical team member and gained hands-on experience",
            href: "https://www.linkedin.com/company/wecodecrunchers/",
            logo: "/wecodecrunchers.webp",
            logoAlt: "Wecodecrunchers",
        }
    ]

    return (
        <Container className="pt-12 md:pt-16">
            <section aria-labelledby="home-experience-heading">
                <SectionHeader
                    id="home-experience-heading"
                    title="Experience"
                    description="Where I've worked and what I've worked on so far."
                />
                <div className="divide-y divide-neutral-200/80 border-b border-neutral-200/80">
                    {work.map((item) => (
                        <article key={item.title} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                            <div className="flex min-w-0 items-start gap-3">
                                <Link
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${item.title} (opens in a new tab)`}
                                    className="relative mt-0.5 h-9 w-9 shrink-0 overflow-hidden rounded-md border border-neutral-200/80 bg-white"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={item.logo} alt={item.logoAlt} className="h-full w-full object-contain p-1" />
                                </Link>
                                <div>
                                    <h3 className="text-base font-medium tracking-tight text-slate-950">
                                        {item.role} ·{" "}
                                        <Link href={item.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-slate-600">
                                            {item.title}
                                        </Link>
                                    </h3>
                                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
                                </div>
                            </div>
                            <p className="shrink-0 pl-12 text-xs text-slate-500 sm:pl-0">{item.date}</p>
                        </article>
                    ))}
                </div>
            </section>
        </Container>
    )
}
