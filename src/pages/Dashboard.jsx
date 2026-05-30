import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Dashboard() {

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  const events =
    JSON.parse(
      localStorage.getItem("events")
    ) || [];

  const registrations =
    JSON.parse(
      localStorage.getItem("registrations")
    ) || [];

  const feedbacks =
    JSON.parse(
      localStorage.getItem("feedbacks")
    ) || [];

  const myEvents =
    registrations.filter(

      (item) =>

        item.studentEmail ===
        currentUser.email
    );

  const organizerEvents =
    events.filter(

      (event) =>

        event.createdBy ===
        currentUser.email
    );

  return (

    <>

      <Navbar />

      <div className="container mt-4">

        {
          currentUser.role === "organizer"

          ?

          (

            <OrganizerDashboard
              events={events}
              registrations={registrations}
              feedbacks={feedbacks}
              organizerEvents={organizerEvents}
            />

          )

          :

          (

            <StudentDashboard
              myEvents={myEvents}
            />

          )
        }

      </div>

    </>
  );
}

function OrganizerDashboard({
  events,
  registrations,
  feedbacks,
  organizerEvents
}) {

  return (

    <>

      <h2 className="mb-4">
        Organizer Dashboard
      </h2>

      <div className="row mb-4">

        <DashboardCard
          title="Total Events"
          value={organizerEvents.length}
        />

        <DashboardCard
          title="Registrations"
          value={registrations.length}
        />

        <DashboardCard
          title="Feedbacks"
          value={feedbacks.length}
        />

      </div>

      <div className="card shadow p-4 mb-4">

        <Link
          to="/create-event"
          className="btn btn-success"
        >
          Create Event
        </Link>

      </div>

      <div className="card shadow p-4 mb-4">

        <h4 className="mb-3">
          Upcoming Events
        </h4>

        <table className="table">

          <thead>

            <tr>

              <th>Title</th>
              <th>Date</th>
              <th>Venue</th>

            </tr>

          </thead>

          <tbody>

            {
              organizerEvents.map((event) => (

                <tr key={event.id}>

                  <td>{event.title}</td>
                  <td>{event.date}</td>
                  <td>{event.venue}</td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

      <div className="card shadow p-4 mb-4">

        <h4>
          Participation Analytics
        </h4>

        <p>
          Total Registrations:
          {" "}
          {registrations.length}
        </p>

        <p>
          Feedback Received:
          {" "}
          {feedbacks.length}
        </p>

      </div>

      <div className="card shadow p-4 mb-4">

        <h4>
          Waitlist Management
        </h4>

        <p>
          Waitlisted Students will
          appear here.
        </p>

      </div>

    </>
  );
}

function StudentDashboard({
  myEvents
}) {

  return (

    <>

      <h2 className="mb-4">
        Student Dashboard
      </h2>

      <div className="card shadow p-4 mb-4">

        <h4>
          Recommended Events
        </h4>

        <p>
          AI recommendations will
          appear here.
        </p>

      </div>

      <div className="card shadow p-4 mb-4">

        <h4>
          Upcoming Registered Events
        </h4>

        {
          myEvents.length === 0

          ?

          (

            <p>
              No Registrations Yet
            </p>

          )

          :

          (

            myEvents.map((event) => (

              <div
                key={event.id}
                className="border p-3 mb-3"
              >

                <h5>
                  {event.eventTitle}
                </h5>

                <p>
                  Registered At:
                  {" "}
                  {event.registeredAt}
                </p>

              </div>

            ))
          )
        }

      </div>

      <div className="card shadow p-4 mb-4">

        <h4>
          QR Attendance Pass
        </h4>

        <p>
          QR codes will appear here.
        </p>

      </div>

      <div className="card shadow p-4 mb-4">

        <h4>
          Notifications
        </h4>

        <p>
          Event notifications will
          appear here.
        </p>

      </div>

      <div className="card shadow p-4 mb-4">

        <h4>
          Certificates & Feedback
        </h4>

        <p>
          Certificates and submitted
          feedbacks will appear here.
        </p>

      </div>

    </>
  );
}

function DashboardCard({
  title,
  value
}) {

  return (

    <div className="col-md-4">

      <div className="card shadow p-4 text-center">

        <h5>{title}</h5>

        <h2 className="mt-3">
          {value}
        </h2>

      </div>

    </div>

  );
}

export default Dashboard;