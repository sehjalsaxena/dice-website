import { useEffect } from "react"
import { HashRouter, Route, Routes, useLocation } from "react-router-dom"
import { HomePage } from "@/pages/HomePage"
import { AboutPage } from "@/pages/AboutPage"
import { IndustrialVisitsPage } from "@/pages/IndustrialVisitsPage"
import { ProjectsPage } from "@/pages/ProjectsPage"
import { EventsPage } from "@/pages/EventsPage"
import { ResearchPage } from "@/pages/ResearchPage"
import { FdpPage } from "@/pages/FdpPage"
import { CompetitionsPage } from "@/pages/CompetitionsPage"
import { HackathonsPage } from "@/pages/HackathonsPage"
import { FundingPage } from "@/pages/FundingPage"
import { ContactPage } from "@/pages/ContactPage"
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
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/national" element={<IndustrialVisitsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/event" element={<EventsPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/FDP" element={<FdpPage />} />
        <Route path="/fdp" element={<FdpPage />} />
        <Route path="/competitions" element={<CompetitionsPage />} />
        <Route path="/Hackathons" element={<HackathonsPage />} />
        <Route path="/hackathons" element={<HackathonsPage />} />
        <Route path="/Funding" element={<FundingPage />} />
        <Route path="/funding" element={<FundingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register/:eventId" element={<RegisterPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </HashRouter>
  )
}

export default App
