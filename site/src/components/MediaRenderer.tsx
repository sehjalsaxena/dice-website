import { useState } from "react"
import { ImageOff, Film } from "lucide-react"
import { isKnownBrokenAsset, resolveMediaUrl } from "@/data/diceData"

interface MediaRendererProps {
  src: string | undefined | null
  alt?: string
  className?: string
  videoControls?: boolean
  videoAutoPlay?: boolean
  videoMuted?: boolean
  videoLoop?: boolean
  priority?: boolean
  width?: number
  height?: number
  label?: string
  ambientBackdrop?: boolean
}

export function MediaRenderer({
  src,
  alt = "DICE lab visual",
  className = "w-full h-full object-cover",
  videoControls = false,
  videoAutoPlay = true,
  videoMuted = true,
  videoLoop = true,
  priority = false,
  width,
  height,
  label,
  ambientBackdrop = false,
}: MediaRendererProps) {
  const [erroredSrc, setErroredSrc] = useState<string | null>(null)
  const errored = Boolean(src && erroredSrc === src)
  const knownBroken = isKnownBrokenAsset(src)
  const resolved = resolveMediaUrl(src)
  const isVideo = Boolean(src && src.toLowerCase().endsWith(".mp4"))

  if (knownBroken || errored || !resolved) {
    const fileLabel = src ? src.split("/").pop() || src : "No image source"
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-muted text-muted-foreground p-4 text-center border border-dashed border-border ${className}`}
      >
        {isVideo ? (
          <Film className="h-6 w-6 text-primary" aria-hidden="true" />
        ) : (
          <ImageOff className="h-6 w-6 text-primary" aria-hidden="true" />
        )}
        <span className="text-xs font-mono font-semibold uppercase tracking-wide text-foreground">
          {label || (isVideo ? "Video Pending Upstream" : "Media Unavailable Upstream")}
        </span>
        <span className="text-[11px] font-mono break-all max-w-[220px]">
          {fileLabel}
        </span>
      </div>
    )
  }

  if (isVideo) {
    return (
      <video
        src={resolved}
        controls={videoControls}
        autoPlay={videoAutoPlay}
        muted={videoMuted}
        loop={videoLoop}
        preload={videoAutoPlay ? "metadata" : "none"}
        playsInline
        width={width}
        height={height}
        onError={() => setErroredSrc(src ?? null)}
        className={className}
      />
    )
  }

  if (ambientBackdrop) {
    return (
      <>
        <img
          src={resolved}
          alt=""
          aria-hidden="true"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-70 brightness-90 pointer-events-none select-none"
        />
        <img
          src={resolved}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          fetchPriority={priority ? "high" : undefined}
          onError={() => setErroredSrc(src ?? null)}
          className={`relative z-[1] ${className}`}
        />
      </>
    )
  }

  return (
    <img
      src={resolved}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : undefined}
      onError={() => setErroredSrc(src ?? null)}
      className={className}
    />
  )
}
