"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import { ChunkedVideo } from "@/components/chunked-video"

export function VideoPlayer({ title, parts, poster }: {
  title: string
  parts: string[]
  poster: string
}) {
  const [opened, setOpened] = useState(false)

  if (opened) {
    return (
      <ChunkedVideo
        title={title}
        parts={parts}
        poster={poster}
        aspectClassName="aspect-square"
        autoPlay
      />
    )
  }

  return (
    <button
      type="button"
      aria-label={`Play ${title}`}
      className="group relative grid aspect-square w-full place-items-center overflow-hidden bg-black focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
      onClick={() => setOpened(true)}
    >
      {/* The still comes from the video and makes no network request for video data. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster} alt="" loading="lazy" className="absolute inset-0 size-full object-contain" />
      <span className="relative grid size-14 place-items-center rounded-full bg-black/75 text-white group-hover:bg-black">
        <Play aria-hidden="true" className="size-6" />
      </span>
    </button>
  )
}
