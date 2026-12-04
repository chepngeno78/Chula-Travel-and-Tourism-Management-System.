
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function Dashboard() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionMessage, setActionMessage] = useState('');
    const [cancellingId, setCancellingId] = useState(null);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem('token');

                const response = await API.get('bookings/', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = Array.isArray(response.data)
                    ? response.data
                    : response.data.results || [];

                setBookings(data);

            } catch (err) {
                console.error(
                    'Bookings error:',
                    err.response?.data || err.message
                );

                setError('Unable to load your bookings. Please log in again if your session has expired.');

            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, []);

    // Cancel an existing pending booking
    const handleCancelBooking = async (bookingId) => {

        const confirmed = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmed) {
            return;
        }

        try {
            setCancellingId(bookingId);
            setActionMessage('');
            setError('');

            const token = localStorage.getItem('token');

            await API.post(
                `bookings/${bookingId}/cancel/`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setBookings((previousBookings) =>
                previousBookings.map((booking) =>
                    booking.id === bookingId
                        ? { ...booking, status: 'Cancelled' }
                        : booking
                )
            );

            setActionMessage('Your booking has been cancelled successfully.');

        } catch (err) {
            console.error(
                'Cancellation error:',
                err.response?.data || err.message
            );

            setError(
                err.response?.data?.message ||
                'Unable to cancel this booking. Please try again.'
            );

        } finally {
            setCancellingId(null);
        }
    };

    return (
        <div className="container py-5">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-success fw-bold">
                    User Dashboard
                </h2>

                <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

            <div className="card shadow p-4 mb-4">
                <h4>Welcome to Chula Safaris</h4>
                <p className="text-muted mb-0">
                    Manage your travel activities and discover
                    beautiful destinations across Kenya.
                </p>
            </div>

            <div className="row g-4">

                <div className="col-md-4">
                    <div className="card shadow h-100 p-3">
                        <h5 className="text-success">
                            Explore Destinations
                        </h5>
                        <p>Discover amazing places in Kenya.</p>

                        <Link to="/destinations" className="btn btn-success">
                            View Destinations
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow h-100 p-3">
                        <h5 className="text-success">
                            My Bookings
                        </h5>
                        <p>View and manage your travel bookings.</p>

                        <Link to="/booking" className="btn btn-success">
                            Make a Booking
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow h-100 p-3">
                        <h5 className="text-success">
                            My Profile
                        </h5>
                        <p>Manage your personal account.</p>

                        <Link to="/profile" className="btn btn-success">
                            View Profile
                        </Link>
                    </div>
                </div>

            </div>

            {/* MY BOOKINGS SECTION */}
            <div className="card shadow mt-5">

                <div className="card-header bg-success text-white py-3">
                    <h4 className="mb-0">
                        <i className="bi bi-calendar-check me-2"></i>
                        My Bookings
                    </h4>
                </div>

                <div className="card-body">

                    {loading && (
                        <p className="text-muted">
                            Loading your bookings...
                        </p>
                    )}

                    {error && (
                        <div className="alert alert-danger">
                            {error}
                        </div>
                    )}

                    {actionMessage && (
                        <div className="alert alert-success">
                            {actionMessage}
                        </div>
                    )}

                    {!loading && !error && bookings.length === 0 && (
                        <div className="text-center py-4">
                            <i className="bi bi-calendar-x fs-1 text-muted"></i>

                            <h5 className="mt-3">
                                No bookings yet
                            </h5>

                            <p className="text-muted">
                                You have not booked any trips yet.
                            </p>

                            <Link to="/destinations" className="btn btn-success">
                                Explore Destinations
                            </Link>
                        </div>
                    )}

                    {!loading && bookings.length > 0 && (
                        <div className="table-responsive">

                            <table className="table table-bordered table-hover align-middle">

                                <thead className="table-light">
                                    <tr>
                                        <th>#</th>
                                        <th>Destination</th>
                                        <th>Travel Date</th>
                                        <th>Travellers</th>
                                        <th>Phone</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {bookings.map((booking, index) => (
                                        <tr key={booking.id}>

                                            <td>{index + 1}</td>

                                            <td>
                                                {booking.destination_name}
                                            </td>

                                            <td>{booking.travel_date}</td>

                                            <td>{booking.number_of_people}</td>

                                            <td>{booking.contact_phone}</td>

                                            <td>
                                                <span className={`badge ${
                                                    booking.status === 'Pending'
                                                        ? 'bg-warning text-dark'
                                                        : booking.status === 'Confirmed'
                                                            ? 'bg-success'
                                                            : 'bg-secondary'
                                                }`}>
                                                    {booking.status}
                                                </span>
                                            </td>

                                            <td>
                                                {booking.status === 'Pending' ? (
                                                    <button
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => handleCancelBooking(booking.id)}
                                                        disabled={cancellingId === booking.id}
                                                    >
                                                        <i className="bi bi-x-circle me-1"></i>

                                                        {cancellingId === booking.id
                                                            ? 'Cancelling...'
                                                            : 'Cancel Booking'}
                                                    </button>
                                                ) : (
                                                    <span className="text-muted">
                                                        No action
                                                    </span>
                                                )}
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </div>
            </div>

        </div>
    );
}

export default Dashboard;
