
import Hero from '../components/Hero';
import DestinationCard from '../components/DestinationCard';
import About from '../components/About';

function Home() {
  return (
    <>
      <Hero />

      <section className="container py-5" id="destinations">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Popular Destinations</h2>
          <p className="text-muted">
            Discover some of Kenya's most beautiful attractions.
          </p>
        </div>

        <div className="row g-4">
          <DestinationCard
            image="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800"
            name="Maasai Mara"
            description="Experience amazing wildlife and the famous Great Migration."
          />

          <DestinationCard
            image="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=800"
            name="Diani Beach"
            description="Enjoy beautiful beaches, ocean views and water activities."
          />

          <DestinationCard
            image="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800"
            name="Amboseli National Park"
            description="Discover elephants and beautiful mountain scenery."
          />
        </div>
      </section>

      <About />
    </>
  );
}

export default Home;
