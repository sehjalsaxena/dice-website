import { Component, type ErrorInfo, type ReactNode } from "react"
import { HazardBar } from "@/components/LabStripe"

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  isChunkError: boolean
}

const CHUNK_RELOAD_KEY = "dice_chunk_reload_attempted"

function isDynamicImportError(error: Error): boolean {
  const msg = `${error.name} ${error.message}`.toLowerCase()
  return (
    msg.includes("dynamically imported module") ||
    msg.includes("importing a module script failed") ||
    msg.includes("chunkloaderror") ||
    msg.includes("loading chunk")
  )
}

/**
 * Catches stale lazy-chunk errors across fresh GitHub Pages deployments
 * and renders a clean DICE workbench recovery view on runtime failures.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, isChunkError: false }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      isChunkError: isDynamicImportError(error),
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (isDynamicImportError(error) && typeof window !== "undefined") {
      try {
        if (!window.sessionStorage.getItem(CHUNK_RELOAD_KEY)) {
          window.sessionStorage.setItem(CHUNK_RELOAD_KEY, "1")
          window.location.reload()
          return
        }
      } catch {
        // Ignore sessionStorage restrictions and render recovery UI
      }
    }
    if (import.meta.env.DEV) {
      console.error("[DICE ErrorBoundary]", error, info.componentStack)
    }
  }

  private handleReload = () => {
    try {
      window.sessionStorage.removeItem(CHUNK_RELOAD_KEY)
    } catch {
      // Ignore
    }
    window.location.reload()
  }

  private handleHome = () => {
    const base = import.meta.env.BASE_URL || "/"
    window.location.assign(base)
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children
    }

    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
        <HazardBar height="beam" />
        <div className="max-w-xl mx-auto px-6 py-16 space-y-6 text-center">
          <span className="inline-block bg-[#111113] text-[#FACC15] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em]">
            {this.state.isChunkError ? "Site Updated" : "Workbench Recovery"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {this.state.isChunkError
              ? "A newer build of DICE Lab is live."
              : "Something interrupted this page."}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            {this.state.isChunkError
              ? "Reload once to fetch the latest routes and assets from GitHub Pages."
              : "Reload this view or return to the DICE Lab overview."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-foreground text-background px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] hover:opacity-90 cursor-pointer"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={this.handleHome}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-border bg-card px-5 font-mono text-xs font-semibold uppercase tracking-[0.12em] hover:border-foreground/50 cursor-pointer"
            >
              Back to Overview
            </button>
          </div>
        </div>
        <HazardBar height="beam" />
      </div>
    )
  }
}
