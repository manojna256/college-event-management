import Sidebar from "../components/Sidebar";

function Waitlist() {

  const waitlist =
    JSON.parse(
      localStorage.getItem("waitlist")
    ) || [];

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

          Waitlist Management

        </h2>

        <div className="card border-0 shadow p-4">

          <table className="table">

            <thead>

              <tr>

                <th>Student</th>

                <th>Event</th>

                <th>Queue Position</th>

              </tr>

            </thead>

            <tbody>

              {
                waitlist.map((item) => (

                  <tr key={item.id}>

                    <td>
                      {item.studentName}
                    </td>

                    <td>
                      {item.eventTitle}
                    </td>

                    <td>
                      {
                        item.queuePosition
                      }
                    </td>

                  </tr>

                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default Waitlist;