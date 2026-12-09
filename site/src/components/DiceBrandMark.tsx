import {
  CUBE_SHELL_PATH,
  DICE_LETTER_PATHS,
  RIGHT_CU_PATHS,
  RIGHT_FACE_PATH,
  TOP_CU_PATHS,
  TOP_FACE_PATH,
} from "@/components/diceGeometry"
import { resolveMediaUrl } from "@/data/diceData"

/** Full stacked Chitkara University logo (crest + wordmark) with theme-aware contrast and no border box. */
export function ChitkaraFullLogo({ className = "h-12 w-auto" }: { className?: string }) {
  return (
    <>
      <img
        src={resolveMediaUrl("./assets/chitkara-full-light.png")}
        alt="Chitkara University"
        width={231}
        height={193}
        className={`block dark:hidden object-contain ${className}`}
      />
      <img
        src={resolveMediaUrl("./assets/chitkara-full-dark.png")}
        alt="Chitkara University"
        width={231}
        height={193}
        className={`hidden dark:block object-contain ${className}`}
      />
    </>
  )
}

/** Standalone boxy 3D DICE die bearing Chitkara University crests on both visible faces. */
export function DiceCubeGraphic({ className = "w-14 h-12" }: { className?: string }) {
  return (
    <svg viewBox="312 12 164 138" className={className} aria-hidden="true">
      <path
        d={CUBE_SHELL_PATH}
        fill="#DC2626"
        stroke="#DC2626"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d={TOP_FACE_PATH} fill="#FAF8F4" />
      <path d={RIGHT_FACE_PATH} fill="#ECE9E2" />
      <path d={TOP_CU_PATHS.outer} fill="#DC2626" />
      <path d={TOP_CU_PATHS.inner} fill="#DC2626" />
      <path d={TOP_CU_PATHS.square} fill="#DC2626" />
      <path d={RIGHT_CU_PATHS.outer} fill="#DC2626" />
      <path d={RIGHT_CU_PATHS.inner} fill="#DC2626" />
      <path d={RIGHT_CU_PATHS.square} fill="#DC2626" />
    </svg>
  )
}

/** Crisp vector DICE wordmark + boxy 3D Chitkara cube scaled cleanly for navbar chrome. */
export function NavbarDiceMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="22 14 452 132"
      className={className}
      role="img"
      aria-label="DICE - Department of Interdisciplinary Courses in Engineering"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="butt">
        <path d={DICE_LETTER_PATHS.dOuter} strokeWidth="6.4" />
        <path d={DICE_LETTER_PATHS.dStem} strokeWidth="6.4" />
        <path d={DICE_LETTER_PATHS.iBar} strokeWidth="7" />
        <path d={DICE_LETTER_PATHS.cArch} strokeWidth="6.4" />
        <path d={DICE_LETTER_PATHS.eOuter} strokeWidth="7" strokeLinejoin="round" />
        <path d={DICE_LETTER_PATHS.eMiddle} strokeWidth="6.6" strokeLinecap="round" />
      </g>

      <g>
        <path
          d={CUBE_SHELL_PATH}
          fill="#DC2626"
          stroke="#DC2626"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d={TOP_FACE_PATH} fill="#FAF8F4" />
        <path d={RIGHT_FACE_PATH} fill="#ECE9E2" />
        <path d={TOP_CU_PATHS.outer} fill="#DC2626" />
        <path d={TOP_CU_PATHS.inner} fill="#DC2626" />
        <path d={TOP_CU_PATHS.square} fill="#DC2626" />
        <path d={RIGHT_CU_PATHS.outer} fill="#DC2626" />
        <path d={RIGHT_CU_PATHS.inner} fill="#DC2626" />
        <path d={RIGHT_CU_PATHS.square} fill="#DC2626" />
      </g>
    </svg>
  )
}
