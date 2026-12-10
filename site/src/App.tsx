import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { LabIntroProvider } from "@/components/LabIntroContext"
import { RouteTransition } from "@/components/RouteTransition"
import { SmoothScroll } from "@/components/SmoothScroll"
import { HomePage } from "@/pages/HomePage"

const WorkPage = lazy(() =>
  import("@/pages/WorkPage").then((m) => ({ default: m.WorkPage }))
)
const PrototypeDetailPage = lazy(() =>
  import("@/pages/PrototypeDetailPage").then((m) => ({ default: m.PrototypeDetailPage }))
)
const ChroniclePage = lazy(() =>
  import("@/pages/ChroniclePage").then((m) => ({ default: m.ChroniclePage }))
)
const ChronicleDetailPage = lazy(() =>
  import("@/pages/ChronicleDetailPage").then((m) => ({ default: m.ChronicleDetailPage }))
)
const ResearchPage = lazy(() =>
  import("@/pages/ResearchPage").then((m) => ({ default: m.ResearchPage }))
)
const DepartmentPage = lazy(() =>
  import("@/pages/DepartmentPage").then((m) => ({ default: m.DepartmentPage }))
)
const DeanProfilePage = lazy(() =>
  import("@/pages/DeanProfilePage").then((m) => ({ default: m.DeanProfilePage }))
)
const RegisterPage = lazy(() =>
  import("@/pages/RegisterPage").then((m) => ({ default: m.RegisterPage }))
)
const NotFoundPage = lazy(() =>
  import("@/pages/NotFoundPage").then((m) => ({ default: m.NotFoundPage }))
)

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SmoothScroll />
      <ErrorBoundary>
        <LabIntroProvider>
          <RouteTransition>
          {(displayLocation) => (
            <Suspense fallback={null}>
              <Routes location={displayLocation}>
                <Route path="/" element={<HomePage />} />

                {/* Work & Grants */}
                <Route path="/work" element={<WorkPage section="prototypes" />} />
                <Route path="/work/prototypes" element={<WorkPage section="prototypes" />} />
                <Route path="/work/funded-grants" element={<WorkPage section="grants" />} />
                <Route path="/work/grants" element={<WorkPage section="grants" />} />
                <Route path="/work/open-tracks" element={<WorkPage section="open" />} />
                <Route path="/work/tracks" element={<WorkPage section="open" />} />
                <Route path="/work/:slug" element={<PrototypeDetailPage />} />
                <Route path="/projects" element={<WorkPage section="prototypes" />} />
                <Route path="/projects/:slug" element={<PrototypeDetailPage />} />
                <Route path="/Funding" element={<WorkPage section="grants" />} />
                <Route path="/funding" element={<WorkPage section="grants" />} />

                {/* Unified Field Chronicle + individual entry URLs + legacy route aliases */}
                <Route path="/chronicle" element={<ChroniclePage initialCategory="all" />} />
                <Route path="/chronicle/:slug" element={<ChronicleDetailPage />} />
                <Route path="/event" element={<ChroniclePage initialCategory="event" />} />
                <Route path="/Hackathons" element={<ChroniclePage initialCategory="hackathon" />} />
                <Route path="/hackathons" element={<ChroniclePage initialCategory="hackathon" />} />
                <Route path="/competitions" element={<ChroniclePage initialCategory="competition" />} />
                <Route path="/national" element={<ChroniclePage initialCategory="visit" />} />
                <Route path="/FDP" element={<ChroniclePage initialCategory="fdp" />} />
                <Route path="/fdp" element={<ChroniclePage initialCategory="fdp" />} />

                {/* Research & Patents */}
                <Route path="/research" element={<ResearchPage section="publications" />} />
                <Route path="/research/publications" element={<ResearchPage section="publications" />} />
                <Route path="/research/patents" element={<ResearchPage section="patents" />} />

                {/* Department & Contact */}
                <Route path="/about" element={<DepartmentPage focusContact={false} />} />
                <Route path="/about/dr-rajneesh-talwar" element={<DeanProfilePage />} />
                <Route path="/dean" element={<DeanProfilePage />} />
                <Route path="/contact" element={<DepartmentPage focusContact={true} />} />

                {/* Standalone Registration */}
                <Route path="/register/:eventId" element={<RegisterPage />} />

                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          )}
        </RouteTransition>
      </LabIntroProvider>
      </ErrorBoundary>
    </BrowserRouter>
  )
}

export default App
