import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";


function Attendance() {
  const events =
    JSON.parse(
      localStorage.getItem("events")
    ) || [];

  const attendance =
    JSON.parse(
      localStorage.getItem("attendance")
    ) || [];

  const registrations =
    JSON.parse(
      localStorage.getItem(
        "registrations"
      )
    ) || [];

  const today =
    new Date()
      .toISOString()
      .split("T")[0];

  const currentHour =
    new Date().getHours();

  // Scanner active time
  const scannerActive =
    currentHour >= 6 &&
    currentHour <= 22;

  // Today's Events
  const todayEvents =
    events.filter(
      (event) =>
        event.startDate <=
          today &&
        event.endDate >=
          today
    );

  // Mark Attendance
  const markAttendance = (
    eventId
  ) => {
    const eventRegistrations =
      registrations.filter(
        (item) =>
          String(
            item.eventId
          ) ===
          String(eventId)
      );

    let updatedAttendance =
      [...attendance];

    eventRegistrations.forEach(
      (student) => {
        const alreadyMarked =
          updatedAttendance.find(
            (item) =>
              item.studentEmail ===
                student.studentEmail &&
              String(
                item.eventId
              ) ===
                String(
                  eventId
                ) &&
              item.date ===
                today
          );

        if (!alreadyMarked) {
          updatedAttendance.push(
            {
              studentEmail:
                student.studentEmail,

              eventId:
                eventId,

              eventTitle:
                student.eventTitle,

              date: today,

              time:
                new Date().toLocaleTimeString(),

              status:
                "Present"
            }
          );
        }
      }
    );

    localStorage.setItem(
      "attendance",
      JSON.stringify(
        updatedAttendance
      )
    );

    alert(
      "Attendance Updated"
    );

    window.location.reload();
  };

  // QR Scanner
  useEffect(() => {
    if (
      !scannerActive ||
      todayEvents.length === 0
    )
      return;

    const scanner =
      new Html5QrcodeScanner(
        "reader",
        {
          qrbox: {
            width: 250,
            height: 250
          },
          fps: 5
        },
        false
      );

    scanner.render(
      (decodedText) => {
        try {
          const qrData =
            JSON.parse(
              decodedText
            );
            const registeredStudent =
                registrations.find(
                  (reg) =>
                    reg.studentEmail ===
                      qrData.studentEmail &&
                    String(reg.eventId) ===
                      String(qrData.eventId)
                );

              if (!registeredStudent) {
                alert(
                  "Student is not registered for this event"
                );
                return;
              }

          const updatedAttendance =
            [...attendance];

          const alreadyMarked =
            updatedAttendance.find(
              (item) =>
                item.studentEmail ===
                  qrData.studentEmail &&
                String(
                  item.eventId
                ) ===
                  String(
                    qrData.eventId
                  ) &&
                item.date ===
                  today
            );

          if (
            !alreadyMarked
          ) {
            updatedAttendance.push(
              {
                studentEmail:
                  qrData.studentEmail,

                eventId:
                  qrData.eventId,

                eventTitle:
                  qrData.eventTitle,

                date:
                  today,

                time:
                  new Date().toLocaleTimeString(),

                status:
                  "Present"
              }
            );

            localStorage.setItem(
              "attendance",
              JSON.stringify(
                updatedAttendance
              )
            );

            alert(
              `${qrData.studentEmail} Marked Present`
            );

            window.location.reload();
          } else {
            alert(
              "Attendance Already Marked"
            );
          }
        } catch {
          alert(
            "Invalid QR Code"
          );
        }
      },

      (error) => {
        console.log(error);
      }
    );

    return () => {
      scanner
        .clear()
        .catch(() => {});
    };
  }, []);

  return (
    <div className="container-fluid mt-4">
      <h1 className="text-center mb-4">
        QR Attendance
      </h1>

      {/* No Event Today */}
      {todayEvents.length ===
      0 ? (
        <div className="card shadow p-5 text-center">
          <h2>
            📅 No Events
            Today
          </h2>

          <p className="text-muted">
            No attendance
            sessions are
            available
            today. Please
            come back
            later.
          </p>
        </div>
      ) : (
        todayEvents.map(
          (event) => {
            const presentStudents =
              attendance.filter(
                (item) =>
                  String(
                    item.eventId
                  ) ===
                    String(
                      event.id
                    ) &&
                  item.date ===
                    today
              );

            const attendanceRate =
              (
                (presentStudents.length /
                  event.capacity) *
                100
              ).toFixed(1);

            return (
              <div
                className="card shadow-lg p-4 mb-5"
                key={
                  event.id
                }
              >
                <div className="row">
                  {/* Left */}
                  <div className="col-md-4">
                    <h3 className="mb-3">
                      QR Scanner
                    </h3>

                    <div
                      id="reader"
                      className="border rounded"
                    ></div>

                    <button
                      className="btn btn-primary w-100 mt-3"
                      disabled={
                        !scannerActive
                      }
                      onClick={() =>
                        markAttendance(
                          event.id
                        )
                      }
                    >
                      Simulate
                      Scan
                    </button>

                    <div className="mt-4">
                      <h4>
                        {
                          event.title
                        }
                      </h4>

                      <p>
                        Start:
                        {" "}
                        {
                          event.startDate
                        }
                      </p>

                      <p>
                        End:
                        {" "}
                        {
                          event.endDate
                        }
                      </p>

                      <p>
                        Attendance:
                        {" "}
                        {
                          presentStudents.length
                        }
                        /
                        {
                          event.capacity
                        }
                      </p>

                      <div className="progress">
                        <div
                          className="progress-bar bg-success"
                          style={{
                            width: `${attendanceRate}%`
                          }}
                        >
                          {
                            attendanceRate
                          }
                          %
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="col-md-8">
                    <h3>
                      Attendance
                      Log
                    </h3>

                    <table className="table table-hover mt-3">
                      <thead className="table-dark">
                        <tr>
                          <th>
                            Student
                          </th>
                          <th>
                            Event
                          </th>
                          <th>
                            Time
                          </th>
                          <th>
                            Status
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {presentStudents.length >
                        0 ? (
                          presentStudents.map(
                            (
                              student,
                              index
                            ) => (
                              <tr
                                key={
                                  index
                                }
                              >
                                <td>
                                  {
                                    student.studentEmail
                                  }
                                </td>

                                <td>
                                  {
                                    student.eventTitle
                                  }
                                </td>

                                <td>
                                  {
                                    student.time
                                  }
                                </td>

                                <td>
                                  <span className="badge bg-success">
                                    Present
                                  </span>
                                </td>
                              </tr>
                            )
                          )
                        ) : (
                          <tr>
                            <td
                              colSpan="4"
                              className="text-center"
                            >
                              No
                              Attendance
                              Yet
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            );
          }
        )
      )}
    </div>
  );
}

export default Attendance;