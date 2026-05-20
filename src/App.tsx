import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { VTTApplication } from './pages/VTTApplication';
import { Layout } from './pages/Layout';
import { Landing } from './pages/Landing';
import { About, Contact, Community } from './pages/SecondaryPages';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas del portal web (con Navbar) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="community" element={<Community />} />
        </Route>
        
        {/* Ruta inmersiva del VTT (pantalla completa) */}
        <Route path="/play" element={<VTTApplication />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
