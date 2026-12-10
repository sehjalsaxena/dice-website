import type { ReactNode } from "react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"

interface LayoutProps {
  children: ReactNode
  showFooter?: boolean
}

export function Layout({ children, showFooter = true }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-x-clip">
      <Navbar />
      <main id="main-content" className="flex-1 pt-[70px]">
        {children}
      </main>
      {showFooter && <Footer />}
    </div>
  )
}
