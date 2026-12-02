
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          <i className="bi bi-globe-africa me-2"></i>
         CHULA SAFARIS
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto">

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
              <Link className="nav-link" to="/#contact">Contact</Link>
            </li>

            <li className="nav-item ms-lg-3">
              <Link className="btn btn-light text-success" to="/login">
                Login
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
