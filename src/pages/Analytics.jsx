import React from "react";
import Sidebar from "../components/Sidebar";


function Analytics() {

  const events =
    JSON.parse(
      localStorage.getItem("events")
    ) || [];

  const registrations =
    JSON.parse(
      localStorage.getItem("registrations")
    ) || [];

  const attendance =
    JSON.parse(
      localStorage.getItem("attendance")
    ) || [];

  // CURRENT MONTH

  const currentMonth =
    new Date().getMonth();

  const currentYear =
    new Date().getFullYear();

  // LAST MONTH

  const lastMonth =
    currentMonth === 0
      ? 11
      : currentMonth - 1;

  const lastMonthYear =
    currentMonth === 0
      ? currentYear - 1
      : currentYear;

  // THIS MONTH EVENTS

  const thisMonthEvents =
    events.filter((event) => {

      const eventDate =
        new Date(event.date);

      return (
        eventDate.getMonth() === currentMonth &&
        eventDate.getFullYear() === currentYear
      );
    });

  // LAST MONTH EVENTS

  const previousMonthEvents =
    events.filter((event) => {

      const eventDate =
        new Date(event.date);

      return (
        eventDate.getMonth() === lastMonth &&
        eventDate.getFullYear() === lastMonthYear
      );
    });

  // THIS MONTH REGISTRATIONS

  const thisMonthRegistrations =
    registrations.filter((reg) => {

      const regDate =
        new Date(reg.registeredAt);

      return (
        regDate.getMonth() === currentMonth &&
        regDate.getFullYear() === currentYear
      );
    });

  // LAST MONTH REGISTRATIONS

  const previousMonthRegistrations =
    registrations.filter((reg) => {

      const regDate =
        new Date(reg.registeredAt);

      return (
        regDate.getMonth() === lastMonth &&
        regDate.getFullYear() === lastMonthYear
      );
    });

  // ATTENDANCE %

  const attendanceRate =
  registrations.length > 0
    ? Math.min(
        (
          (attendance.length /
            registrations.length) *
          100
        ).toFixed(1),
        100
      )
    : 0;

  // REGISTRATION DIFFERENCE

  const registrationDifference =
    thisMonthRegistrations.length -
    previousMonthRegistrations.length;

  // EVENT DIFFERENCE

  const eventDifference =
    thisMonthEvents.length -
    previousMonthEvents.length;

  // CATEGORY ANALYTICS

  const categories = {
    AI: 0,
    Hackathon: 0,
    Sports: 0,
    Cultural: 0,
    Workshop: 0,
    Other: 0
  };

  events.forEach((event) => {
    const category =
      event.category?.trim();

    if (
      categories.hasOwnProperty(
        category
      )
    ) {
      categories[category]++;
    } else {
      categories.Other++;
    }
  });

  return (

    <div className="d-flex">

      <Sidebar />

      <div
        className="container-fluid p-4"
        style={{
          flex: 1,
          background: "#f4f7fb",
          minHeight: "100vh",
          padding: "30px"
        }}
      >

        {/* HEADING */}

        <div className="mb-4">

          <h1
            className="fw-bold"
            style={{
              fontSize: "42px"
            }}
          >
            Analytics Dashboard
          </h1>

          <p className="text-muted">
            Event performance overview
          </p>

        </div>

        {/* TOP CARDS */}

        <div className="row g-4 mb-4">

          {/* TOTAL REGISTRATIONS */}

          <div className="col-md-4">

            <div
              className="card border-0 shadow-sm p-4 h-100"
              style={{
                borderRadius: "20px"
              }}
            >

              <h6 className="text-muted">
                TOTAL REGISTRATIONS
              </h6>

              <h1 className="fw-bold">
                {registrations.length}
              </h1>

              <p
                className={
                  registrationDifference >= 0
                    ? "text-success"
                    : "text-danger"
                }
              >
                {registrationDifference >= 0
                  ? "+"
                  : ""}
                {registrationDifference}
                {" "}
                vs last month
              </p>

            </div>

          </div>

          {/* EVENTS THIS MONTH */}

          <div className="col-md-4">

            <div
              className="card border-0 shadow-sm p-4 h-100"
              style={{
                borderRadius: "20px"
              }}
            >

              <h6 className="text-muted">
                EVENTS THIS MONTH
              </h6>

              <h1 className="fw-bold">
                {thisMonthEvents.length}
              </h1>

              <p
                className={
                  eventDifference >= 0
                    ? "text-success"
                    : "text-danger"
                }
              >
                {eventDifference >= 0
                  ? "+"
                  : ""}
                {eventDifference}
                {" "}
                vs last month
              </p>

            </div>

          </div>

          {/* ATTENDANCE RATE */}

          <div className="col-md-4">

            <div
              className="card border-0 shadow-sm p-4 h-100"
              style={{
                borderRadius: "20px"
              }}
            >

              <h6 className="text-muted">
                ATTENDANCE RATE
              </h6>

              <h1 className="fw-bold">
                {attendanceRate}%
              </h1>

              <p className="text-success">
                Live attendance tracking
              </p>

            </div>

          </div>

        </div>

        {/* CATEGORY ANALYTICS */}

        <div className="row">

          <div className="col-lg-8">

            <div
              className="card border-0 shadow-sm p-4"
              style={{
                borderRadius: "20px"
              }}
            >

              <h4 className="fw-bold mb-4">
                Event Categories
              </h4>

              {
                Object.keys(categories).map(
                  (category, index) => (

                    <div
                      key={index}
                      className="mb-4"
                    >

                      <div className="d-flex justify-content-between">

                        <span className="fw-semibold">
                          {category}
                        </span>

                        <span>
                          {categories[category]}
                        </span>

                      </div>

                      <div
                        className="progress"
                        style={{
                          height: "10px",
                          borderRadius: "20px"
                        }}
                      >

                        <div
                          className="progress-bar"
                          role="progressbar"
                          style={{
                            width: `${
                              events.length > 0
                                ? (categories[category] /
                                    events.length) *
                                  100
                                : 0
                            }%`
                          }}
                        ></div>

                      </div>

                    </div>
                  )
                )
              }

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="col-lg-4">

            <div
              className="card border-0 shadow-sm p-4"
              style={{
                borderRadius: "20px"
              }}
            >

              <h4 className="fw-bold mb-4">
                Quick Insights
              </h4>

              <ul className="list-group list-group-flush">

                <li className="list-group-item">
                  📌 Total Events:
                  {" "}
                  {events.length}
                </li>

                <li className="list-group-item">
                  📝 Total Registrations:
                  {" "}
                  {registrations.length}
                </li>

                <li className="list-group-item">
                  ✅ Attendance Entries:
                  {" "}
                  {attendance.length}
                </li>

                <li className="list-group-item">
                  📅 Events This Month:
                  {" "}
                  {thisMonthEvents.length}
                </li>

                <li className="list-group-item">
                  📈 Attendance Rate:
                  {" "}
                  {attendanceRate}%
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;