import { useState, type ReactNode } from "react"
import { motion } from "motion/react"

function getReducedMotion(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/**
 * Crisp workbench panel entrance used when switching tabs or category filters.
 * Features a brief caution-stripe sweep along the top edge echoing the DICE Lab loader.
 */
export function PanelSwitch({
  switchKey,
  children,
}: {
  switchKey: string | number
  children: ReactNode
}) {
  const [reducedMotion] = useState(getReducedMotion)

  return (
    <motion.div
      key={switchKey}
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1, opacity: 0.9 }}
          animate={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="origin-right h-[2px] w-full bg-hazard-stripe mb-4"
        />
      )}
      {children}
    </motion.div>
  )
}
