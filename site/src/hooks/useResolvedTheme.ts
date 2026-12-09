import { useEffect, useState } from "react"
import { useTheme } from "@/components/theme-provider"

export function useResolvedTheme(): "dark" | "light" {
  const { theme } = useTheme()
  const [systemDark, setSystemDark] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : true
  )

  useEffect(() => {
    if (theme !== "system") return
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => setSystemDark(mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [theme])

  if (theme === "dark") return "dark"
  if (theme === "light") return "light"
  return systemDark ? "dark" : "light"
}
