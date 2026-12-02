import { Link } from 'react-router-dom';
function DestinationCard({ id, image, name, location, description, price }) {
  // Use a default image when Django has no uploaded image
 const displayImage = image
  ? image.startsWith("http")
    ? image
    : `http://127.0.0.1:8000${image}`
  : "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800";

  return (
    <div className="col-md-4">
      <div className="card shadow-sm h-100">

        <img
          src={displayImage}
          className="card-img-top destination-image"
          alt={name}
        />

        <div className="card-body">

          <h5 className="card-title fw-bold">{name}</h5>

          <p className="text-muted mb-2">
            <i className="bi bi-geo-alt-fill text-success"></i>{" "}
            {location}
          </p>

          <p className="card-text">
            {description}
          </p>

          <h6 className="text-success fw-bold">
            KSh {Number(price).toLocaleString("en-KE")}
          </h6>

          <Link
  to={`/destinations/${id}`}
  className="btn btn-success"
>
  Explore More
</Link>

        </div>
      </div>
    </div>
  );
}

export default DestinationCard;
