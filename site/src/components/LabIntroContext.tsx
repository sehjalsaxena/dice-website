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

export function LabIntroProvider({ children }: { children: ReactNode }) {
  const [runId, setRunId] = useState(0)
  const [manualTrigger, setManualTrigger] = useState(false)
  // Always start true so the animation runs on first load and every browser refresh
  const [open, setOpen] = useState(true)

  const handleFinish = useCallback(() => {
    setOpen(false)
    setManualTrigger(false)
  }, [])

  const replayIntro = useCallback(() => {
    setManualTrigger(true)
    setRunId((n) => n + 1)
    setOpen(true)
  }, [])

  return (
    <LabIntroContext.Provider value={{ replayIntro }}>
      <DiceLabLoader
        open={open}
        runId={runId}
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
