import './App.css'
import { Routes, Route } from 'react-router-dom'
import Privacy from './pages/Privacy'
import HomePage from './pages/HomePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy" element={<Privacy />} />
    </Routes>
  )
}

export default App;
