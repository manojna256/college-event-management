import Sidebar from "../components/Sidebar";
import AnalyticsChart from "../components/AnalyticsChart";


function OrganizerDashboard() {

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
  const waitlist =
    JSON.parse(
      localStorage.getItem("waitlist")
    ) || [];


  const feedbacks =
    JSON.parse(
      localStorage.getItem("feedbacks")
    ) || [];
  const attendance =
    JSON.parse(
      localStorage.getItem("attendance")
    ) || [];

  const organizerEvents =
    events.filter(

      (event) =>

        event.createdBy ===
        currentUser?.email
    );

    const organizerWaitlist =
      waitlist.filter(

        (item) =>

          item.eventId

          &&

          organizerEvents.some(
            (event) =>
              event.id === item.eventId
          )
      );
      const organizerRegistrations =
      registrations.filter(

        (item) =>

          item.organizer ===
          currentUser.email
  );
  const organizerAttendance =
  attendance.filter((item) => {

    const event =
      events.find(

        (event) =>

          event.id === item.eventId
      );

    return (
      event &&
      event.createdBy ===
      currentUser.email
    );
  });
  const attendancePercentage =

  organizerRegistrations.length > 0

  ?

  (
    (
      organizerAttendance.length /

      organizerRegistrations.length
    ) * 100
  ).toFixed(1)

  :

  0;

     



  return (

    <div className="d-flex">

      <Sidebar />

      <div
        className="container-fluid p-4"
        style={{
          backgroundColor: "#f4f7fc",
          minHeight: "100vh"
        }}
      >

        {/* HEADER */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2 className="fw-bold">
              Organizer Dashboard
            </h2>

            <p className="text-secondary">

              Welcome,
              {" "}
              {currentUser?.name}

            </p>

          </div>

          <a
            href="/create-event"
            className="btn btn-success"
          >

            Create Event

          </a>

        </div>

        {/* STATS */}

        <div className="row mb-4">

          <StatCard
            title="My Events"
            value={organizerEvents.length}
          />

          <StatCard
            title="Registrations"
            value={registrations.length}
          />

          <StatCard
            title="Feedbacks"
            value={feedbacks.length}
          />

          <StatCard
              title="Attendance Rate"
              value={`${attendancePercentage}%`}
            />

        </div>

        <div className="row">

          {/* LEFT SECTION */}

          <div className="col-md-8">

            {/* EVENTS TABLE */}

            <div className="card border-0 shadow p-4 mb-4">

              <h4 className="mb-3">

                My Events Analytics

              </h4>

              <table className="table">

                <thead>

                  <tr>

                    <th>Event</th>

                    <th>Date</th>

                    <th>Venue</th>

                    <th>Registrations</th>

                    <th>Capacity</th>

                  </tr>

                </thead>

                <tbody>

                  {
                    organizerEvents.map((event) => (

                      <tr key={event.id}>

                        <td>
                          {event.title}
                        </td>

                        <td>
                          {event.startDate} 
                          {event.startDate !== event.endDate &&
                         ` to ${event.endDate}`}
                        </td>

                        <td>
                          {event.venue}
                        </td>

                        <td>
                          {
                            event.registeredCount
                          }
                        </td>

                        <td>
                          {event.capacity}
                        </td>

                      </tr>

                    ))
                  }

                </tbody>

              </table>

            </div>

            {/* ANALYTICS */}

            <AnalyticsChart />

            {/* WAITLIST */}

<div className="card shadow p-4 mt-4">

  <h3 className="mb-4">
    Waitlist Management
  </h3>

  {
    organizerWaitlist.length === 0

      ?

      (

        <p className="text-muted">
          No students in waitlist
        </p>

      )

      :

      (

        <table className="table">

          <thead>

            <tr>

              <th>
                Student
              </th>

              <th>
                Event
              </th>

              <th>
                Queue Position
              </th>

            </tr>

          </thead>

          <tbody>

            {
              organizerWaitlist.map(
                (item) => (

                  <tr key={item.id}>

                    <td>
                      {item.studentName}
                    </td>

                    <td>
                      {item.eventTitle}
                    </td>

                    <td>
                      {item.queuePosition}
                    </td>

                  </tr>
                )
              )
            }

          </tbody>

        </table>

      )
  }

</div>



          </div>

          {/* RIGHT SECTION */}

          <div className="col-md-4">

            {/* FEEDBACK */}

            <div className="card border-0 shadow p-4 mb-4">

              <h4 className="mb-3">

                Feedback Overview

              </h4>

              <p>
                Total Feedbacks:
                {" "}
                {feedbacks.length}
              </p>

              <p>
                Average Rating:
                {" "}
                4.5 ⭐
              </p>

            </div>

            {/* NOTIFICATIONS */}

            <div className="card border-0 shadow p-4 mb-4">

              <h4 className="mb-3">

                Notifications

              </h4>

              <ul>

                <li>
                  New Registration Received
                </li>

                <li>
                  Event Capacity Almost Full
                </li>

                <li>
                  Feedback Submitted
                </li>

              </ul>

            </div>

            {/* QUICK ACTIONS */}

            <div className="card border-0 shadow p-4">

              <h4 className="mb-3">

                Quick Actions

              </h4>

              <a
                href="/create-event"
                className="btn btn-success w-100 mb-3"
              >

                Create Event

              </a>

              <a
                href="/attendance"
                className="btn btn-dark w-100 mb-3"
              >

                Attendance

              </a>

              <a
                href="/manage-events"
                className="btn btn-primary w-100"
              >

                Manage Events

              </a>

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

function StatCard({
  title,
  value
}) {

  return (

    <div className="col-md-3">

      <div className="card border-0 shadow p-4">

        <h6 className="text-secondary">
          {title}
        </h6>

        <h2 className="mt-3 fw-bold">
          {value}
        </h2>

      </div>

    </div>

  );
}

export default OrganizerDashboard;