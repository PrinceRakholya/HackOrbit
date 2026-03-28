/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Background from './components/Background';
import Home from './pages/Home';
import Tracks from './pages/Tracks';
import Schedule from './pages/Schedule';
import Prizes from './pages/Prizes';
import FAQPage from './pages/FAQPage';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Guide from './pages/Guide';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative bg-[#050505] text-[#F4F4F0] font-sans">
        <CustomCursor />
        <Background />
        <Navbar />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tracks" element={<Tracks />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/prizes" element={<Prizes />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/guide" element={<Guide />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}


