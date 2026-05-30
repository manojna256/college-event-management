import {
  useState,
  useEffect
} from "react";

import Sidebar from "../components/Sidebar";

import {
  useParams,
  useNavigate
} from "react-router-dom";

function CreateEvent() {
  const { id } =
    useParams();

  const navigate =
    useNavigate();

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

  const [title, setTitle] =
    useState("");

  const [venue, setVenue] =
    useState("");

  const [capacity, setCapacity] =
    useState("");

  const [eventType,
    setEventType] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [startDate,
    setStartDate] =
    useState("");

  const [endDate,
    setEndDate] =
    useState("");

  const [description,
    setDescription] =
    useState("");

  const [poster,
    setPoster] =
    useState("");

  const [category,
    setCategory] =
    useState("");

  const [editingEvent,
    setEditingEvent] =
    useState(null);

  // Load Event Only Once
  useEffect(() => {
    if (id) {
      const foundEvent =
        events.find(
          (event) =>
            String(
              event.id
            ) ===
            String(id)
        );

      if (foundEvent) {
        setEditingEvent(
          foundEvent
        );

        setTitle(
          foundEvent.title || ""
        );

        setVenue(
          foundEvent.venue || ""
        );

        setCapacity(
          foundEvent.capacity || ""
        );

        setEventType(
          foundEvent.eventType ||
            ""
        );

        setPrice(
          foundEvent.price || ""
        );

        setStartDate(
          foundEvent.startDate ||
            ""
        );

        setEndDate(
          foundEvent.endDate ||
            ""
        );

        setDescription(
          foundEvent.description ||
            ""
        );

        setPoster(
          foundEvent.poster ||
            ""
        );

        setCategory(
          foundEvent.category ||
            ""
        );
      }
    }
  }, [id]);

  const handleSubmit =
    () => {

      // VALIDATION
      if (!title.trim()) {
        alert(
          "Please enter Event Title"
        );
        return;
      }

      if (
        !description.trim()
      ) {
        alert(
          "Please enter Description"
        );
        return;
      }

      if (!startDate) {
        alert(
          "Please select Start Date"
        );
        return;
      }

      if (!endDate) {
        alert(
          "Please select End Date"
        );
        return;
      }

      if (!venue.trim()) {
        alert(
          "Please enter Venue"
        );
        return;
      }

      if (!capacity) {
        alert(
          "Please enter Capacity"
        );
        return;
      }

      if (!eventType) {
        alert(
          "Please select Event Type"
        );
        return;
      }

      if (
        eventType ===
          "Paid" &&
        !price
      ) {
        alert(
          "Please enter Price"
        );
        return;
      }

      if (!category) {
        alert(
          "Please select Category"
        );
        return;
      }

      if (!poster) {
        alert(
          "Please upload Event Poster"
        );
        return;
      }

      const eventData = {
        id:
          editingEvent?.id ||
          Date.now(),

        title,
        venue,

        capacity:
          Number(
            capacity
          ),

        eventType,

        price:
          eventType ===
          "Paid"
            ? Number(price)
            : 0,

        startDate,
        endDate,

        description,

        poster,

        category,

        registeredCount:
          editingEvent?.registeredCount ||
          0,

        createdBy:
          currentUser.email
      };

      let updatedEvents =
        [];

      // UPDATE EVENT
      if (editingEvent) {
        updatedEvents =
          events.map(
            (event) =>
              event.id ===
              editingEvent.id
                ? eventData
                : event
          );

        alert(
          "Event Updated Successfully"
        );
      }

      // CREATE EVENT
      else {
        updatedEvents = [
          ...events,
          eventData
        ];

        alert(
          "Event Created Successfully"
        );
      }

      localStorage.setItem(
        "events",
        JSON.stringify(
          updatedEvents
        )
      );

      navigate(
        "/manage-events"
      );
    };

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="container-fluid p-4">
        <div className="row justify-content-center">
          <div className="col-md-8">

            <div className="card shadow-lg border-0 rounded-4 p-4">

              <h2 className="text-center mb-4">
                {editingEvent
                  ? "Edit Event"
                  : "Create Event"}
              </h2>

              {/* TITLE */}
              <label className="fw-bold mb-1">
                Event Title
              </label>

              <input
                type="text"
                className="form-control mb-3"
                value={title}
                onChange={(e) =>
                  setTitle(
                    e.target.value
                  )
                }
              />

              {/* DESCRIPTION */}
              <label className="fw-bold mb-1">
                Description
              </label>

              <textarea
                className="form-control mb-3"
                rows="4"
                value={
                  description
                }
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
              />

              {/* DATES */}
              <label className="fw-bold mb-1">
                Start Date
              </label>

              <input
                type="date"
                className="form-control mb-3"
                value={
                  startDate
                }
                onChange={(e) =>
                  setStartDate(
                    e.target.value
                  )
                }
              />

              <label className="fw-bold mb-1">
                End Date
              </label>

              <input
                type="date"
                className="form-control mb-3"
                value={endDate}
                onChange={(e) =>
                  setEndDate(
                    e.target.value
                  )
                }
              />

              {/* VENUE */}
              <label className="fw-bold mb-1">
                Venue
              </label>

              <input
                type="text"
                className="form-control mb-3"
                value={venue}
                onChange={(e) =>
                  setVenue(
                    e.target.value
                  )
                }
              />

              {/* CAPACITY */}
              <label className="fw-bold mb-1">
                Capacity
              </label>

              <input
                type="number"
                className="form-control mb-3"
                value={
                  capacity
                }
                onChange={(e) =>
                  setCapacity(
                    e.target.value
                  )
                }
              />

              {/* TYPE */}
              <label className="fw-bold mb-1">
                Event Type
              </label>

              <select
                className="form-control mb-3"
                value={
                  eventType
                }
                onChange={(e) =>
                  setEventType(
                    e.target.value
                  )
                }
              >
                <option value="">
                  Select Type
                </option>

                <option value="Free">
                  Free
                </option>

                <option value="Paid">
                  Paid
                </option>
              </select>

              {eventType ===
                "Paid" && (
                <>
                  <label className="fw-bold mb-1">
                    Price
                  </label>

                  <input
                    type="number"
                    className="form-control mb-3"
                    value={price}
                    onChange={(e) =>
                      setPrice(
                        e.target.value
                      )
                    }
                  />
                </>
              )}

              {/* CATEGORY */}
              <label className="fw-bold mb-1">
                Category
              </label>

              <select
                className="form-control mb-3"
                value={
                  category
                }
                onChange={(e) =>
                  setCategory(
                    e.target.value
                  )
                }
              >
                <option value="">
                  Select Category
                </option>

                <option value="AI">
                  AI
                </option>

                <option value="Hackathon">
                  Hackathon
                </option>

                <option value="Sports">
                  Sports
                </option>

                <option value="Workshop">
                  Workshop
                </option>

                <option value="Cultural">
                  Cultural
                </option>
              </select>

              {/* POSTER */}
              <label className="fw-bold mb-1">
                Event Poster
              </label>

              <input
                type="file"
                className="form-control mb-3"
                accept="image/*"
                onChange={(e) => {
                  const file =
                    e.target
                      .files[0];

                  if (file) {
                    const reader =
                      new FileReader();

                    reader.onloadend =
                      () =>
                        setPoster(
                          reader.result
                        );

                    reader.readAsDataURL(
                      file
                    );
                  }
                }}
              />

              {/* BUTTON */}
              <button
                className="btn btn-success w-100 py-2"
                onClick={
                  handleSubmit
                }
              >
                {editingEvent
                  ? "Update Event"
                  : "Create Event"}
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateEvent;