import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-custom shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <span className="badge bg-primary">API</span>
          <span>JSONPlaceholder SPA</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Alternar navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto gap-lg-2">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link px-3 rounded ${isActive ? 'active bg-primary fw-semibold' : ''}`
                }
              >
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/usuarios"
                className={({ isActive }) =>
                  `nav-link px-3 rounded ${isActive ? 'active bg-primary fw-semibold' : ''}`
                }
              >
                Usuarios
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/publicaciones"
                className={({ isActive }) =>
                  `nav-link px-3 rounded ${isActive ? 'active bg-primary fw-semibold' : ''}`
                }
              >
                Publicaciones
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;