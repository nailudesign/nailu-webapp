import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Create from './pages/Create';
import Gallery from './pages/Gallery';
import RightPanel from './components/RightPanel';
import { AnimatePresence } from 'framer-motion';
import { UserProvider } from './contexts/UserContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <UserProvider>
      <Router>
        <div className="h-screen bg-pop-sand/20 font-sans text-gray-800 p-0 md:p-4 lg:p-6 overflow-hidden">
          {/* Main Frame */}
          <div className="h-full w-full max-w-[1600px] mx-auto bg-white md:rounded-[2rem] md:shadow-2xl overflow-hidden flex flex-col md:flex-row relative">
            <Sidebar />
            
            {/* Center Content */}
            <div className="flex-1 flex flex-col overflow-y-auto bg-[#FAFAF9] relative">
              <Navbar />
              <main className="flex-grow p-0">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/create" element={<Create />} />
                  <Route path="/gallery" element={<Gallery />} />
                </Routes>
              </main>
            </div>

            {/* Right Panel */}
            <RightPanel />
          </div>
        </div>
      </Router>
    </UserProvider>
  );
};


export default App;