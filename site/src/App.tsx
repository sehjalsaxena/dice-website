import { HashRouter, Route, Routes } from "react-router-dom"
import { LabIntroProvider } from "@/components/LabIntroContext"
import { RouteTransition } from "@/components/RouteTransition"
import { HomePage } from "@/pages/HomePage"
import { WorkPage } from "@/pages/WorkPage"
import { ChroniclePage } from "@/pages/ChroniclePage"
import { ChronicleDetailPage } from "@/pages/ChronicleDetailPage"
import { ResearchPage } from "@/pages/ResearchPage"
import { DepartmentPage } from "@/pages/DepartmentPage"
import { DeanProfilePage } from "@/pages/DeanProfilePage"
import { PrototypeDetailPage } from "@/pages/PrototypeDetailPage"
import { RegisterPage } from "@/pages/RegisterPage"

export function App() {
  return (
    <HashRouter>
      <LabIntroProvider>
        <RouteTransition>
          {(displayLocation) => (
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

              <Route path="*" element={<HomePage />} />
            </Routes>
          )}
        </RouteTransition>
      </LabIntroProvider>
    </HashRouter>
  )
}

export default App
