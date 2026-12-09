import type { SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

/** Isometric nested cube emblem matching the physical DICE identity. */
export function DiceCubeMark({ className = "h-5 w-5", ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M20 4L34 11.5V28.5L20 36L6 28.5V11.5L20 4Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M6 11.5L20 19L34 11.5M20 19V36"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M11 17V24.5L16.5 27.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
      <path
        d="M29 17V24.5L23.5 27.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function WorkshopToolIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M4 17L10.5 10.5M14.5 3.5L20.5 9.5L17 13L11 7L14.5 3.5ZM3.5 20.5L7 17"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function CodeBracketIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M8 7L3 12L8 17M16 7L21 12L16 17M13.5 5L10.5 19"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function RigTerminalIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="3" y="4" width="18" height="16" stroke="currentColor" strokeWidth="1.85" />
      <path
        d="M7 9L10.5 12L7 15M12.5 15H17"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function PodiumStageIcon({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="4" y="4" width="16" height="10" stroke="currentColor" strokeWidth="1.85" />
      <path
        d="M12 14V19M8 19H16M8 8.5H16M8 11.2H13"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function ExternalLinkMark({ className = "h-3.5 w-3.5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  )
}

export function ForwardMark({ className = "h-4 w-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M3 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="square"
      />
    </svg>
  )
}
