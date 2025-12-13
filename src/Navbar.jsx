import React from 'react';
import './Nav.css';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className='navbar'>
      <span className='treeline'>☰</span>

      <p className='icon'> ▶</p>
      <p className='youtube'>YouTube</p>
      <div className='search'>
        <input type='text' className="search-bar" placeholder='Search.......' />
        <button className='mics'> 🔍 </button>
       </div>
       <button className="mic">🎤</button>
       <button className='create'>＋ Create</button>
       <span className="ico">🔔</span>
      <Link to="/login"><button className='btn'>Login</button></Link>
    </nav>
  );
}

export default Navbar;
