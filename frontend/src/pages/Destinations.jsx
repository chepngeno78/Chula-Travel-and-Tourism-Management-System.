
import { useEffect, useState } from 'react';
import API from '../services/api';
import DestinationCard from '../components/DestinationCard';
import './Destinations.css';

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedDestination, setSelectedDestination] = useState(null);

  const [formData, setFormData] = useState({
    travel_date: '',
    number_of_people: 1,
    contact_phone: ''
  });

  const [bookingId, setBookingId] = useState(null);
  const [paymentRequested, setPaymentRequested] = useState(false);
  const [message, setMessage] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fetch destinations from Django.
  useEffect(() => {
    API.get('destinations/')
      .then((response) => {
        const data = Array.isArray(response.data)
          ? response.data
          : response.data.results || [];

        setDestinations(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching destinations:', err);
        setError('Unable to load destinations. Please try again.');
        setLoading(false);
      });
  }, []);

  // Open booking popup.
  const openBooking = (destination) => {
    setSelectedDestination(destination);

    setFormData({
      travel_date: '',
      number_of_people: 1,
      contact_phone: ''
    });

    setBookingId(null);
    setPaymentRequested(false);
    setMessage('');
    setPaymentError('');
  };

  // Close popup.
  const closeBooking = () => {
    setSelectedDestination(null);
    setBookingId(null);
    setPaymentRequested(false);
    setMessage('');
    setPaymentError('');
  };

  // Handle form changes.
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Create booking and initiate M-Pesa.
  const handleBooking = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setPaymentError('');
    setMessage('');

    try {
      let currentBookingId = bookingId;

      // Create booking only once.
      if (!currentBookingId) {
        const bookingResponse = await API.post('bookings/', {
          destination: selectedDestination.id,
          travel_date: formData.travel_date,
          number_of_people: Number(formData.number_of_people),
          contact_phone: formData.contact_phone
        });

        currentBookingId = bookingResponse.data.id;

        if (!currentBookingId) {
          throw new Error('Booking ID was not returned by the server.');
        }

        setBookingId(currentBookingId);
      }

      // Request M-Pesa STK Push.
      const paymentResponse = await API.post(
        'payments/stk-push/',
        {
          booking_id: currentBookingId,
          phone_number: formData.contact_phone
        }
      );

      setPaymentRequested(true);

      setMessage(
        paymentResponse.data.message ||
        'M-Pesa prompt sent. Check your phone and enter your PIN.'
      );

    } catch (err) {
      console.error(
        'Booking/payment error:',
        err.response?.data || err
      );

      const responseError = err.response?.data;

      setPaymentError(
        responseError?.error ||
        (responseError
          ? Object.values(responseError).flat().join(' ')
          : err.message) ||
        'Unable to complete your booking. Please try again.'
      );

    } finally {
      setSubmitting(false);
    }
  };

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
                onBook={openBooking}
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

      {/* Booking Popup */}
      {selectedDestination && (
        <div
          className="booking-modal-backdrop"
          role="presentation"
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
          >

            <div className="d-flex justify-content-between align-items-center mb-3">

              <h4
                id="booking-modal-title"
                className="fw-bold text-success mb-0"
              >
                <i className="bi bi-calendar-check me-2"></i>
                Book Your Trip
              </h4>

              {!bookingId && (
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeBooking}
                  aria-label="Close"
                ></button>
              )}

            </div>

            <div className="alert alert-success">
              <strong>{selectedDestination.name}</strong>

              <p className="mb-0">
                {selectedDestination.location}
              </p>

              <p className="mb-0 mt-2">
                 KSh{' '}
                {Number(selectedDestination.price).toLocaleString('en-KE')}
              </p>
            </div>

            {bookingId && (
              <div className="alert alert-info">
                Booking reference: #{bookingId}
              </div>
            )}

            {message && (
              <div className="alert alert-success">
                {message}
              </div>
            )}

            {paymentError && (
              <div className="alert alert-danger">
                {paymentError}
              </div>
            )}

            {!paymentRequested && (
              <form onSubmit={handleBooking}>

                {/* Travel Date */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Travel Date
                  </label>

                  <input
                    type="date"
                    name="travel_date"
                    className="form-control"
                    min={new Date().toLocaleDateString('en-CA')}
                    value={formData.travel_date}
                    onChange={handleChange}
                    required
                    disabled={!!bookingId}
                  />
                </div>

                {/* Number of Travellers */}
                <div className="mb-3">
                  <label className="form-label fw-bold">
                    Number of Travellers
                  </label>

                  <input
                    type="number"
                    name="number_of_people"
                    className="form-control"
                    min="1"
                    value={formData.number_of_people}
                    onChange={handleChange}
                    required
                    disabled={!!bookingId}
                  />
                </div>

                {/* M-Pesa Phone */}
                <div className="mb-4">
                  <label className="form-label fw-bold">
                    M-Pesa Phone Number
                  </label>

                  <input
                    type="tel"
                    name="contact_phone"
                    className="form-control"
                    placeholder="e.g. 0712345678"
                    value={formData.contact_phone}
                    onChange={handleChange}
                    required
                    disabled={!!bookingId}
                  />
                </div>

                <div className="d-flex gap-2">

                  {!bookingId && (
                    <button
                      type="button"
                      className="btn btn-outline-secondary w-50"
                      onClick={closeBooking}
                      disabled={submitting}
                    >
                      Cancel
                    </button>
                  )}

                  <button
                    type="submit"
                    className="btn btn-success flex-grow-1"
                    disabled={submitting}
                  >
                    <i className="bi bi-phone me-2"></i>

                    {submitting
                      ? 'Please wait...'
                      : bookingId
                        ? 'Retry M-Pesa Payment'
                        : 'Book and Pay with M-Pesa'}
                  </button>

                </div>

              </form>
            )}

            {paymentRequested && (
              <div className="text-center mt-3">

                <i className="bi bi-phone text-success fs-1"></i>

                <h5 className="fw-bold mt-2">
                  Check Your Phone
                </h5>

                <p className="text-muted">
                  Enter your M-Pesa PIN to complete payment.
                  Your booking will be confirmed after successful
                  payment verification.
                </p>

                <button
                  type="button"
                  className="btn btn-success w-100"
                  onClick={closeBooking}
                >
                  Done
                </button>

              </div>
            )}

          </div>
        </div>
      )}

    </section>
  );
}

export default Destinations;
