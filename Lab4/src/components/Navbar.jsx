import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ChevronDown, GraduationCap, Phone, Mail, MapPin } from 'lucide-react';

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleMouseEnter = (menu) => setActiveDropdown(menu);
  const handleMouseLeave = () => setActiveDropdown(null);

  return (
    <>
      <div className="header-top">
        <div className="container">
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span><Phone size={14} /> +1 (800) 555-AURELIA</span>
            <span><Mail size={14} /> admissions@aurelia.edu</span>
          </div>
          <div>
            <span><MapPin size={14} /> Crestview Campus, CA</span>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="container nav-container">
          <Link to="/" className="brand-logo">
            <GraduationCap size={32} color="#800020" />
            <span>AURELIA</span>
          </Link>

          <ul className="nav-links">
            <li className="nav-item">
              <NavLink to="/" end>Home</NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink to="/about">About Us</NavLink>
            </li>

            {/* Academics Dropdown */}
            <li 
              className="nav-item"
              onMouseEnter={() => handleMouseEnter('academics')}
              onMouseLeave={handleMouseLeave}
            >
              <NavLink to="/academics">
                Academics <ChevronDown size={14} />
              </NavLink>
              {activeDropdown === 'academics' && (
                <ul className="dropdown-menu">
                  <li className="dropdown-item"><Link to="/academics/ug">Undergraduate</Link></li>
                  <li className="dropdown-item"><Link to="/academics/pg">Postgraduate</Link></li>
                  <li className="dropdown-item"><Link to="/academics/phd">PhD Programs</Link></li>
                </ul>
              )}
            </li>

            {/* Admissions Dropdown */}
            <li 
              className="nav-item"
              onMouseEnter={() => handleMouseEnter('admissions')}
              onMouseLeave={handleMouseLeave}
            >
              <NavLink to="/admissions">
                Admissions <ChevronDown size={14} />
              </NavLink>
              {activeDropdown === 'admissions' && (
                <ul className="dropdown-menu">
                  <li className="dropdown-item"><Link to="/admissions/eligibility">Eligibility</Link></li>
                  <li className="dropdown-item"><Link to="/admissions/process">Application Process</Link></li>
                  <li className="dropdown-item"><Link to="/admissions/dates">Important Dates</Link></li>
                </ul>
              )}
            </li>

            {/* Research Dropdown */}
            <li 
              className="nav-item"
              onMouseEnter={() => handleMouseEnter('research')}
              onMouseLeave={handleMouseLeave}
            >
              <NavLink to="/research">
                Research <ChevronDown size={14} />
              </NavLink>
              {activeDropdown === 'research' && (
                <ul className="dropdown-menu">
                  <li className="dropdown-item"><Link to="/research#areas">Research Areas</Link></li>
                  <li className="dropdown-item"><Link to="/research#publications">Publications</Link></li>
                </ul>
              )}
            </li>

            <li className="nav-item">
              <NavLink to="/campus-life">Campus Life</NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/placements">Placements</NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact">Contact Us</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}