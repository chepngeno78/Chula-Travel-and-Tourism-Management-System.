
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import API from '../services/api';

function Booking() {
    const location = useLocation();
    const navigate = useNavigate();

    const selectedDestination = location.state?.destination;

    const [destinations, setDestinations] = useState([]);

    const [formData, setFormData] = useState({
        destination: selectedDestination?.id
            ? String(selectedDestination.id)
            : '',
        travel_date: '',
        number_of_people: 1,
        contact_phone: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Store the booking ID after successful booking creation.
    const [bookingId, setBookingId] = useState(null);

    const [paymentRequested, setPaymentRequested] = useState(false);

    // Fetch destinations.
    useEffect(() => {
        const fetchDestinations = async () => {
            try {
                const response = await API.get('destinations/');

                const data = Array.isArray(response.data)
                    ? response.data
                    : response.data.results || [];

                setDestinations(data);

                if (data.length === 0) {
                    setError('No destinations found.');
                }
            } catch (err) {
                console.error('Destination fetching error:', err);
                setError('Unable to load destinations.');
            }
        };

        fetchDestinations();
    }, []);

    // Update selected destination.
    useEffect(() => {
        if (selectedDestination?.id) {
            setFormData((previous) => ({
                ...previous,
                destination: String(selectedDestination.id)
            }));
        }
    }, [selectedDestination?.id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleCancel = () => {
        if (selectedDestination?.id) {
            navigate(`/destinations/${selectedDestination.id}`);
        } else {
            navigate('/destinations');
        }
    };

    const currentDestination = destinations.find(
        (destination) =>
            String(destination.id) === String(formData.destination)
    );

    // Create booking and initiate M-Pesa payment.
    const handleBooking = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            let currentBookingId = bookingId;

            // Create the booking only once.
            if (!currentBookingId) {
                const bookingResponse = await API.post('bookings/', {
                    ...formData,
                    number_of_people: Number(formData.number_of_people)
                });

                currentBookingId = bookingResponse.data.id;

                if (!currentBookingId) {
                    throw new Error(
                        'Booking was created, but no booking ID was returned.'
                    );
                }

                setBookingId(currentBookingId);
            }

            // Initiate M-Pesa STK Push.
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
                'Booking or payment error:',
                err.response?.data || err
            );

            const responseError = err.response?.data;

            setError(
                responseError?.error ||
                (responseError
                    ? Object.values(responseError).flat().join(' ')
                    : err.message) ||
                'Unable to complete the request. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-7">

                    <div className="card shadow border-0 p-4">

                        <h2 className="text-center text-success fw-bold mb-4">
                            <i className="bi bi-calendar-check me-2"></i>
                            Book Your Trip
                        </h2>

                        {message && (
                            <div className="alert alert-success">
                                {message}
                            </div>
                        )}

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        {bookingId && (
                            <div className="alert alert-info">
                                Booking reference: #{bookingId}
                            </div>
                        )}

                        <form onSubmit={handleBooking}>

                            {/* Destination */}
                            <div className="mb-3">
                                <label className="form-label fw-bold">
                                    Select Destination
                                </label>

                                <select
                                    name="destination"
                                    className="form-select"
                                    value={formData.destination}
                                    onChange={handleChange}
                                    required
                                    disabled={!!bookingId}
                                >
                                    <option value="">
                                        Choose a destination
                                    </option>

                                    {destinations.map((destination) => (
                                        <option
                                            key={destination.id}
                                            value={destination.id}
                                        >
                                            {destination.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Destination Price */}
                            {currentDestination && (
                                <div className="alert alert-success">
                                    <h6 className="fw-bold mb-1">
                                        Selected Destination:
                                        {' '}{currentDestination.name}
                                    </h6>

                                    <p className="mb-0">
                                        Price: KSh{' '}
                                        {Number(
                                            currentDestination.price
                                        ).toLocaleString('en-KE')}
                                    </p>
                                </div>
                            )}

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

                            {/* M-Pesa Phone Number */}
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

                                <small className="text-muted">
                                    Enter the phone number registered
                                    with M-Pesa.
                                </small>
                            </div>

                            {/* Buttons */}
                            <div className="d-flex gap-3">

                                {!paymentRequested && (
                                    <button
                                        type="submit"
                                        className="btn btn-success flex-grow-1"
                                        disabled={loading || destinations.length === 0}
                                    >
                                        <i className="bi bi-phone me-2"></i>

                                        {loading
                                            ? 'Please wait...'
                                            : bookingId
                                                ? 'Retry M-Pesa Payment'
                                                : 'Book and Pay with M-Pesa'}
                                    </button>
                                )}

                                <button
                                    type="button"
                                    className="btn btn-outline-danger flex-grow-1"
                                    onClick={handleCancel}
                                    disabled={loading}
                                >
                                    Cancel
                                </button>

                            </div>

                        </form>

                        {paymentRequested && (
                            <div className="text-center mt-4">
                                <i className="bi bi-phone text-success fs-1"></i>

                                <p className="fw-bold mt-2">
                                    Check your phone for the M-Pesa prompt.
                                </p>

                                <p className="text-muted">
                                    Enter your M-Pesa PIN to complete payment.
                                    Your booking will be confirmed after
                                    Safaricom sends a successful callback.
                                </p>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Booking;
