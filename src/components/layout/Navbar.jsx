import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import { navigation } from '../../data/navigation.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeMenu = () => {
    setOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <span className="brand__mark">
            <img src={logo} alt="Creative Foundation logo" />
          </span>
          <span className="brand__text">
            <strong className="brand__name">Creative International School</strong>
            <strong className="brand__affiliation">CBSE Affiliated-1131258</strong>
            {/* <small>School</small> */}
          </span>
        </NavLink>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => {
            setOpen((current) => !current);
            setOpenDropdown(null);
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-menu ${open ? 'nav-menu--open' : ''}`}>
          {navigation.map((item) => (
            <div
              className={`nav-menu__item ${
                openDropdown === item.label ? 'nav-menu__item--dropdown-open' : ''
              }`}
              key={item.label}
              onMouseEnter={() => {
                if (item.children) {
                  setOpenDropdown(item.label);
                }
              }}
              onMouseLeave={() => {
                if (item.children) {
                  setOpenDropdown(null);
                }
              }}
              onFocus={() => {
                if (item.children) {
                  setOpenDropdown(item.label);
                }
              }}
              onBlur={(event) => {
                if (item.children && !event.currentTarget.contains(event.relatedTarget)) {
                  setOpenDropdown(null);
                }
              }}
            >
              <div className="nav-menu__row">
                <NavLink to={item.href} onClick={closeMenu}>
                  {item.label}
                </NavLink>
                {item.children ? (
                  <button
                    className="nav-menu__dropdown-toggle"
                    type="button"
                    aria-expanded={openDropdown === item.label}
                    aria-label={`Toggle ${item.label} menu`}
                    onClick={() =>
                      setOpenDropdown((current) => (current === item.label ? null : item.label))
                    }
                  >
                    +
                  </button>
                ) : null}
              </div>
              {item.children ? (
                <div className="nav-menu__dropdown">
                  {item.children.map((child) => (
                    <NavLink key={child.label} to={child.href} onClick={closeMenu}>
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
