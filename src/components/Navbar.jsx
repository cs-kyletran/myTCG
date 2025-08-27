import './Navbar.css';
import { NavLink } from 'react-router-dom'

/** 
 * Navigation Bar Component
 * 
 * Displays navigation bar, routing users to desired page
 * 
 * Contains: 
 * - MyTCG Logo
 * - Links to different pages of application
 * 
*/

export default function Navbar() {
    return (
        <nav className="navbar">
            <img src='/MyTCG-logo.png' alt ='MyTCG-logo' className='MyTCG-logo'/>
            <div className="navbar-content">
                <ul className="nav-links">
                    <li><NavLink to="/home" className={({ isActive }) => isActive ? 'active' : ''}>Home</NavLink></li>
                    <li><NavLink to="/collection" className={({ isActive }) => isActive ? 'active' : ''}>Collection</NavLink></li>
                </ul>
            </div>
        </nav>
    )
}