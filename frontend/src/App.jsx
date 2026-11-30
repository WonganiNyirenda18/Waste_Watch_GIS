import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import OverviewDashboard from './pages/OverviewDashboard'
import SuitabilityAnalysis from './pages/SuitabilityAnalysis'
import SuitabilityMap from './pages/SuitabilityMap'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<OverviewDashboard />} />
        <Route path="/suitability-analysis" element={<SuitabilityAnalysis />} />
        <Route path="/suitability-map" element={<SuitabilityMap />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
