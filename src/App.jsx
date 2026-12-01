import { Route, Routes, BrowserRouter } from "react-router-dom"
import { Dashboard } from "./pages/Dashboard/Dashboard"
import { Skills } from "./pages/SkillsPage/Skills"
import { Project } from "./pages/Projects/projects"
import { About } from "./pages/AboutPage/About"

function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/skills" element={<Skills/>}/>
        <Route path="/Project" element={<Project/>}/>
        <Route path="/About" element={<About/>}/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
