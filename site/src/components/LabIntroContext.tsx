import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react"
import { DiceLabLoader } from "@/components/DiceLabLoader"

interface LabIntroContextValue {
  replayIntro: () => void
}

const LabIntroContext = createContext<LabIntroContextValue>({
  replayIntro: () => {},
})

const STORAGE_KEY = "dice-lab-intro-seen"

export function LabIntroProvider({ children }: { children: ReactNode }) {
  const [manualTrigger, setManualTrigger] = useState(false)
  const [open, setOpen] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== "1"
    } catch {
      return true
    }
  })

  const handleFinish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1")
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setOpen(false)
    setManualTrigger(false)
  }, [])

  const replayIntro = useCallback(() => {
    setManualTrigger(true)
    setOpen(true)
  }, [])

  return (
    <LabIntroContext.Provider value={{ replayIntro }}>
      <DiceLabLoader
        open={open}
        onFinish={handleFinish}
        manualTrigger={manualTrigger}
      />
      {children}
    </LabIntroContext.Provider>
  )
}

export function useLabIntro() {
  return useContext(LabIntroContext)
}
