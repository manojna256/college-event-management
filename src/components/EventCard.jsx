import { QRCodeCanvas } from "qrcode.react";

function EventCard(props) {
  return (
    <div className="col-xl-4 col-lg-6 col-md-6 mb-4">
      <div
        className="card border-0 shadow-sm h-100"
        style={{
          borderRadius: "22px",
          overflow: "hidden",
          transition: "0.3s",
          cursor: "pointer",
          minHeight: "430px",
          width: "420px",
          maxWidth: "420px",
          margin: "0 auto",
          background: "#fff"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform =
            "translateY(-8px)";
          e.currentTarget.style.boxShadow =
            "0 12px 30px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform =
            "translateY(0px)";
          e.currentTarget.style.boxShadow =
            "0 4px 15px rgba(0,0,0,0.08)";
        }}
      >
        
        

        {/* Content */}
        <div className="p-4 d-flex flex-column h-100">
          {/* Category Badge */}
          <div className="mb-2">
            <span className="badge bg-primary px-3 py-2 rounded-pill">
              {props.category || "Event"}
            </span>
          </div>

          {/* Title */}
          <h4
            className="fw-bold mb-3"
            style={{
              minHeight: "55px"
            }}
          >
            {props.title}
          </h4>

          {/* Details */}
          <p className="text-muted mb-2">
            📅 {props.startDate}
          </p>

          <p className="text-muted mb-2">
            📍 {props.venue}
          </p>

          <p className="text-muted mb-3">
            👥 {props.registeredCount} /{" "}
            {props.capacity}
          </p>

          {/* QR */}
          <div className="text-center mb-3">
            <QRCodeCanvas
              value={props.id?.toString()}
              size={95}
            />
          </div>

          {/* Price */}
          <div className="mb-3 text-center">
            <span
              className={`fw-bold fs-4 ${
                props.eventType ===
                "Paid"
                  ? "text-warning"
                  : "text-success"
              }`}
            >
              {props.eventType ===
              "Paid"
                ? `₹${props.price}`
                : "Free"}
            </span>
          </div>

          {/* Buttons */}
          <div className="mt-auto">
            <button
              className="btn btn-primary w-100 rounded-pill py-2 mb-2"
              onClick={() => {
                const currentUser =
                  JSON.parse(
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

                const registrations =
                  JSON.parse(
                    localStorage.getItem(
                      "registrations"
                    )
                  ) || [];

                const waitlist =
                  JSON.parse(
                    localStorage.getItem(
                      "waitlist"
                    )
                  ) || [];

                const alreadyRegistered =
                  registrations.find(
                    (item) =>
                      item.studentEmail ===
                        currentUser.email &&
                      item.eventId ===
                        props.id
                  );

                if (
                  alreadyRegistered
                ) {
                  alert(
                    "Already Registered"
                  );
                  return;
                }

                const alreadyWaitlisted =
                  waitlist.find(
                    (item) =>
                      item.studentEmail ===
                        currentUser.email &&
                      item.eventId ===
                        props.id
                  );

                if (
                  alreadyWaitlisted
                ) {
                  alert(
                    "Already In Waitlist"
                  );
                  return;
                }

                if (
                  props.registeredCount <
                  props.capacity
                ) {
                  const updatedEvents =
                    events.map(
                      (event) => {
                        if (
                          event.id ===
                          props.id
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

                  localStorage.setItem(
                    "events",
                    JSON.stringify(
                      updatedEvents
                    )
                  );

                  registrations.push({
                    id: Date.now(),
                    studentEmail:
                      currentUser.email,
                    studentName:
                      currentUser.name,
                    eventId:
                      props.id,
                    eventTitle:
                      props.title,
                    organizer:
                      props.createdBy,
                    eventDate:
                      props.date,
                    registeredAt:
                      new Date().toLocaleString(),
                    attendance: [],
                    paymentStatus:
                      props.eventType ===
                      "Paid"
                        ? "Pending"
                        : "Free",
                    registrationStatus:
                      "Registered"
                  });

                  localStorage.setItem(
                    "registrations",
                    JSON.stringify(
                      registrations
                    )
                  );

                  alert(
                    "Successfully Registered"
                  );
                } else {
                  waitlist.push({
                    id: Date.now(),
                    studentEmail:
                      currentUser.email,
                    studentName:
                      currentUser.name,
                    eventId:
                      props.id,
                    eventTitle:
                      props.title,
                    queuePosition:
                      waitlist.length +
                      1
                  });

                  localStorage.setItem(
                    "waitlist",
                    JSON.stringify(
                      waitlist
                    )
                  );

                  alert(
                    "Event Full - Added To Waitlist"
                  );
                }

                window.location.reload();
              }}
            >
              Register
            </button>

            {props.currentUser &&
              props.currentUser.email ===
                props.createdBy && (
                <button
                  className="btn btn-danger w-100 rounded-pill py-2"
                  onClick={() =>
                    props.deleteEvent(
                      props.id
                    )
                  }
                >
                  Delete Event
                </button>
              )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventCard;