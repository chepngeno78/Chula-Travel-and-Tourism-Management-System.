
function About() {
  return (
    <section className="bg-light py-5" id="about">
      <div className="container text-center">
        <h2 className="fw-bold">About Chula Safaris</h2>

        <p className="mt-3">
          We help travellers discover Kenya's beautiful destinations
          and enjoy memorable travel experiences.
        </p>

        <div className="row mt-4">
          <div className="col-md-4">
            <i className="bi bi-globe-africa text-success fs-1"></i>
            <h5 className="mt-3">Explore Destinations</h5>
            <p>Discover amazing places across Kenya.</p>
          </div>

          <div className="col-md-4">
            <i className="bi bi-calendar-check text-success fs-1"></i>
            <h5 className="mt-3">Easy Booking</h5>
            <p>Plan and book your travel experiences.</p>
          </div>

          <div className="col-md-4">
            <i className="bi bi-heart text-success fs-1"></i>
            <h5 className="mt-3">Memorable Experiences</h5>
            <p>Create unforgettable memories in Kenya.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
