import {
  useParams,
  useNavigate
} from "react-router-dom";
import { useState } from "react";

function EditEvent() {
  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const events =
    JSON.parse(
      localStorage.getItem(
        "events"
      )
    ) || [];

  const event =
    events.find(
      (e) =>
        String(e.id) === id
    );

  const [title, setTitle] =
    useState(event.title);

  const [venue, setVenue] =
    useState(event.venue);

  const [capacity,
    setCapacity] =
    useState(event.capacity);

  const updateEvent = () => {
    const updatedEvents =
      events.map((e) =>
        String(e.id) === id
          ? {
              ...e,
              title,
              venue,
              capacity
            }
          : e
      );

    localStorage.setItem(
      "events",
      JSON.stringify(
        updatedEvents
      )
    );

    alert(
      "Event Updated Successfully"
    );

    navigate(
      "/manage-events"
    );
  };

  return (
    <div className="container mt-5">
      <h2>Edit Event</h2>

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

      <input
        type="number"
        className="form-control mb-3"
        value={capacity}
        onChange={(e) =>
          setCapacity(
            e.target.value
          )
        }
      />

      <button
        className="btn btn-success"
        onClick={
          updateEvent
        }
      >
        Update Event
      </button>
    </div>
  );
}

export default EditEvent;