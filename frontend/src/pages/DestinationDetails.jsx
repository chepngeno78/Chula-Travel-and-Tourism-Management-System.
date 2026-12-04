
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';

function DestinationDetails() {
  const { id } = useParams();

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    API.get(`destinations/${id}/`)
      .then((response) => {
        setDestination(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching destination:', error);
        setError('Unable to load destination details.');
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="text-center py-5">Loading destination...</p>;
  }

  if (error) {
    return <p className="text-danger text-center py-5">{error}</p>;
  }

  if (!destination) {
    return <p className="text-center py-5">Destination not found.</p>;
  }

  const imageUrl = destination.image
    ? destination.image.startsWith('http')
      ? destination.image
      : `http://127.0.0.1:8000${destination.image}`
    : 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200';

  return (
    <div className="container py-5">

      <Link to="/destinations" className="btn btn-outline-success mb-4">
        ← Back to Destinations
      </Link>

      <div className="card shadow border-0">
        <img
          src={imageUrl}
          alt={destination.name}
          className="card-img-top"
          style={{ height: '450px', objectFit: 'cover' }}
        />

        <div className="card-body p-4">

          <h1 className="fw-bold">{destination.name}</h1>

          <p className="text-muted">
            <i className="bi bi-geo-alt-fill text-success"></i>{' '}
            {destination.location}
          </p>

          <hr />

          <h5>About this destination</h5>

          <p>{destination.description}</p>

          <h4 className="text-success fw-bold">
            KSh {Number(destination.price).toLocaleString('en-KE')}
          </h4>

          <Link
    to="/booking"
    state={{ destination: destination }}
    className="btn btn-success mt-3"
>
    <i className="bi bi-calendar-check me-2"></i>
    Book This Destination
</Link>

        </div>
      </div>
    </div>
  );
}

export default DestinationDetails;
