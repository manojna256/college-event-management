import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function ManageEvents() {
  const navigate = useNavigate();

  const [selectedEvent, setSelectedEvent] =
    useState(null);

  const currentUser = JSON.parse(
    localStorage.getItem(
      "currentUser"
    )
  );

  const events =
    JSON.parse(
      localStorage.getItem(
        "events"
      )
    ) || [];

  const myEvents = events.filter(
    (event) =>
      event.createdBy ===
      currentUser.email
  );

  const deleteEvent = (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure to delete this event?"
      );

    if (!confirmDelete) return;

    // Remove Event
    const updatedEvents =
      events.filter(
        (event) =>
          event.id !== id
      );

    // Remove Registrations
    const registrations =
      JSON.parse(
        localStorage.getItem(
          "registrations"
        )
      ) || [];

    const updatedRegistrations =
      registrations.filter(
        (reg) =>
          String(reg.eventId) !==
          String(id)
      );

    // Remove Waitlist
    const waitlist =
      JSON.parse(
        localStorage.getItem(
          "waitlist"
        )
      ) || [];

    const updatedWaitlist =
      waitlist.filter(
        (item) =>
          String(item.eventId) !==
          String(id)
      );

    // Remove Attendance
    const attendance =
      JSON.parse(
        localStorage.getItem(
          "attendance"
        )
      ) || [];

    const updatedAttendance =
      attendance.filter(
        (item) =>
          String(item.eventId) !==
          String(id)
      );

    // Save Data
    localStorage.setItem(
      "events",
      JSON.stringify(
        updatedEvents
      )
    );

    localStorage.setItem(
      "registrations",
      JSON.stringify(
        updatedRegistrations
      )
    );

    localStorage.setItem(
      "waitlist",
      JSON.stringify(
        updatedWaitlist
      )
    );

    localStorage.setItem(
      "attendance",
      JSON.stringify(
        updatedAttendance
      )
    );

    alert(
      "Event Deleted Successfully"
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
            minHeight:
              "100vh"
          }}
        >
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1>
              Manage Events
            </h1>

            <button
              className="btn btn-success"
              onClick={() =>
                navigate(
                  "/create-event"
                )
              }
            >
              + Create Event
            </button>
          </div>

          <div className="row">
            {myEvents.length ===
            0 ? (
              <h4 className="text-center">
                No Events Created
              </h4>
            ) : (
              myEvents.map(
                (event) => (
                  <div
                    className="col-md-4 mb-4"
                    key={event.id}
                  >
                    <div className="card shadow border-0 rounded-4 h-100">

                      {/* Poster */}
                      <img
                        src={
                          event.poster
                        }
                        alt="poster"
                        style={{
                          height:
                            "220px",
                          objectFit:
                            "cover",
                          borderTopLeftRadius:
                            "16px",
                          borderTopRightRadius:
                            "16px"
                        }}
                      />

                      <div className="card-body">
                        <h4>
                          {
                            event.title
                          }
                        </h4>

                        <p>
                          📍{" "}
                          {
                            event.venue
                          }
                        </p>

                        <p>
                          📅{" "}
                          {
                            event.startDate
                          }
                        </p>

                        <p>
                          👥{" "}
                          {
                            event.registeredCount
                          }
                          /
                          {
                            event.capacity
                          }
                        </p>

                        <div className="d-flex flex-column gap-2">

                          {/* EDIT */}
                          <button
                            className="btn btn-primary"
                            onClick={() =>
                              navigate(
                                `/create-event/${event.id}`
                              )
                            }
                          >
                            Edit
                          </button>

                          {/* VIEW REGISTRATIONS */}
                          <button
                            className="btn btn-info text-white"
                            onClick={() =>
                              setSelectedEvent(
                                event
                              )
                            }
                          >
                            View Registrations
                          </button>

                          {/* DELETE */}
                          <button
                            className="btn btn-danger"
                            onClick={() =>
                              deleteEvent(
                                event.id
                              )
                            }
                          >
                            Delete
                          </button>

                        </div>
                      </div>
                    </div>
                  </div>
                )
              )
            )}
          </div>
        </div>
      </div>

      {/* REGISTRATION MODAL */}
      {selectedEvent && (
        <div
          className="modal d-block"
          style={{
            background:
              "rgba(0,0,0,0.7)",
            zIndex: 9999
          }}
          onClick={() =>
            setSelectedEvent(
              null
            )
          }
        >
          <div className="d-flex justify-content-center align-items-center min-vh-100 p-3">

            <div
              className="bg-white p-4 rounded-4 shadow-lg"
              style={{
                width: "90%",
                maxWidth:
                  "1000px",
                maxHeight:
                  "85vh",
                overflowY:
                  "auto"
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              {/* HEADER */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h2>
                    Registered Students
                  </h2>

                  <h5 className="text-muted">
                    {
                      selectedEvent.title
                    }
                  </h5>
                </div>

                <button
                  className="btn btn-danger"
                  onClick={() =>
                    setSelectedEvent(
                      null
                    )
                  }
                >
                  Close
                </button>
              </div>

              {/* FILTER STUDENTS */}
              {(
                JSON.parse(
                  localStorage.getItem(
                    "registrations"
                  )
                ) || []
              ).filter(
                (reg) =>
                  String(
                    reg.eventId
                  ) ===
                  String(
                    selectedEvent.id
                  )
              ).length ===
              0 ? (
                <h5 className="text-center text-muted mt-4">
                  No Students Registered
                </h5>
              ) : (
                <table className="table table-hover table-bordered">
                  <thead className="table-dark">
                    <tr>
                      <th>
                        Student Name
                      </th>

                      <th>
                        Email
                      </th>

                      <th>
                        Registered At
                      </th>

                      <th>
                        Payment
                      </th>

                      <th>
                        Status
                      </th>

                      <th>
                        Attendance
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {(
                      JSON.parse(
                        localStorage.getItem(
                          "registrations"
                        )
                      ) || []
                    )
                      .filter(
                        (reg) =>
                          String(
                            reg.eventId
                          ) ===
                          String(
                            selectedEvent.id
                          )
                      )
                      .map(
                        (
                          student
                        ) => (
                          <tr
                            key={
                              student.id
                            }
                          >
                            <td>
                              {
                                student.studentName
                              }
                            </td>

                            <td>
                              {
                                student.studentEmail
                              }
                            </td>

                            <td>
                              {
                                student.registeredAt
                              }
                            </td>

                            <td>
                              {
                                student.paymentStatus
                              }
                            </td>

                            <td>
                              <span className="badge bg-success">
                                {
                                  student.registrationStatus
                                }
                              </span>
                            </td>

                            <td>
                              {student
                                .attendance
                                ?.length ||
                                0}{" "}
                              Days
                            </td>
                          </tr>
                        )
                      )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default ManageEvents;