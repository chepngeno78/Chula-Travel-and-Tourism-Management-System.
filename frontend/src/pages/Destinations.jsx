
import { useEffect, useState } from 'react';
import API from '../services/api';
import DestinationCard from '../components/DestinationCard';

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
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Explore Kenya</h1>
        <p className="text-muted">
          Discover beautiful destinations and plan your next adventure.
        </p>
      </div>

      {loading && <p className="text-center">Loading destinations...</p>}

      {error && <p className="text-danger text-center">{error}</p>}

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

      {!loading && !error && destinations.length === 0 && (
        <p className="text-center">No destinations available.</p>
      )}
    </section>
  );
}

export default Destinations;
