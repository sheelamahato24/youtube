import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import Home from './Home';
import Gaming from './Gaming';
import Trending from './Trending';
import Music from './Music';
import Login from './Login';
import Signup from './Signup';
import Videos from './Videos';
import Play from './Play';

function App() {
  return (
    <div>
      <Navbar />

      <div className="main-container">
        <Sidebar />

        <div className="content">

          <Routes>
            <Route 
              path="/" 
              element={<><Home /><Videos /> </>} />

            <Route path="/trending" element={<Trending />} />
            <Route path="/music" element={<Music />} />
            <Route path="/gaming" element={<Gaming />} />

            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
        <Route path="/watch/:id" element={<Play />} />

          </Routes>

        </div>
      </div>
    </div>
  );
}

export default App;
