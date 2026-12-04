
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark safari-navbar sticky-top">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-globe-africa me-2"></i>
          CHULA <span>SAFARIS</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/destinations">
                Destinations
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/#about">About</Link>
            </li>

            <li className="nav-item">
  <Link className="nav-link" to="/contact">Contact</Link>
</li>

            <li className="nav-item ms-lg-3">
              <Link className="btn login-btn" to="/login">
                Login <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
