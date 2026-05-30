import { useState } from "react";
import Sidebar from "../components/Sidebar";
import EventCard from "../components/EventCard";


function Events() {
  const [search, setSearch] =
    useState("");

  const [selectedEvent,
    setSelectedEvent] =
    useState(null);

  const events =
    JSON.parse(
      localStorage.getItem(
        "events"
      )
    ) || [];

  const currentUser =
    JSON.parse(
      localStorage.getItem(
        "currentUser"
      )
    );

  const deleteEvent = (id) => {
    const updatedEvents =
      events.filter(
        (event) =>
          event.id !== id
      );

    localStorage.setItem(
      "events",
      JSON.stringify(
        updatedEvents
      )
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
          <h1 className="text-center mb-4">
            Browse Events
          </h1>

          <input
            type="text"
            placeholder="Search Events"
            className="form-control mb-4 shadow-sm"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
          />

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-2 row-cols-xl-3 g-4">
            {events
  .filter((event) => {

    // Today's date
    const today =
      new Date();

    today.setHours(
      0, 0, 0, 0
    );

    // Event end date
    const eventEndDate =
      new Date(
        event.endDate
      );

    eventEndDate.setHours(
      0, 0, 0, 0
    );

    // Hide expired events
    const isUpcoming =
      eventEndDate >= today;

    // Search filter
    const matchesSearch =
      event.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );

    return (
      isUpcoming &&
      matchesSearch
    );
  })
              .map(
                (
                  event,
                  index
                ) => (
                  <div
                    className="col-md-4 mb-4"
                    key={
                      event.id
                    }
                    onClick={() =>
                      setSelectedEvent(
                        event
                      )
                    }
                    style={{
                      cursor:
                        "pointer"
                    }}
                  >
                    <EventCard
                      id={
                        event.id
                      }
                      index={
                        index
                      }
                      title={
                        event.title
                      }
                      startDate={event.startDate}
                      endDate={event.endDate}
                      poster={event.poster}
                      category={event.category}
                      description={event.description}
                      venue={
                        event.venue
                      }
                      capacity={
                        event.capacity
                      }
                      eventType={
                        event.eventType
                      }
                      price={
                        event.price
                      }
                      registeredCount={
                        event.registeredCount
                      }
                      createdBy={
                        event.createdBy
                      }
                      currentUser={
                        currentUser
                      }
                      deleteEvent={
                        deleteEvent
                      }
                    />
                  </div>
                )
              )}
          </div>
        </div>
      </div>

      {/* PROFESSIONAL EVENT MODAL */}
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
            setSelectedEvent(
              null
            )
          }
        >
          <div className="d-flex justify-content-center align-items-center min-vh-100 p-4">
            <div
              className="bg-white shadow-lg"
              style={{
                width:
                  "95%",
                maxWidth:
                  "1200px",
                borderRadius:
                  "30px",
                overflow:
                  "hidden",
                maxHeight:
                  "92vh"
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
            >
              <div className="row g-0">

                {/* LEFT SIDE */}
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
                        width:
                          "100%",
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

                {/* RIGHT SIDE */}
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
                    <h1 className="fw-bold">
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
                    <div className="row g-4">

                      <div className="col-md-6">
                        <div className="card border-0 shadow-sm p-4 rounded-4 h-100">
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
                        <div className="card border-0 shadow-sm p-4 rounded-4 h-100">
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
                        <div className="card border-0 shadow-sm p-4 rounded-4 h-100">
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
                        <div className="card border-0 shadow-sm p-4 rounded-4 h-100">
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

                    <div className="card border-0 shadow-sm p-4 mt-4 rounded-4">
                      <h4 className="fw-bold mb-3">
                        📝 About Event
                      </h4>

                      <p
                        style={{
                          lineHeight:
                            "2",
                          color:
                            "#555"
                        }}
                      >
                        {selectedEvent.description}
                      </p>
                    </div>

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

export default Events;