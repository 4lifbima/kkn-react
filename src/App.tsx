import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DPL from './components/DPL';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Programs from './components/Programs';
import Team from './components/Team';

import TeamDetail from './pages/TeamDetail';

import { ThemeProvider } from './contexts/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-white dark:bg-neutral-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
          
          <Navbar />

          <Routes>

            {/* Homepage */}
            <Route
              path="/"
              element={
                <main>
                  <Hero />
                  <About />
                  <Programs />
                  <DPL />
                  <Team />
                  <Contact />
                </main>
              }
            />

            {/* Detail Team */}
            <Route path="/team/:slug" element={<TeamDetail />} />

          </Routes>

          <Footer />

        </div>
      </Router>
    </ThemeProvider>
  );
}