
function DestinationCard({
  id,
  image,
  name,
  location,
  description,
  price,
  onBook
}) {

  const destinationImages = {
    "maasai mara":
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900",

    "diani beach":
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900",

    "amboseli national park":
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900",

    "lake nakuru":
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",

    "mount kenya":
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900"
  };

  const displayImage = image
    ? image.startsWith("http")
      ? image
      : `http://127.0.0.1:8000${image}`
    : destinationImages[name?.toLowerCase()] ||
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=900";

  const handleBook = () => {
    if (onBook) {
      onBook({
        id,
        name,
        location,
        price
      });
    }
  };

  return (
    <div className="col-md-6 col-lg-4">
      <div className="card destination-card shadow-sm h-100">

        <div className="destination-image-container">
          <img
            src={displayImage}
            className="card-img-top destination-image"
            alt={name}
          />
        </div>

        <div className="card-body d-flex flex-column">

          <h5 className="card-title fw-bold">
            {name}
          </h5>

          <p className="destination-location">
            <i className="bi bi-geo-alt-fill"></i>{" "}
            {location}
          </p>

          <p className="card-text text-muted">
            {description}
          </p>

          <div className="mt-auto">

            <div className="destination-price mb-3">
              {/* <small>Starting from</small> */}

              <h5 className="fw-bold mb-0">
                KSh {Number(price || 0).toLocaleString("en-KE")}
              </h5>
            </div>

            <button
              type="button"
              className="btn btn-success w-100"
              onClick={handleBook}
            >
              <i className="bi bi-calendar-check me-2"></i>
              Book Now
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default DestinationCard;
