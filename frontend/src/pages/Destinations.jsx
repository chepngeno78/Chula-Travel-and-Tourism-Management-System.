
import { useEffect, useState } from 'react';
import API from '../services/api';
import DestinationCard from '../components/DestinationCard';
import './Destinations.css';

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    API.get('destinations/')
      .then((response) => {
        setDestinations(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching destinations:', error);
        setError('Unable to load destinations. Please try again.');
        setLoading(false);
      });
  }, []);

  return (
    <section className="destinations-page py-5">

      <div className="container">

        {/* Page Heading */}
        <div className="destinations-heading text-center mb-5">

          <span className="destination-label">
            CHULA SAFARIS
          </span>

          <h1 className="fw-bold mt-3">
            Discover Kenya
          </h1>

          <div className="gold-divider mx-auto"></div>

          <p className="text-muted mt-3">
            Explore breathtaking landscapes, beautiful beaches,
            wildlife adventures and unforgettable experiences.
          </p>

        </div>

        {/* Destination Count */}
        {!loading && !error && (
          <div className="mb-4">
            <h5 className="fw-bold destination-count">
              Explore Our Destinations
              <span className="ms-2">
                ({destinations.length})
              </span>
            </h5>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <p className="text-center py-5">
            Loading destinations...
          </p>
        )}

        {/* Error */}
        {error && (
          <p className="text-danger text-center py-4">
            {error}
          </p>
        )}

        {/* Destination Cards */}
        {!loading && !error && (
          <div className="row g-4">
            {destinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                id={destination.id}
                image={destination.image}
                name={destination.name}
                location={destination.location}
                description={destination.description}
                price={destination.price}
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && destinations.length === 0 && (
          <p className="text-center text-muted py-4">
            No destinations available at the moment.
          </p>
        )}

      </div>

    </section>
  );
}

export default Destinations;
