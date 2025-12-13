import React from 'react'
import './Side.css'
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar">
      <ul>
        <li><Link to="/">  🏠  Home</Link></li>
        <li><Link to="/trending">  🔥  Trending</Link></li>
        <li><Link to="/music">  🎵   Music</Link></li>
        <li><Link to="/gaming"> 🎮  Gaming</Link></li>
      </ul>
    </div>
  )
}

export default Sidebar
