import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Home from './Home';
import Gaming from './Gaming';
import Trending from './Trending';
import Music from './Music';
import Signup from './Signup';
import Videos from './Videos';
import Play from './Play';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <>
      {/* ✅ PASS onSearch */}
      <Navbar
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onSearch={setSearchQuery}
      />

      <div className="main-container">
        <Sidebar sidebarOpen={sidebarOpen} />

        <div className="content">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Home />
                  {/* ✅ SEARCH QUERY HERE */}
                  <Videos searchQuery={searchQuery} />
                </>
              }
            />

            <Route path="/watch/:id" element={<Play />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/music" element={<Music />} />
            <Route path="/gaming" element={<Gaming />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </div>
      </div>
    </>
  );
}




export default App;
