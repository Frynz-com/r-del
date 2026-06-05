import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Tippgeber from './pages/Tippgeber'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tippgeber" element={<Tippgeber />} />
    </Routes>
  )
}
