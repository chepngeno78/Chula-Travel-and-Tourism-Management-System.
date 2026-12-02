
function Footer() {
  return (
    <footer className="bg-success text-white text-center py-4" id="contact">
      <div className="container">
        <h5 className="fw-bold">CHULA SAFARIS</h5>

        <p className="mb-2">
          Discover Kenya. Experience Adventure. Create Memories.
        </p>

        <div className="mb-3">
          <a href="#destinations" className="text-white mx-2">
            Destinations
          </a>

          <a href="#about" className="text-white mx-2">
            About Us
          </a>

          <a href="#contact" className="text-white mx-2">
            Contact
          </a>
        </div>

        <p className="mb-0">
          &copy; 2026 Chula Safaris. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
