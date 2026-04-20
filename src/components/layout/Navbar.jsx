import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import { navigation } from '../../data/navigation.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">
            <img src={logo} alt="Creative Foundation logo" />
          </span>
          <span>
            <strong>Creative International School</strong>
            {/* <small>School</small> */}
          </span>
        </NavLink>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-menu ${open ? 'nav-menu--open' : ''}`}>
          {navigation.map((item) => (
            <div className="nav-menu__item" key={item.label}>
              <NavLink to={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
              {item.children ? (
                <div className="nav-menu__dropdown">
                  {item.children.map((child) => (
                    <NavLink key={child.label} to={child.href} onClick={() => setOpen(false)}>
                      {child.label}
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
