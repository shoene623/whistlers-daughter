"use client"

import { useEffect, useState } from "react"

type ChunkedVideoProps = {
  src?: string
  parts?: string[]
  poster?: string
  title: string
  aspectClassName?: string
  autoPlay?: boolean
}

export function ChunkedVideo({
  src, parts, poster, title, aspectClassName = "aspect-[9/16]", autoPlay = false,
}: ChunkedVideoProps) {
  const [videoSrc, setVideoSrc] = useState(src)
  const [failed, setFailed] = useState(false)
  const [loading, setLoading] = useState(!src && Boolean(parts?.length))

  useEffect(() => {
    if (src || !parts?.length) return

    let objectUrl: string | undefined
    let cancelled = false

    async function assembleVideo() {
      try {
        const responses = await Promise.all(parts!.map((part) => fetch(part)))
        if (responses.some((response) => !response.ok)) throw new Error("A video segment could not be loaded.")
        const segments = await Promise.all(responses.map((response) => response.arrayBuffer()))
        if (cancelled) return
        objectUrl = URL.createObjectURL(new Blob(segments, { type: "video/mp4" }))
        setVideoSrc(objectUrl)
      } catch {
        if (!cancelled) setFailed(true)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    assembleVideo()

    return () => {
      cancelled = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [parts, src])

  if (failed || loading) {
    return (
      <div role="status" className={`flex ${aspectClassName} w-full items-center justify-center bg-black px-6 text-center text-sm text-white/80`}>
        {failed ? "This video could not be loaded. Refresh the page to try again." : "Loading video…"}
      </div>
    )
  }

  return (
    <video
      controls
      autoPlay={autoPlay}
      playsInline
      preload="metadata"
      poster={poster}
      src={videoSrc}
      className={`${aspectClassName} h-auto w-full bg-black object-contain`}
      aria-label={title}
    >
      Your browser does not support the video player.
    </video>
  )
}
