import { useState } from "react";

import Sidebar from "../components/Sidebar";


function Feedback() {

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );

  const registrations =
    JSON.parse(
      localStorage.getItem("registrations")
    ) || [];

  const feedbacks =
    JSON.parse(
      localStorage.getItem("feedbacks")
    ) || [];

  const [rating, setRating] =
    useState("");

  const [comment, setComment] =
    useState("");

  const myCompletedEvents =
    registrations.filter((item) => {

      const today =
        new Date();

      const eventDate =
        new Date(item.eventDate);

      return (

        item.studentEmail ===
        currentUser?.email

        &&

        eventDate < today
      );
    });

  const submitFeedback = (
    event
  ) => {

    const alreadySubmitted =
      feedbacks.find(

        (item) =>

          item.studentEmail ===
          currentUser.email

          &&

          item.eventId ===
          event.eventId
      );

    if (alreadySubmitted) {

      alert(
        "Feedback Already Submitted"
      );

      return;
    }

    feedbacks.push({

      id: Date.now(),

      studentEmail:
        currentUser.email,

      studentName:
        currentUser.name,

      eventId:
        event.eventId,

      eventTitle:
        event.eventTitle,

      rating,

      comment
    });

    localStorage.setItem(
      "feedbacks",
      JSON.stringify(feedbacks)
    );

    alert(
      "Feedback Submitted"
    );

    window.location.reload();
  };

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

        <h2 className="mb-4">

          Post Event Feedback

        </h2>

        {
          myCompletedEvents.length === 0

          ?

          (

            <p>
              No Completed Events
            </p>

          )

          :

          (

            myCompletedEvents.map(
              (event) => (

                <div
                  key={event.id}
                  className="card shadow border-0 p-4 mb-4"
                >

                  <h4>
                    {event.eventTitle}
                  </h4>

                  <p>
                    Event Date:
                    {" "}
                    {event.eventDate}
                  </p>

                  <select
                    className="form-control mb-3"
                    value={rating}
                    onChange={(e) =>
                      setRating(
                        e.target.value
                      )
                    }
                  >

                    <option value="">
                      Select Rating
                    </option>

                    <option value="1">
                      1 Star
                    </option>

                    <option value="2">
                      2 Stars
                    </option>

                    <option value="3">
                      3 Stars
                    </option>

                    <option value="4">
                      4 Stars
                    </option>

                    <option value="5">
                      5 Stars
                    </option>

                  </select>

                  <textarea
                    placeholder="Enter Feedback"
                    className="form-control mb-3"
                    value={comment}
                    onChange={(e) =>
                      setComment(
                        e.target.value
                      )
                    }
                  />

                  <button
                    className="btn btn-success"
                    onClick={() =>
                      submitFeedback(event)
                    }
                  >

                    Submit Feedback

                  </button>

                </div>

              )
            )
          )
        }

      </div>

    </div>

  );
}

export default Feedback;