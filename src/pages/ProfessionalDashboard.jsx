import Sidebar from "../components/Sidebar";
import AnalyticsChart
from "../components/AnalyticsChart";
import AIRecommendations
from "../components/AIRecommendations";
function ProfessionalDashboard() {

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

  const myRegistrations =
    registrations.filter(

      (item) =>

        item.studentEmail ===
        currentUser?.email
    );

  return (

    <div className="d-flex">

      <Sidebar />

      <div
        className="container-fluid p-4"
        style={{
          backgroundColor: "#f5f7fb",
          minHeight: "100vh"
        }}
      >

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2>
              Dashboard
            </h2>

            <p className="text-secondary">
              Welcome,
              {" "}
              {currentUser?.name}
            </p>

          </div>

          <button className="btn btn-primary">

            New Event

          </button>

        </div>

        {/* STATISTICS */}

        <div className="row mb-4">

          <StatCard
            title="Total Events"
            value={events.length}
          />

          <StatCard
            title="Registrations"
            value={registrations.length}
          />

          <StatCard
            title="My Events"
            value={myRegistrations.length}
          />

          <StatCard
            title="Active Events"
            value={events.length}
          />

        </div>

        {/* MAIN CONTENT */}

        <div className="row">

          {/* LEFT SECTION */}

          <div className="col-md-8">

            {/* UPCOMING EVENTS */}

            <div className="card shadow border-0 p-4 mb-4">

              <h4 className="mb-3">
                Upcoming Events
              </h4>

              {
                events.length === 0

                ?

                (

                  <p>
                    No Events Available
                  </p>

                )

                :

                (

                  events.map((event) => (

                    <div
                      key={event.id}
                      className="border rounded p-3 mb-3 bg-light"
                    >

                      <div className="d-flex justify-content-between">

                        <div>

                          <h5>
                            {event.title}
                          </h5>

                          <p className="mb-1">
                            📅 {event.date}
                          </p>

                          <p className="mb-1">
                            📍 {event.venue}
                          </p>

                        </div>

                        <div>

                          <span className="badge bg-success">

                            Open

                          </span>

                        </div>

                      </div>

                      <div className="mt-3">

                        <small>
                          Seats Filled
                        </small>

                        <div className="progress">

                          <div
                            className="progress-bar"
                            style={{
                              width:
                                `${(
                                  event.registeredCount /
                                  event.capacity
                                ) * 100}%`
                            }}
                          >

                            {
                              event.registeredCount
                            } / {event.capacity}

                          </div>

                        </div>

                      </div>

                    </div>

                  ))
                )
              }

            </div>
            <AnalyticsChart />


            {/* LIVE ATTENDANCE */}

            <div className="card shadow border-0 p-4">

              <h4 className="mb-3">

                Live Attendance

              </h4>

              <p>

                QR attendance tracking
                will appear here.

              </p>

            </div>

          </div>

          {/* RIGHT SECTION */}

          <div className="col-md-4">

            {/* AI RECOMMENDATIONS */}

            <div className="card shadow border-0 p-4 mb-4">

              <h4 className="mb-3">

                AI Recommendations

              </h4>

              <div className="border rounded p-3 bg-light mb-3">

                <h5>
                  AI Workshop
                </h5>

                <p className="mb-1">
                  Based on your interests
                </p>

                <span className="badge bg-primary">
                  Recommended
                </span>

              </div>

              <div className="border rounded p-3 bg-light">

                <h5>
                  Hackathon 2026
                </h5>

                <p className="mb-1">
                  Trending Event
                </p>

                <span className="badge bg-success">
                  Popular
                </span>

              </div>

            </div>

            {/* NOTIFICATIONS */}

            <div className="card shadow border-0 p-4 mb-4">

              <h4 className="mb-3">

                Notifications

              </h4>

              <ul>

                <li>
                  Registration Successful
                </li>

                <li>
                  New Event Added
                </li>

                <li>
                  Feedback Window Open
                </li>

              </ul>

            </div>

            {/* QUICK ACTIONS */}

            <div className="card shadow border-0 p-4">

              <h4 className="mb-3">

                Quick Actions

              </h4>

              <button className="btn btn-dark w-100 mb-3">

                Browse Events

              </button>

              <button className="btn btn-primary w-100 mb-3">

                My Registrations

              </button>

              <button className="btn btn-success w-100">

                Feedback

              </button>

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

      <div className="card shadow border-0 p-4">

        <h6 className="text-secondary">
          {title}
        </h6>

        <h2 className="mt-3">
          {value}
        </h2>

      </div>

    </div>

  );
}

export default ProfessionalDashboard;