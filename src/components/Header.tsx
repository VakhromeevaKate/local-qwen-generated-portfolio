import React from 'react'
import { Link } from 'react-router-dom'

interface HeaderProps {
  currentPage: string
}

const Header: React.FC<HeaderProps> = ({ currentPage }) => {
  return (
    <header className="header">
      <nav className="nav">
        <ul className="nav-list">
          <li className="nav-item">
            <Link to="/" className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}>
              Главная
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/portfolio" className={currentPage === 'portfolio' ? 'nav-link active' : 'nav-link'}>
              Портфолио
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
