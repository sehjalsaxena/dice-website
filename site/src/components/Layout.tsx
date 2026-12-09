import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import ClickSpark from "@/components/ClickSpark"
import StarBorder from "@/components/StarBorder"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { useResolvedTheme } from "@/hooks/useResolvedTheme"
import { siteData } from "@/data/diceData"

interface LayoutProps {
  children: ReactNode
  showFooter?: boolean
  showJoinButton?: boolean
}

export function Layout({
  children,
  showFooter = true,
  showJoinButton = false,
}: LayoutProps) {
  const theme = useResolvedTheme()

  return (
    <ClickSpark
      sparkColor={["#ef4444", "#f97316", "#ffffff"]}
      sparkSize={10}
      sparkRadius={16}
      sparkCount={8}
      duration={380}
    >
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        {showFooter && <Footer />}

        {showJoinButton && (
          <div className="fixed bottom-5 right-5 z-40">
            <StarBorder
              as="a"
              href={siteData.joinDiceFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              theme={theme}
              color="#ef4444"
              trailColor="#f97316"
              backgroundColor="#dc2626"
              textColor="#ffffff"
              radius={999}
              duration={4}
              className="font-semibold text-sm shadow-xl shadow-red-600/30 hover:scale-105 transition-transform"
            >
              <span>Join DICE</span>
              <ArrowUpRight className="h-4 w-4" />
            </StarBorder>
          </div>
        )}
      </div>
    </ClickSpark>
  )
}
