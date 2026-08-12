import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="page-container">

      {/* Hero */}
      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-badge">
            Community Event Platform
          </span>

          <h1>
            Connect. Volunteer.
            <span> Make a Difference.</span>
          </h1>

          <p>
            EventConnect helps organizers create meaningful
            events and volunteers discover opportunities
            to make a positive impact.
          </p>

          <div className="hero-buttons">

            <Link to="/events" className="primary-button">
              Explore Events
            </Link>

            <Link to="/register" className="secondary-button">
              Join EventConnect
            </Link>

          </div>

        </div>

      </section>

      {/* Features */}
      <section className="section">

        <div className="section-heading">
          <h2>Everything in one place</h2>

          <p>
            A simple platform for organizers and volunteers.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">📅</div>

            <h3>Create Events</h3>

            <p>
              Organizers can create and manage community
              events with all the important details.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🙋</div>

            <h3>Volunteer</h3>

            <p>
              Volunteers can discover events and register
              for opportunities they care about.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🤝</div>

            <h3>Build Community</h3>

            <p>
              Bring organizers and volunteers together to
              create meaningful community experiences.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;