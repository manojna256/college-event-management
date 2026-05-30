import Sidebar from "../components/Sidebar";
import { QRCodeCanvas } from "qrcode.react";
import { useNavigate } from "react-router-dom";


function StudentDashboard() {

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  const registrations =
    JSON.parse(
      localStorage.getItem("registrations")
    ) || [];

  const events =
    JSON.parse(
      localStorage.getItem("events")
    ) || [];
  const navigate = useNavigate();

  const myEvents =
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
          backgroundColor: "#f4f7fc",
          minHeight: "100vh"
        }}
      >

        {/* HEADER */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div>

            <h2 className="fw-bold">
              Student Dashboard
            </h2>

            <p className="text-secondary">

              Welcome back,
              {" "}
              {currentUser?.name}

            </p>

          </div>

          <button
            className="btn btn-dark"
            onClick={() => navigate("/events")}
          >
            Browse Events
          </button>

        </div>

        {/* STATISTICS */}

        <div className="row mb-4">

          <StatCard
            title="Registered Events"
            value={myEvents.length}
          />

          <StatCard
            title="Available Events"
            value={events.length}
          />

          <StatCard
            title="Certificates"
            value="0"
          />

          <StatCard
            title="Notifications"
            value="3"
          />

        </div>

        <div className="row">

          {/* LEFT SECTION */}

          <div className="col-md-8">

            {/* AI RECOMMENDATIONS */}

            <div className="card border-0 shadow p-4 mb-4">

              <h4 className="mb-3">
                Recommended Events
              </h4>

              <div className="row">

                <div className="col-md-6">

                  <div className="border rounded p-3 bg-light mb-3">

                    <h5>
                      AI Workshop
                    </h5>

                    <p>
                      Based on your interests
                    </p>

                    <span className="badge bg-primary">
                      Recommended
                    </span>

                  </div>

                </div>

                <div className="col-md-6">

                  <div className="border rounded p-3 bg-light mb-3">

                    <h5>
                      Hackathon 2026
                    </h5>

                    <p>
                      Trending among students
                    </p>

                    <span className="badge bg-success">
                      Popular
                    </span>

                  </div>

                </div>

              </div>

            </div>

            {/* REGISTERED EVENTS */}

            <div className="card border-0 shadow p-4">

              <h4 className="mb-3">

                Upcoming Registered Events

              </h4>

              {
                myEvents.length === 0

                ?

                (

                  <p>
                    No Registered Events
                  </p>

                )

                :

                (

                  myEvents.map((event) => (

                    <div
                      key={event.id}
                      className="border rounded p-3 mb-3 bg-light"
                    >

                      <div className="d-flex justify-content-between">

                        <div>

                          <h5>
                            {event.eventTitle}
                          </h5>

                          <p className="mb-1">

                            Registered At:
                            {" "}
                            {event.registeredAt}

                          </p>

                        </div>

                        <span className="badge bg-success">

                          Registered

                        </span>

                      </div>

                    </div>

                  ))
                )
              }

            </div>
            


          </div>

          {/* RIGHT SECTION */}

          <div className="col-md-4">

           

            {/* QR PASS */}

<div className="card border-0 shadow p-4 mb-4">

  <h4 className="mb-3">
    QR Attendance Pass
  </h4>

  {

    myEvents.length === 0

    ?

    (

      <p>
        No Registered Events
      </p>

    )

    :

    (

      myEvents.map((registration) => (

        <div
          key={registration.id}
          className="text-center border rounded p-3 mb-3 bg-light"
        >

          <h5 className="mb-3">
            {registration.eventTitle}
          </h5>

          <QRCodeCanvas
            value={JSON.stringify({

              studentEmail:
                registration.studentEmail,

              eventId:
                registration.eventId,

              eventTitle:
                registration.eventTitle
            })}
            size={180}
          />

          <p className="mt-3 mb-0">

            {registration.studentEmail}

          </p>

        </div>
      ))
    )
  }

</div>

            {/* NOTIFICATIONS */}

            <div className="card border-0 shadow p-4 mb-4">

              <h4 className="mb-3">

                Notifications

              </h4>

              <ul>

                <li>
                  Registration Confirmed
                </li>

                <li>
                  Feedback Window Open
                </li>

                <li>
                  New Event Added
                </li>

              </ul>

            </div>

            {/* CERTIFICATES */}

            <div className="card border-0 shadow p-4">

              <h4 className="mb-3">

                Certificates & Feedback

              </h4>

              <button className="btn btn-primary w-100 mb-3">

                View Certificates

              </button>

              <button className="btn btn-success w-100">

                Give Feedback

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

export default StudentDashboard;