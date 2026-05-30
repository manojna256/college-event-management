import Sidebar from "../components/Sidebar";
import { useState } from "react";


function MyRegistrations() {
  const currentUser = JSON.parse(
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

  const waitlist =
    JSON.parse(
      localStorage.getItem("waitlist")
    ) || [];

  const [selectedEvent, setSelectedEvent] =
    useState(null);

  const myRegistrations =
    registrations.filter(
      (item) =>
        item.studentEmail ===
        currentUser.email
    );

  const cancelRegistration = (id) => {
    const updatedRegistrations =
      registrations.filter(
        (item) => item.id !== id
      );

    const deletedRegistration =
      registrations.find(
        (item) => item.id === id
      );

    let updatedEvents =
      events.map((event) => {
        if (
          String(event.id) ===
          String(
            deletedRegistration.eventId
          )
        ) {
          return {
            ...event,
            registeredCount:
              Math.max(
                event.registeredCount - 1,
                0
              )
          };
        }

        return event;
      });

    let updatedWaitlist = [
      ...waitlist
    ];

    const firstWaitlisted =
      updatedWaitlist.find(
        (item) =>
          String(item.eventId) ===
          String(
            deletedRegistration.eventId
          )
      );

    if (firstWaitlisted) {
      updatedRegistrations.push({
        id: Date.now(),

        studentEmail:
          firstWaitlisted.studentEmail,

        studentName:
          firstWaitlisted.studentName,

        eventId:
          firstWaitlisted.eventId,

        eventTitle:
          firstWaitlisted.eventTitle,

        registrationStatus:
          "Registered",

        registeredAt:
          new Date().toLocaleString(),

        attendance: [],

        paymentStatus:
          "Free"
      });

      updatedWaitlist =
        updatedWaitlist.filter(
          (item) =>
            item.id !==
            firstWaitlisted.id
        );

      updatedEvents =
        updatedEvents.map(
          (event) => {
            if (
              String(event.id) ===
              String(
                deletedRegistration.eventId
              )
            ) {
              return {
                ...event,
                registeredCount:
                  event.registeredCount +
                  1
              };
            }

            return event;
          }
        );
    }

    updatedWaitlist =
      updatedWaitlist.map(
        (item, index) => ({
          ...item,
          queuePosition:
            index + 1
        })
      );

    localStorage.setItem(
      "registrations",
      JSON.stringify(
        updatedRegistrations
      )
    );

    localStorage.setItem(
      "events",
      JSON.stringify(updatedEvents)
    );

    localStorage.setItem(
      "waitlist",
      JSON.stringify(
        updatedWaitlist
      )
    );

    alert(
      "Registration Cancelled"
    );

    window.location.reload();
  };

  return (
    <>
      <div className="d-flex">
        <Sidebar />

        <div
          className="container-fluid p-4"
          style={{
            backgroundColor:
              "#f4f7fc",
            minHeight: "100vh"
          }}
        >
          <div className="container mt-5">
            <h1 className="text-center mb-4">
              My Registrations
            </h1>

            <div className="row">
              {myRegistrations.length ===
              0 ? (
                <h4 className="text-center">
                  No Registrations Found
                </h4>
              ) : (
                myRegistrations.map(
                  (item) => (
                    <div
                      className="col-md-4 mb-4"
                      key={item.id}
                    >
                      <div
                        className="card shadow p-3 h-100"
                        style={{
                          cursor:
                            "pointer",
                          borderRadius:
                            "15px",
                          transition:
                            "0.3s"
                        }}
                        onClick={() => {
                          const eventDetails =
                            events.find(
                              (
                                event
                              ) =>
                                String(
                                  event.id
                                ) ===
                                String(
                                  item.eventId
                                )
                            );

                          setSelectedEvent(
                            eventDetails
                          );
                        }}
                      >
                        <h3>
                          {
                            item.eventTitle
                          }
                        </h3>

                        <p>
                          <strong>
                            Student:
                          </strong>{" "}
                          {
                            item.studentName
                          }
                        </p>

                        <p>
                          <strong>
                            Registered
                            At:
                          </strong>{" "}
                          {
                            item.registeredAt
                          }
                        </p>

                        <p>
                          <strong>
                            Payment:
                          </strong>{" "}
                          {
                            item.paymentStatus
                          }
                        </p>

                        <p>
                          <strong>
                            Status:
                          </strong>{" "}
                          <span className="badge bg-success">
                            {
                              item.registrationStatus
                            }
                          </span>
                        </p>

                        <p>
                          <strong>
                            Attendance:
                          </strong>{" "}
                          {item.attendance
                            ? item
                                .attendance
                                .length
                            : 0}{" "}
                          Days
                          Marked
                        </p>

                        <button
                          className="btn btn-danger w-100"
                          onClick={(
                            e
                          ) => {
                            e.stopPropagation();

                            cancelRegistration(
                              item.id
                            );
                          }}
                        >
                          Cancel
                          Registration
                        </button>
                      </div>
                    </div>
                  )
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
     {/* PREMIUM EVENT MODAL */}
{selectedEvent && (
  <div
    className="modal d-block"
    style={{
      background:
        "rgba(0,0,0,0.85)",
      backdropFilter:
        "blur(8px)",
      zIndex: 9999
    }}
    onClick={() =>
      setSelectedEvent(null)
    }
  >
    <div className="d-flex justify-content-center align-items-center min-vh-100 p-4">
      <div
        className="bg-white shadow-lg"
        style={{
          width: "95%",
          maxWidth: "1200px",
          borderRadius: "30px",
          overflow: "hidden",
          maxHeight: "92vh"
        }}
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <div className="row g-0">

          {/* LEFT SIDE - FULL POSTER */}
          <div
            className="col-lg-5 bg-dark d-flex align-items-center justify-content-center p-4"
            style={{
              minHeight:
                "750px"
            }}
          >
            {selectedEvent.poster ? (
              <img
                src={
                  selectedEvent.poster
                }
                alt="Poster"
                style={{
                  width: "100%",
                  maxHeight:
                    "700px",
                  objectFit:
                    "contain",
                  borderRadius:
                    "20px",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.4)"
                }}
              />
            ) : (
              <div className="text-white text-center">
                <h3>
                  No Poster
                  Available
                </h3>
              </div>
            )}
          </div>

          {/* RIGHT SIDE - DETAILS */}
          <div
            className="col-lg-7"
            style={{
              maxHeight:
                "92vh",
              overflowY:
                "auto"
            }}
          >
            {/* HEADER */}
            <div
              style={{
                background:
                  "linear-gradient(to right, #4f46e5, #7c3aed)",
                color:
                  "white",
                padding:
                  "40px"
              }}
            >
              <h1
                className="fw-bold"
                style={{
                  fontSize:
                    "42px"
                }}
              >
                {
                  selectedEvent.title
                }
              </h1>

              <div className="d-flex gap-3 mt-3 flex-wrap">
                <span className="badge bg-light text-dark px-4 py-2 fs-6 rounded-pill">
                  🏷{" "}
                  {
                    selectedEvent.category
                  }
                </span>

                <span
                  className={`badge px-4 py-2 fs-6 rounded-pill ${
                    selectedEvent.eventType ===
                    "Paid"
                      ? "bg-warning text-dark"
                      : "bg-success"
                  }`}
                >
                  💰{" "}
                  {
                    selectedEvent.eventType
                  }
                </span>
              </div>
            </div>

            {/* CONTENT */}
            <div className="p-5">

              {/* DETAILS GRID */}
              <div className="row g-4">

                <div className="col-md-6">
                  <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
                    <h5 className="fw-bold mb-3">
                      📅 Event Dates
                    </h5>

                    <p>
                      <strong>
                        Start:
                      </strong>{" "}
                      {
                        selectedEvent.startDate
                      }
                    </p>

                    <p>
                      <strong>
                        End:
                      </strong>{" "}
                      {
                        selectedEvent.endDate
                      }
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
                    <h5 className="fw-bold mb-3">
                      📍 Venue
                    </h5>

                    <p>
                      {
                        selectedEvent.venue
                      }
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
                    <h5 className="fw-bold mb-3">
                      👥 Capacity
                    </h5>

                    <p>
                      {
                        selectedEvent.capacity
                      }{" "}
                      Students
                    </p>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="card border-0 shadow-sm p-4 h-100 rounded-4">
                    <h5 className="fw-bold mb-3">
                      💵 Price
                    </h5>

                    <p>
                      {selectedEvent.eventType ===
                      "Paid"
                        ? `₹${selectedEvent.price}`
                        : "Free Entry"}
                    </p>
                  </div>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="card border-0 shadow-sm p-4 mt-4 rounded-4">
                <h4 className="fw-bold mb-3">
                  📝 About Event
                </h4>

                <p
                  style={{
                    lineHeight:
                      "2",
                    color:
                      "#555",
                    fontSize:
                      "17px"
                  }}
                >
                  {selectedEvent.description ||
                    "No description available"}
                </p>
              </div>

              {/* CLOSE BUTTON */}
              <div className="text-end mt-4">
                <button
                  className="btn btn-danger px-5 py-3 rounded-pill"
                  onClick={() =>
                    setSelectedEvent(
                      null
                    )
                  }
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)}
    </>
  );
}

export default MyRegistrations;