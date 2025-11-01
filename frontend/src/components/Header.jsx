import { useState } from "react"
import "../App.css"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="plp-header">
      <div className="header-top">
        <div className="header-left">
          <div className="logo-symbol">◆</div>
        </div>

        <div className="header-logo">
          <span className="logo-text">LOGO</span>
        </div>

        <div className="header-right">
          <button className="icon-btn" aria-label="Search">
            🔍
          </button>
          <button className="icon-btn" aria-label="Wishlist">
            ❤️
          </button>
          <button className="icon-btn" aria-label="Cart">
            🛒
          </button>
          <button className="icon-btn" aria-label="Account">
            👤
          </button>
          <select className="language-dropdown" aria-label="Language">
            <option value="en">ENG</option>
            <option value="es">ESP</option>
            <option value="fr">FRA</option>
          </select>
          <button className="hamburger-btn" onClick={toggleMenu} aria-label="Menu">
            ☰
          </button>
        </div>
      </div>

      <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
        <a href="#shop" className="nav-link" onClick={() => setIsMenuOpen(false)}>
          SHOP
        </a>
        <a href="#skills" className="nav-link" onClick={() => setIsMenuOpen(false)}>
          SKILLS
        </a>
        <a href="#stories" className="nav-link" onClick={() => setIsMenuOpen(false)}>
          STORIES
        </a>
        <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>
          ABOUT
        </a>
        <a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>
          CONTACT US
        </a>
      </nav>


    </header>
  )
}

export default Header
