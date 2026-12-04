
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function AdminDashboard() {
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [actionMessage, setActionMessage] = useState('');
    const [processingId, setProcessingId] = useState(null);

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    // Fetch dashboard information
    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [bookingResponse, destinationResponse] =
                    await Promise.all([
                        API.get('bookings/'),
                        API.get('destinations/')
                    ]);

                const bookingData = Array.isArray(bookingResponse.data)
                    ? bookingResponse.data
                    : bookingResponse.data.results || [];

                const destinationData = Array.isArray(destinationResponse.data)
                    ? destinationResponse.data
                    : destinationResponse.data.results || [];

                setBookings(bookingData);
                setDestinations(destinationData);

            } catch (err) {
                console.error(
                    'Admin dashboard error:',
                    err.response?.data || err.message
                );

                setError('Unable to load dashboard information.');

            } finally {
                setLoading(false);
            }
        };

        fetchAdminData();
    }, []);

    // Admin logout
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    // Confirm booking
    const handleConfirmBooking = async (bookingId) => {
        const confirmed = window.confirm(
            'Are you sure you want to confirm this booking?'
        );

        if (!confirmed) return;

        try {
            setProcessingId(bookingId);
            setError('');
            setActionMessage('');

            await API.post(`bookings/${bookingId}/confirm/`, {});

            setBookings(previousBookings =>
                previousBookings.map(booking =>
                    booking.id === bookingId
                        ? { ...booking, status: 'Confirmed' }
                        : booking
                )
            );

            setActionMessage('Booking confirmed successfully.');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to confirm booking. Please try again.'
            );

        } finally {
            setProcessingId(null);
        }
    };

    // Cancel booking
    const handleCancelBooking = async (bookingId) => {
        const confirmed = window.confirm(
            'Are you sure you want to cancel this booking?'
        );

        if (!confirmed) return;

        try {
            setProcessingId(bookingId);
            setError('');
            setActionMessage('');

            await API.post(`bookings/${bookingId}/cancel/`, {});

            setBookings(previousBookings =>
                previousBookings.map(booking =>
                    booking.id === bookingId
                        ? { ...booking, status: 'Cancelled' }
                        : booking
                )
            );

            setActionMessage('Booking cancelled successfully.');

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to cancel booking. Please try again.'
            );

        } finally {
            setProcessingId(null);
        }
    };

    // Calculate booking statistics
    const pendingBookings = bookings.filter(
        booking => booking.status === 'Pending'
    ).length;

    const confirmedBookings = bookings.filter(
        booking => booking.status === 'Confirmed'
    ).length;

    const cancelledBookings = bookings.filter(
        booking => booking.status === 'Cancelled'
    ).length;

    const statistics = [
        {
            title: 'Total Bookings',
            value: bookings.length,
            icon: 'bi-calendar-check',
            color: 'primary'
        },
        {
            title: 'Pending Bookings',
            value: pendingBookings,
            icon: 'bi-clock-history',
            color: 'warning'
        },
        {
            title: 'Confirmed Bookings',
            value: confirmedBookings,
            icon: 'bi-check-circle',
            color: 'success'
        },
        {
            title: 'Cancelled Bookings',
            value: cancelledBookings,
            icon: 'bi-x-circle',
            color: 'danger'
        }
    ];

    return (
        <div className="container-fluid py-5 px-md-5">

            {/* Dashboard Header */}
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-success">
                        <i className="bi bi-speedometer2 me-2"></i>
                        Admin Dashboard
                    </h2>

                    <p className="text-muted mb-0">
                        Welcome, {user.username || 'Administrator'}.
                        Manage CHULA SAFARIS operations here.
                    </p>
                </div>

                <button
                    className="btn btn-danger mt-3 mt-md-0"
                    onClick={handleLogout}
                >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                </button>
            </div>

            {/* Messages */}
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

            {loading ? (

                <div className="text-center py-5">
                    <div className="spinner-border text-success"></div>
                    <p className="mt-2">Loading dashboard...</p>
                </div>

            ) : (

                <>

                    {/* Statistics Cards */}
                    <div className="row g-4 mb-5">

                        {statistics.map((item, index) => (
                            <div
                                className="col-md-6 col-xl-3"
                                key={index}
                            >
                                <div className="card shadow-sm border-0 h-100">
                                    <div className="card-body d-flex justify-content-between align-items-center">

                                        <div>
                                            <p className="text-muted mb-2">
                                                {item.title}
                                            </p>

                                            <h2 className="fw-bold mb-0">
                                                {item.value}
                                            </h2>
                                        </div>

                                        <div className={`text-${item.color} fs-1`}>
                                            <i className={`bi ${item.icon}`}></i>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Destinations Management */}
                    <div className="card shadow-sm border-0 mb-5">
                        <div className="card-body d-flex flex-wrap justify-content-between align-items-center">

                            <div>
                                <h5 className="fw-bold text-success">
                                    <i className="bi bi-geo-alt me-2"></i>
                                    Destinations Management
                                </h5>

                                <p className="text-muted mb-0">
                                    Currently registered destinations:
                                    <strong className="ms-1">
                                        {destinations.length}
                                    </strong>
                                </p>
                            </div>

                            <Link
                                to="/destinations"
                                className="btn btn-success mt-3 mt-md-0"
                            >
                                View Destinations
                            </Link>

                        </div>
                    </div>

                    {/* Customer Bookings */}
                    <div className="card shadow-sm border-0">

                        <div className="card-header bg-success text-white py-3">
                            <h5 className="mb-0 fw-bold">
                                <i className="bi bi-calendar-check me-2"></i>
                                Customer Bookings
                            </h5>
                        </div>

                        <div className="card-body">

                            {bookings.length === 0 ? (

                                <div className="text-center py-4">
                                    <i className="bi bi-calendar-x fs-1 text-muted"></i>

                                    <h5 className="mt-3">
                                        No bookings available
                                    </h5>
                                </div>

                            ) : (

                                <div className="table-responsive">

                                    <table className="table table-bordered table-hover align-middle">

                                        <thead className="table-light">
                                            <tr>
                                                <th>#</th>
                                                <th>Customer</th>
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
                                                        {booking.username || booking.user}
                                                    </td>

                                                    <td>
                                                        {booking.destination_name}
                                                    </td>

                                                    <td>
                                                        {booking.travel_date}
                                                    </td>

                                                    <td>
                                                        {booking.number_of_people}
                                                    </td>

                                                    <td>
                                                        {booking.contact_phone}
                                                    </td>

                                                    {/* Booking Status */}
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

                                                    {/* Booking Actions */}
                                                    <td>

                                                        {booking.status === 'Pending' ? (

                                                            <div className="d-flex gap-2">

                                                                <button
                                                                    className="btn btn-sm btn-success"
                                                                    onClick={() => handleConfirmBooking(booking.id)}
                                                                    disabled={processingId === booking.id}
                                                                >
                                                                    {processingId === booking.id
                                                                        ? 'Processing...'
                                                                        : 'Confirm'}
                                                                </button>

                                                                <button
                                                                    className="btn btn-sm btn-danger"
                                                                    onClick={() => handleCancelBooking(booking.id)}
                                                                    disabled={processingId === booking.id}
                                                                >
                                                                    {processingId === booking.id
                                                                        ? 'Processing...'
                                                                        : 'Cancel'}
                                                                </button>

                                                            </div>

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

                </>
            )}

        </div>
    );
}

export default AdminDashboard;
