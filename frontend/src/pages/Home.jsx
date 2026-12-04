
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';

function Home() {
    return (
        <>
            <Hero />

            {/* Brand Introduction */}
            <section className="container py-5" id="about">
                <div className="row align-items-center g-4">

                    <div className="col-md-6">
                        <span className="text-success fw-bold text-uppercase">
                            Welcome to Chula Safaris
                        </span>

                        <h2 className="fw-bold display-6 mt-2">
                            A Journey Beyond the Ordinary
                        </h2>
                    </div>

                    <div className="col-md-6">
                        <p className="text-muted fs-5">
                            {/* Kenya is more than a destination.
                            It is a collection of extraordinary
                            landscapes, wildlife encounters and
                            cultures waiting to be discovered. */}
                        </p>

                        <p className="text-muted">
                            At Chula Safaris, we make it easier
                            to discover places worth exploring
                            and plan your next travel experience.
                        </p>
                    </div>

                </div>
            </section>

            {/* Travel Experiences */}
            <section className="bg-light py-5">
                <div className="container">

                    <div className="text-center mb-5">
                        <span className="text-success fw-bold text-uppercase">
                            Discover Your Kenya
                        </span>

                        <h2 className="fw-bold mt-2">
                            Find Your Kind of Adventure
                        </h2>

                        <p className="text-muted">
                            What kind of journey are you dreaming of?
                        </p>
                    </div>

                    <div className="row g-4">

                        <div className="col-md-6">
                            <div className="card border-0 shadow-sm h-100">
                                <img
                                    
src="https://cdn.shopify.com/s/files/1/0179/4388/7926/files/unnamed_56.png?format=auto&height=800&v=1770870183&width=1200"

                                    className="card-img-top"
                                    alt="African safari adventure"
                                    style={{
                                        height: '280px',
                                        objectFit: 'cover'
                                    }}
                                />

                                <div className="card-body p-4">
                                    <h4 className="fw-bold">
                                        <i className="bi bi-binoculars text-success me-2"></i>
                                        Into the Wild
                                    </h4>

                                    <p className="text-muted">
                                        Discover Kenya's incredible
                                        wildlife, open savannahs and
                                        unforgettable natural scenery.
                                    </p>

                                    <Link
                                        to="/destinations"
                                        className="text-success fw-bold text-decoration-none"
                                    >
                                        Discover More →
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="card border-0 shadow-sm h-100">
                                <img
                                    
src="https://www.dianisealodge.de/media/2018/10/DJI_0080-2-2.jpg"

                                    className="card-img-top"
                                    alt="Beautiful tropical beach"
                                    style={{
                                        height: '280px',
                                        objectFit: 'cover'
                                    }}
                                />

                                <div className="card-body p-4">
                                    <h4 className="fw-bold">
                                        <i className="bi bi-water text-success me-2"></i>
                                        Escape to the Coast
                                    </h4>

                                    <p className="text-muted">
                                        Unwind along beautiful beaches,
                                        enjoy ocean views and discover
                                        the charm of Kenya's coastline.
                                    </p>

                                    <Link
                                        to="/destinations"
                                        className="text-success fw-bold text-decoration-none"
                                    >
                                        Discover More →
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="container py-5">
                <div className="text-center mb-5">
                    <span className="text-success fw-bold text-uppercase">
                        Travel Made Simple
                    </span>

                    <h2 className="fw-bold mt-2">
                        Why Plan Your Trip With Us?
                    </h2>

                    <p className="text-muted">
                        Everything you need to get your next adventure started.
                    </p>
                </div>

                <div className="row g-4">

                    <div className="col-md-4 text-center">
                        <div className="mb-3">
                            <i className="bi bi-compass-fill text-success fs-1"></i>
                        </div>

                        <h5 className="fw-bold">
                            Explore With Confidence
                        </h5>

                        <p className="text-muted">
                            Find destination information, locations
                            and prices before making your choice.
                        </p>
                    </div>

                    <div className="col-md-4 text-center">
                        <div className="mb-3">
                            <i className="bi bi-calendar2-check-fill text-success fs-1"></i>
                        </div>

                        <h5 className="fw-bold">
                            Convenient Online Booking
                        </h5>

                        <p className="text-muted">
                            Choose your destination, select your
                            travel date and submit your booking online.
                        </p>
                    </div>

                    <div className="col-md-4 text-center">
                        <div className="mb-3">
                            <i className="bi bi-person-check-fill text-success fs-1"></i>
                        </div>

                        <h5 className="fw-bold">
                            Keep Your Plans Organized
                        </h5>

                        <p className="text-muted">
                            Access your account and keep track of
                            your travel booking information.
                        </p>
                    </div>

                </div>
            </section>

            {/* Call to Action */}
            <section
                className="text-white text-center py-5"
            
                id="contact"
            >
                <div className="container py-3">

                    {/* <h2 className="fw-bold display-6">
                        Your Next Great Story Begins in Kenya.
                    </h2>

                    <p className="fs-5 mt-3 mb-4">
                        Find a destination that inspires you
                        and start planning your next adventure.
                    </p>

                    <Link
                        to="/destinations"
                        className="btn btn-light btn-lg text-success fw-bold px-4"
                    >
                        Explore Destinations
                    </Link> */}

                </div>
            </section>
        </>
    );
}

export default Home;
