import React from 'react'
import './Side.css'
import { Link } from 'react-router-dom';

function Sidebar({ sidebarOpen }) {
  return (
     <div className={sidebarOpen ? "sidebar open" : "sidebar close"}>
       <ul>
         <li>
           <Link to="/">
             <span className="s-icon">🏠</span>
              {sidebarOpen && <span className="s-text">Home</span>}
          </Link>
        </li>
        <li>
           <Link to="/trending">
           <span className="s-icon">🔥</span>
           {sidebarOpen && <span className="s-text">Short</span>}
           </Link></li>
           <li>
           <Link to="/music">
           <span className="s-icon">🎵</span>
           {sidebarOpen && <span className="s-text">Music</span>}
          </Link>
        </li>
        <li>
          <Link to="/gaming">
            <span className="s-icon">🎮</span>
            {sidebarOpen && <span className="s-text">Gaming</span>}
          </Link>
        </li>
      </ul>
    </div>
  );
}
export default Sidebar ;
