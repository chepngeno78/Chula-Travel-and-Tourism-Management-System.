
import { useEffect, useState } from 'react';
import API from '../services/api';

function Profile() {
    const [profile, setProfile] = useState({
        username: '',
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        address: ''
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get('profiles/');

                const data = Array.isArray(response.data)
                    ? response.data[0]
                    : response.data.results?.[0];

                if (data) {
                    setProfile(data);
                } else {
                    setError('Profile information could not be found.');
                }
            } catch (err) {
                console.error('Profile error:', err.response?.data || err.message);
                setError('Unable to load your profile.');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
    e.preventDefault();

    try {
        setError('');
        setMessage('');

        await API.patch(`profiles/${profile.id}/`, {
            first_name: profile.first_name,
            last_name: profile.last_name,
            email: profile.email,
            phone: profile.phone,
            address: profile.address
        });

        setMessage('Your profile has been updated successfully!');

    } catch (err) {
        console.error('Profile update error:', err.response?.data || err.message);

        setError(
            err.response?.data?.email?.[0] ||
            'Unable to update your profile. Please try again.'
        );
    }
};

    return (
        <div className="container py-5">
            <h2 className="text-success fw-bold mb-4">
                My Profile
            </h2>

            {loading && <p>Loading profile...</p>}

            {error && (
                <div className="alert alert-danger">{error}</div>
            )}

            {message && (
                <div className="alert alert-success">{message}</div>
            )}

            {!loading && !error && (
                <div className="card shadow p-4">
                    <h5 className="text-success mb-4">
                        Personal Information
                    </h5>

                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            value={profile.username || ''}
                            readOnly
                        />
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">First Name</label>
                            <input
                                type="text"
                                name="first_name"
                                className="form-control"
                                value={profile.first_name || ''}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Last Name</label>
                            <input
                                type="text"
                                name="last_name"
                                className="form-control"
                                value={profile.last_name || ''}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={profile.email || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Phone Number</label>
                        <input
                            type="text"
                            name="phone"
                            className="form-control"
                            value={profile.phone || ''}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Address</label>
                        <textarea
                            name="address"
                            className="form-control"
                            rows="3"
                            value={profile.address || ''}
                            onChange={handleChange}
                        />
                    </div>
                    <button
    type="button"
    className="btn btn-success mt-3"
    onClick={handleUpdate}
>
    <i className="bi bi-save me-2"></i>
    Save Changes
</button>
                </div>
            )}
        </div>
    );
}

export default Profile;
