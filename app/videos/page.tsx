import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { VideoPlayer } from "./video-player"

export const metadata: Metadata = {
  title: "Sports Videos | The Whistler’s Daughter",
  description: "Watch Christine “Kippy” Hoene take on the adventures behind The Whistler’s Daughter.",
}

const videos = [
  { slug: "lollipop-hoop", title: "Lollipop Hoop", partCount: 17 },
  { slug: "review-reel", title: "The Whistler’s Daughter — Reader Reviews", partCount: 2 },
  { slug: "pole-dance", title: "Pole Dancing", partCount: 10 },
  { slug: "utah-adventure", title: "Utah Adventure", partCount: 6 },
  { slug: "rei-movie", title: "REI Adventure Reel", partCount: 21 },
  { slug: "always-a-beginner", title: "Always a Beginner", partCount: 2 },
  { slug: "wing-walking", title: "Wing Walking", partCount: 12 },
  { slug: "mountain-biking", title: "Mountain Biking", partCount: 13 },
  { slug: "paddleboarding", title: "Ocean Paddleboarding", partCount: 3 },
  { slug: "this-is-it", title: "Five Lessons the Pole Taught Me", partCount: 5 },
  { slug: "sports-clip", title: "Four Lessons Surfing Taught Me", partCount: 6 },
]

export default function SportsVideosPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <h1 className="font-serif text-4xl font-bold tracking-tight md:text-5xl">Sports Videos</h1>
        <p className="mt-3 max-w-xl text-lg text-muted-foreground">
          Come along for some of the adventures behind <em>The Whistler’s Daughter</em>.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {videos.map(({ slug, title, partCount }) => {
            const directory = `/videos/sports/${slug}`
            const parts = Array.from({ length: partCount }, (_, index) =>
              `${directory}/part-${String(index).padStart(2, "0")}`
            )

            return (
              <article key={slug} className="overflow-hidden rounded-xl border border-border bg-card">
                <VideoPlayer title={title} parts={parts} poster={`${directory}/poster.jpg`} />
                <h2 className="px-4 py-3 font-serif text-xl font-semibold">{title}</h2>
              </article>
            )
          })}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
