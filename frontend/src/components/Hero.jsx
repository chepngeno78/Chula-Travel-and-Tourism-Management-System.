
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <section className="hero-section text-center text-white">
      <div className="container hero-content">

        <span className="badge bg-success px-3 py-2 mb-3">
          CHULA SAFARIS
        </span>

        <h1 className="display-3 fw-bold">
          Discover the Beauty of Kenya
        </h1>

        <p className="lead mt-3">
          Explore amazing destinations, experience adventures
          and create unforgettable memories.
        </p>

        <Link
          to="/destinations"
          className="btn btn-warning btn-lg mt-3 fw-bold"
        >
          Explore Destinations <i className="bi bi-arrow-right"></i>
        </Link>

      </div>
    </section>
  );
}

export default Hero;
