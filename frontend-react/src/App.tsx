import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Medicos from './pages/Medicos';
import Pacientes from './pages/Pacientes';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', fontFamily: 'sans-serif' }}>
        <Sidebar />
        <Routes>
          <Route path="/" element={<Navigate to="/medicos" replace />} />
          <Route path="/medicos" element={<Medicos />} />
          <Route path="/pacientes" element={<Pacientes />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;