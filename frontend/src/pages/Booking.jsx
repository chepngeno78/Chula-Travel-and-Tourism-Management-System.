
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import API from '../services/api';

function Booking() {
    const location = useLocation();
    const navigate = useNavigate();

    // Get destination selected from DestinationDetails page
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

    // Fetch destinations from Django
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

    // Update selected destination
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

    // Cancel booking and return to previous destination
    const handleCancel = () => {
        if (selectedDestination?.id) {
            navigate(`/destinations/${selectedDestination.id}`);
        } else {
            navigate('/destinations');
        }
    };

    // Find selected destination details
    const currentDestination = destinations.find(
        (destination) =>
            String(destination.id) === String(formData.destination)
    );

    // Submit booking to Django
    const handleBooking = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');
        setLoading(true);

        try {
            await API.post('bookings/', {
                ...formData,
                number_of_people: Number(formData.number_of_people)
            });

            setMessage('Your booking was submitted successfully!');

            setFormData({
                destination: '',
                travel_date: '',
                number_of_people: 1,
                contact_phone: ''
            });

        } catch (err) {
            console.error('Booking error:', err.response?.data || err);

            const errors = err.response?.data;

            setError(
                errors
                    ? Object.values(errors).flat().join(' ')
                    : 'Booking failed. Please try again.'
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

                            {/* Selected Destination Price */}
                            {currentDestination && (
                                <div className="alert alert-success">
                                    <h6 className="fw-bold mb-1">
                                        Selected Destination:
                                        {' '}{currentDestination.name}
                                    </h6>

                                    <p className="mb-0">
                                        Price: KSh{' '}
                                        {Number(currentDestination.price).toLocaleString('en-KE')}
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
                                />
                            </div>

                            {/* Contact Phone */}
                            <div className="mb-4">
                                <label className="form-label fw-bold">
                                    Contact Phone
                                </label>

                                <input
                                    type="tel"
                                    name="contact_phone"
                                    className="form-control"
                                    placeholder="Enter your phone number"
                                    value={formData.contact_phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Submit and Cancel Buttons */}
                            <div className="d-flex gap-3">

                                <button
                                    type="submit"
                                    className="btn btn-success flex-grow-1"
                                    disabled={loading || destinations.length === 0}
                                >
                                    <i className="bi bi-check-circle me-2"></i>
                                    {loading ? 'Submitting...' : 'Submit Booking'}
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-outline-danger flex-grow-1"
                                    onClick={handleCancel}
                                    disabled={loading}
                                >
                                    <i className="bi bi-x-circle me-2"></i>
                                    Cancel
                                </button>

                            </div>

                        </form>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default Booking;
