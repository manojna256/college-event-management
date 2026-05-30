function AIRecommendations() {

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

  const myRegistrations =
    registrations.filter(

      (item) =>

        item.studentEmail ===
        currentUser.email
    );

  const registeredEvents =
    events.filter((event) =>

      myRegistrations.some(

        (reg) =>

          reg.eventId === event.id
      )
    );

  const interestedCategories =
    registeredEvents.map(
      (event) => event.category
    );

  const recommendedEvents =
    events.filter(

      (event) =>

        interestedCategories.includes(
          event.category
        )

        &&

        !myRegistrations.some(

          (reg) =>

            reg.eventId === event.id
        )
    );

  return (

    <div className="card shadow border-0 p-4 mb-4">

      <h4 className="mb-3">

        AI Recommendations

      </h4>

      {
        recommendedEvents.length === 0

        ?

        (

          <p>
            No Recommendations Yet
          </p>

        )

        :

        (

          recommendedEvents.map((event) => (

            <div
              key={event.id}
              className="border rounded p-3 mb-3 bg-light"
            >

              <h5>
                {event.title}
              </h5>

              <p>
                Category:
                {" "}
                {event.category}
              </p>

              <span className="badge bg-primary">

                Recommended For You

              </span>

            </div>

          ))
        )
      }

    </div>

  );
}

export default AIRecommendations;