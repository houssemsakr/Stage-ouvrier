import React from 'react';
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import home from '../../assets/images/home.jpg';
import './Header.css';

const Header = () => {
  return (
    <header>
      <Link to="/" className="logo">
        <img src={home} alt="Logo" />
      </Link>

      <nav className="navigate">
        <ul>
          <li>  <NavLink 
        to="/" 
        className={({ isActive }) => isActive ? 'active' : ''}
        end > Home</NavLink ></li>
          <li><NavLink  to="/clubs">Les clubs</NavLink ></li>
          <li><NavLink  to="/evenements">Les événements</NavLink ></li>
          <li><NavLink  to="/salles-activites">Salles d'activités</NavLink ></li>
          <li><NavLink  to="/contact">Contact</NavLink ></li>
        </ul>
      </nav>
      <div id="menu"><i className="fas fa-bars"></i></div>
    </header>
  );
};

export default Header;