
import { useState } from 'react';
import API from '../services/api';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [responseMessage, setResponseMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResponseMessage('');

        try {
            const response = await API.post('send/', formData);

            setResponseMessage(response.data.message);

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });

        } catch (error) {
            console.error(error.response?.data || error);
            setResponseMessage(
                'Message could not be sent. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact-page py-5">
            <div className="container">

                <div className="text-center mb-5">
                    <h6 className="text-success fw-bold">
                        CHULA SAFARIS
                    </h6>
                    <h1 className="fw-bold">Contact Us</h1>
                    <p className="text-muted">
                        Have a question or want to plan your next adventure?
                        We would love to hear from you.
                    </p>
                </div>

                <div className="row g-4">

                    {/* Contact Information */}
                    <div className="col-md-5">
                        <div className="card bg-success text-white shadow border-0 h-100">
                            <div className="card-body p-4">

                                <h4 className="fw-bold text-warning mb-4">
                                    Get In Touch
                                </h4>

                                <div className="d-flex align-items-center mb-4">
                                    <i className="bi bi-geo-alt-fill text-warning fs-3 me-3"></i>
                                    <div>
                                        <h6 className="fw-bold mb-1">Location</h6>
                                        <p className="mb-0">
                                            Accra Tower, Nairobi, Kenya
                                        </p>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center mb-4">
                                    <i className="bi bi-telephone-fill text-warning fs-3 me-3"></i>
                                    <div>
                                        <h6 className="fw-bold mb-1">Phone Number</h6>
                                        <a
                                            href="tel:+254747011788"
                                            className="text-white text-decoration-none"
                                        >
                                            +254 747 011 788
                                        </a>
                                    </div>
                                </div>

                                <div className="d-flex align-items-center mb-4">
                                    <i className="bi bi-envelope-fill text-warning fs-3 me-3"></i>
                                    <div>
                                        <h6 className="fw-bold mb-1">Email Address</h6>
                                        <a
                                            href="mailto:Chulasafaris@gmail.com"
                                            className="text-white text-decoration-none"
                                        >
                                            Chulasafaris@gmail.com
                                        </a>
                                    </div>
                                </div>

                                <p className="mt-3">
                                    Let us help you discover Kenya's beautiful
                                    destinations and unforgettable experiences.
                                </p>

                                <a
                                    href="https://wa.me/254747011788"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-warning fw-bold mt-2"
                                >
                                    <i className="bi bi-whatsapp me-2"></i>
                                    Chat on WhatsApp
                                </a>

                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="col-md-7">
                        <div className="card shadow-sm border-0 p-4">

                            <h4 className="fw-bold mb-4">
                                Send Us a Message
                            </h4>

                            {responseMessage && (
                                <div className="alert alert-info">
                                    {responseMessage}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        className="form-control"
                                        placeholder="Enter message subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Message
                                    </label>
                                    <textarea
                                        name="message"
                                        className="form-control"
                                        rows="5"
                                        placeholder="Write your message here..."
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-success w-100"
                                    disabled={loading}
                                >
                                    {loading ? 'Sending...' : 'Send Message'}
                                    <i className="bi bi-send-fill ms-2"></i>
                                </button>

                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Contact;
