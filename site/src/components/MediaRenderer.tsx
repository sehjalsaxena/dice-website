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
  onClick?: () => void
  label?: string
}

export function MediaRenderer({
  src,
  alt = "DICE media",
  className = "w-full h-full object-cover",
  videoControls = false,
  videoAutoPlay = true,
  videoMuted = true,
  videoLoop = true,
  onClick,
  label,
}: MediaRendererProps) {
  const [errored, setErrored] = useState(false)
  const knownBroken = isKnownBrokenAsset(src)
  const resolved = resolveMediaUrl(src)
  const isVideo = Boolean(src && src.toLowerCase().endsWith(".mp4"))

  if (knownBroken || errored || !resolved) {
    const fileLabel = src ? src.split("/").pop() || src : "No image source"
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center justify-center gap-2 bg-muted/70 text-muted-foreground p-4 text-center border border-dashed border-border ${className}`}
      >
        {isVideo ? (
          <Film className="h-7 w-7 text-red-500/70" />
        ) : (
          <ImageOff className="h-7 w-7 text-red-500/70" />
        )}
        <span className="text-xs font-medium tracking-wide uppercase">
          {label || (isVideo ? "Video Pending Upstream" : "Media Unavailable Upstream")}
        </span>
        <span className="text-[11px] opacity-75 font-mono break-all max-w-[220px]">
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
        playsInline
        onClick={onClick}
        onError={() => setErrored(true)}
        className={className}
      />
    )
  }

  return (
    <img
      src={resolved}
      alt={alt}
      loading="lazy"
      onClick={onClick}
      onError={() => setErrored(true)}
      className={className}
    />
  )
}
