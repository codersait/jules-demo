import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Design1 from './pages/Design1';
import Design2 from './pages/Design2';
import Design3 from './pages/Design3';
import Design4 from './pages/Design4';
import Design5 from './pages/Design5';

const Home = () => (
  <div style={{ textAlign: 'center', padding: '50px', fontFamily: 'sans-serif' }}>
    <h1>Sait Ibrahim - Personal Website Project</h1>
    <p>Select a design concept below:</p>
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '30px' }}>
      <Link to="/1" style={linkStyle}>Design 1 (Minimal)</Link>
      <Link to="/2" style={linkStyle}>Design 2 (Dev/Terminal)</Link>
      <Link to="/3" style={linkStyle}>Design 3 (AI/Future)</Link>
      <Link to="/4" style={linkStyle}>Design 4 (Education)</Link>
      <Link to="/5" style={linkStyle}>Design 5 (Product)</Link>
    </div>
  </div>
);

const linkStyle = {
  padding: '15px 25px',
  background: '#333',
  color: 'white',
  textDecoration: 'none',
  borderRadius: '8px',
  fontWeight: 'bold',
  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
};

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/1" element={<Design1 />} />
        <Route path="/2" element={<Design2 />} />
        <Route path="/3" element={<Design3 />} />
        <Route path="/4" element={<Design4 />} />
        <Route path="/5" element={<Design5 />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
