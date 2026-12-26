import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import DemoPage from './pages/DemoPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/demos/:slug" element={<DemoPage />} />
        <Route path="/vimal-innovative" element={<Navigate to="/demos/vimal-innovative" replace />} />
        <Route path="/fitknockk" element={<Navigate to="/demos/fitknockk" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
