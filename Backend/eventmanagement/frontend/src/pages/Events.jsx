import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Events() {

  const user = JSON.parse(localStorage.getItem("user"));

  const userRole = user?.role?.trim().toUpperCase();

  const isOrganizer = userRole === "ORGANIZER";
  const isVolunteer = userRole === "VOLUNTEER";

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    eventDate: "",
    volunteerRequired: "",
    category: "",
    status: "UPCOMING"
  });

  const loadEvents = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/events"
      );

      setEvents(response.data);

    } catch (error) {

      console.error("Error loading events:", error);

      setMessage("Unable to load events.");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const clearForm = () => {

    setFormData({
      title: "",
      description: "",
      location: "",
      eventDate: "",
      volunteerRequired: "",
      category: "",
      status: "UPCOMING"
    });

    setMessage("");
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!isOrganizer) {

      setMessage(
        "Only organizers can create events."
      );

      return;
    }

    try {

      await axios.post(
        "http://localhost:8080/api/events",

        {
          ...formData,
          volunteerRequired:
            Number(formData.volunteerRequired)
        },

        {
          headers: {
            "X-User-Email": user?.email
          }
        }
      );

      setMessage(
        "Event created successfully!"
      );

      clearForm();

      await loadEvents();

    } catch (error) {

      console.error(
        "Error creating event:",
        error
      );

      if (error.response?.status === 403) {

        setMessage(
          "Only organizers can create events."
        );

      } else {

        setMessage(
          "Failed to create event."
        );
      }
    }
  };

  const deleteEvent = async (id) => {

    if (!isOrganizer) {

      setMessage(
        "Only organizers can delete events."
      );

      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await axios.delete(
        `http://localhost:8080/api/events/${id}`,

        {
          headers: {
            "X-User-Email": user?.email
          }
        }
      );

      setMessage(
        "Event deleted successfully."
      );

      await loadEvents();

    } catch (error) {

      console.error(
        "Error deleting event:",
        error
      );

      setMessage(
        "Failed to delete event."
      );
    }
  };

  const registerForEvent = (eventId) => {

    if (!user) {

      setMessage(
        "Please login to register for an event."
      );

      return;
    }

    if (!isVolunteer) {

      setMessage(
        "Only volunteers can register for events."
      );

      return;
    }

    setMessage(
      `Registration selected for event ${eventId}.`
    );
  };

  return (

    <div className="events-page">

      <div className="page-container">

        {/* Header */}

        <div className="page-header">

          <div>

            <span className="hero-badge">
              EventConnect
            </span>

            <h1>Events</h1>

            <p>
              Discover and manage community events.
            </p>

          </div>

          {isOrganizer && (
            <span className="role-badge organizer-badge">
              Organizer Mode
            </span>
          )}

          {isVolunteer && (
            <span className="role-badge volunteer-badge">
              Volunteer Mode
            </span>
          )}

        </div>

        {/* Organizer Create Form */}

        {isOrganizer && (

          <div className="create-event-card">

            <div className="create-event-header">

              <div>

                <h2>Create New Event</h2>

                <p>
                  Organize a new event and find volunteers
                  to participate.
                </p>

              </div>

              <div className="create-event-icon">
                📅
              </div>

            </div>

            <div className="form-divider"></div>

            <form
              onSubmit={handleSubmit}
              className="event-form"
            >

              <div className="form-group full-width">

                <label htmlFor="title">
                  Event Title
                </label>

                <input
                  id="title"
                  type="text"
                  name="title"
                  placeholder="Enter event title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group full-width">

                <label htmlFor="description">
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe your event..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                />

              </div>

              <div className="form-row">

                <div className="form-group">

                  <label htmlFor="location">
                    Location
                  </label>

                  <input
                    id="location"
                    type="text"
                    name="location"
                    placeholder="Event location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="form-group">

                  <label htmlFor="eventDate">
                    Event Date
                  </label>

                  <input
                    id="eventDate"
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              <div className="form-row">

                <div className="form-group">

                  <label htmlFor="volunteerRequired">
                    Volunteers Required
                  </label>

                  <input
                    id="volunteerRequired"
                    type="number"
                    name="volunteerRequired"
                    placeholder="Number of volunteers"
                    value={formData.volunteerRequired}
                    onChange={handleChange}
                    min="1"
                    required
                  />

                </div>

                <div className="form-group">

                  <label htmlFor="category">
                    Category
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select category
                    </option>

                    <option value="Education">
                      Education
                    </option>

                    <option value="Environment">
                      Environment
                    </option>

                    <option value="Social">
                      Social Service
                    </option>

                    <option value="Health">
                      Health
                    </option>

                    <option value="Community">
                      Community
                    </option>

                    <option value="Fundraising">
                      Fundraising
                    </option>

                  </select>

                </div>

              </div>

              <div className="form-actions">

                <button
                  type="button"
                  className="secondary-button"
                  onClick={clearForm}
                >
                  Clear
                </button>

                <button
                  type="submit"
                  className="primary-button"
                >
                  + Create Event
                </button>

              </div>

            </form>

            {message && (
              <div className="event-message">
                {message}
              </div>
            )}

          </div>
        )}

        {/* Volunteer information */}

        {isVolunteer && (

          <div className="info-card">

            <div className="info-icon">
              🙋
            </div>

            <div>

              <h3>Volunteer Mode</h3>

              <p>
                Browse available events and register
                for opportunities that interest you.
              </p>

              <span>
                Only organizers can create and manage events.
              </span>

            </div>

          </div>
        )}

        {/* Not logged in */}

        {!user && (

          <div className="info-card">

            <div className="info-icon">
              🔐
            </div>

            <div>

              <h3>Login Required</h3>

              <p>
                Login to register for events as a volunteer.
              </p>

              <Link
                to="/login"
                className="primary-button inline-button"
              >
                Login
              </Link>

            </div>

          </div>
        )}

        {/* Messages */}

        {message && !isOrganizer && (
          <div className="event-message standalone-message">
            {message}
          </div>
        )}

        {/* Events */}

        <section className="events-section">

          <div className="section-heading left">

            <h2>All Events</h2>

            <p>
              Explore events and volunteer opportunities.
            </p>

          </div>

          {loading && (

            <div className="empty-card">
              <div className="loading-spinner"></div>
              <p>Loading events...</p>
            </div>
          )}

          {!loading && events.length === 0 && (

            <div className="empty-card">

              <div className="empty-icon">
                📅
              </div>

              <h3>No Events Available</h3>

              <p>
                There are currently no events.
              </p>

            </div>
          )}

          {!loading && events.length > 0 && (

            <div className="event-grid">

              {events.map((event) => (

                <div
                  className="event-card"
                  key={event.id}
                >

                  <div className="event-card-top">

                    <span className="event-category">
                      {event.category || "Community"}
                    </span>

                    <span className="status-badge">
                      {event.status || "UPCOMING"}
                    </span>

                  </div>

                  <h3>
                    {event.title}
                  </h3>

                  <p className="event-description">
                    {event.description ||
                      "No description available."}
                  </p>

                  <div className="event-details">

                    <div>
                      <span>📍</span>
                      {event.location}
                    </div>

                    <div>
                      <span>📅</span>
                      {event.eventDate}
                    </div>

                    <div>
                      <span>👥</span>
                      {event.volunteerRequired} volunteers needed
                    </div>

                  </div>

                  <div className="event-card-actions">

                    {isOrganizer && (

                      <button
                        className="delete-button"
                        onClick={() =>
                          deleteEvent(event.id)
                        }
                      >
                        Delete Event
                      </button>

                    )}

                    {isVolunteer && (

                      <button
                        className="primary-button full-button"
                        onClick={() =>
                          registerForEvent(event.id)
                        }
                      >
                        Register as Volunteer
                      </button>

                    )}

                    {!user && (

                      <Link
                        to="/login"
                        className="primary-button full-button"
                      >
                        Login to Register
                      </Link>

                    )}

                  </div>

                </div>

              ))}

            </div>
          )}

        </section>

      </div>

    </div>
  );
}

export default Events;