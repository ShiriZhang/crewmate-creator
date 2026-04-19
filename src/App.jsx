import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import CreateCrewmate from './pages/CreateCrewmate'
import CrewmateSummary from './pages/CrewmateSummary'
import CrewmateDetail from './pages/CrewmateDetail'
import EditCrewmate from './pages/EditCrewmate'

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>Crewmate Creator</h1>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/create">Create</Link>
          <Link to="/crewmates">Summary</Link>
        </nav>
      </header>

      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateCrewmate />} />
          <Route path="/crewmates" element={<CrewmateSummary />} />
          <Route path="/crewmates/:id" element={<CrewmateDetail />} />
          <Route path="/crewmates/:id/edit" element={<EditCrewmate />} />
        </Routes>
      </main>
    </div>
  )
}