import { Routes, Route } from 'react-router-dom';
import Login from './Page/Login';
import Register from './Page/Register';
import Dashboard from './Page/Dashboard';
import TesLogin from './Page/teslogin';

// Kalau nanti ada halaman lain:
// import Register from './Page/Register';
// import Home from './Page/Home';

function App() {
  return (
    <Routes>
      {/* Halaman utama / root */}
      <Route path="/" element={<Login />} />

      <Route path="/login" element={<Login />} />
      <Route path="/Register" element={<Register />} />   
      <Route path="/Dashboard" element={<Dashboard />} />   
      <Route path="/teslogin" element={<TesLogin />} />   


      {/* 404 / not found */}
      <Route path="*" element={<div className="flex min-h-screen items-center justify-center text-2xl font-bold">404 - Halaman tidak ditemukan</div>} />
    </Routes>
  );
}

export default App;