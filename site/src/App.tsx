import { useEffect } from "react"
import { HashRouter, Route, Routes, useLocation } from "react-router-dom"
import { LabIntroProvider } from "@/components/LabIntroContext"
import { HomePage } from "@/pages/HomePage"
import { WorkPage } from "@/pages/WorkPage"
import { ChroniclePage } from "@/pages/ChroniclePage"
import { ResearchPage } from "@/pages/ResearchPage"
import { DepartmentPage } from "@/pages/DepartmentPage"
import { RegisterPage } from "@/pages/RegisterPage"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export function App() {
  return (
    <HashRouter>
      <LabIntroProvider>
        <ScrollToTop />
        <Routes>
        <Route path="/" element={<HomePage />} />

        {/* Work & Grants */}
        <Route path="/work" element={<WorkPage initialTab="prototypes" />} />
        <Route path="/projects" element={<WorkPage initialTab="prototypes" />} />
        <Route path="/Funding" element={<WorkPage initialTab="grants" />} />
        <Route path="/funding" element={<WorkPage initialTab="grants" />} />

        {/* Unified Field Chronicle + legacy route aliases */}
        <Route path="/chronicle" element={<ChroniclePage initialCategory="all" />} />
        <Route path="/event" element={<ChroniclePage initialCategory="event" />} />
        <Route path="/Hackathons" element={<ChroniclePage initialCategory="hackathon" />} />
        <Route path="/hackathons" element={<ChroniclePage initialCategory="hackathon" />} />
        <Route path="/competitions" element={<ChroniclePage initialCategory="competition" />} />
        <Route path="/national" element={<ChroniclePage initialCategory="visit" />} />
        <Route path="/FDP" element={<ChroniclePage initialCategory="fdp" />} />
        <Route path="/fdp" element={<ChroniclePage initialCategory="fdp" />} />

        {/* Research & Patents */}
        <Route path="/research" element={<ResearchPage />} />

        {/* Department & Contact */}
        <Route path="/about" element={<DepartmentPage focusContact={false} />} />
        <Route path="/contact" element={<DepartmentPage focusContact={true} />} />

        {/* Standalone Registration */}
        <Route path="/register/:eventId" element={<RegisterPage />} />

          <Route path="*" element={<HomePage />} />
        </Routes>
      </LabIntroProvider>
    </HashRouter>
  )
}

export default App
