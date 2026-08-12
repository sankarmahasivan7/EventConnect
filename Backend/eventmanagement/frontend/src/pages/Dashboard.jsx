import { Link } from "react-router-dom";

function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user"));

  const role = user?.role?.trim().toUpperCase();

  const isOrganizer = role === "ORGANIZER";
  const isVolunteer = role === "VOLUNTEER";

  return (
    <div className="page-container">

      <section className="dashboard-header">

        <div>
          <span className="hero-badge">
            {role || "USER"}
          </span>

          <h1>
            Welcome back, {user?.name || "User"} 👋
          </h1>

          <p>
            Manage your EventConnect activities from here.
          </p>
        </div>

      </section>

      <div className="dashboard-grid">

        {/* Events */}
        <div className="dashboard-card">

          <div className="dashboard-icon">
            📅
          </div>

          <h2>Events</h2>

          <p>
            Browse community events and discover
            volunteering opportunities.
          </p>

          <Link
            to="/events"
            className="primary-button dashboard-button"
          >
            View Events
          </Link>

        </div>

        {/* Organizer */}
        {isOrganizer && (
          <div className="dashboard-card">

            <div className="dashboard-icon">
              🎯
            </div>

            <h2>Organizer</h2>

            <p>
              Create new events and manage your existing
              community events.
            </p>

            <Link
              to="/events"
              className="primary-button dashboard-button"
            >
              Manage Events
            </Link>

          </div>
        )}

        {/* Volunteer */}
        {isVolunteer && (
          <div className="dashboard-card">

            <div className="dashboard-icon">
              🙋
            </div>

            <h2>Volunteer</h2>

            <p>
              Explore available events and register as
              a volunteer.
            </p>

            <Link
              to="/events"
              className="primary-button dashboard-button"
            >
              Find Events
            </Link>

          </div>
        )}

      </div>

    </div>
  );
}

export default Dashboard;