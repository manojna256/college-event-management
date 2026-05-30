import {
  Link,
  useNavigate
} from "react-router-dom";

function Sidebar() {

  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );
const navigate = useNavigate();

const handleLogout = () => {
  const confirmLogout =
    window.confirm(
      "Are you sure you want to logout?"
    );

  if (!confirmLogout)
    return;

  // Remove logged in user
  localStorage.removeItem(
    "currentUser"
  );

  // Go to Login Page
  navigate("/");
};
  return (

    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >

      <h3 className="mb-4">
        EventHub
      </h3>

      <p className="text-secondary">
        College Portal
      </p>

      <hr />

      <ul className="nav flex-column">

        <li className="nav-item mb-3">


            <Link
            to={
                currentUser?.role === "organizer"

                ?

                "/organizer-dashboard"

                :

                "/student-dashboard"
            }
            className="nav-link text-white"
            >

            Dashboard

            </Link>


        </li>

        <li className="nav-item mb-3">

          <Link
            to="/events"
            className="nav-link text-white"
          >
            Browse Events
          </Link>

        </li>

        <li className="nav-item mb-3">

          <Link
            to="/my-registrations"
            className="nav-link text-white"
          >
            My Registrations
          </Link>

        </li>

        {
          currentUser?.role ===
          "organizer"

          &&

          (

            <>

              <li className="nav-item mb-3">

                <Link
                  to="/create-event"
                  className="nav-link text-white"
                >
                  Create Event
                </Link>

              </li>

              <li className="nav-item mb-3">

                <Link
                  to="/attendance"
                  className="nav-link text-white"
                >
                  QR Attendance
                </Link>

              </li>

              <li className="nav-item mb-3">

                <Link
                  to="/analytics"
                  className="nav-link text-white"
                >
                  Analytics
                </Link>

              </li>
              <li className="nav-item mb-3">

                <Link
                    to="/waitlist"
                    className="nav-link text-white"
                >

                    Waitlist

                </Link>

                </li>
                <li className="nav-item mb-3">

                                  {
                  currentUser?.role ===
                  "organizer" && (
                    <Link to="/manage-events"
                    className="nav-link text-white"
                    >
                      Manage Events
                    </Link>
                  )
                  }
                  </li>

            </>

          )
        }

        <li className="nav-item mb-3">

          <Link
            to="/feedback"
            className="nav-link text-white"
          >
            Feedback
          </Link>

        </li>
        

      </ul>
      <button
              className="btn btn-danger w-100 mt-4"
              onClick={handleLogout}
              style={{
                borderRadius: "12px",
                padding: "10px",
                fontWeight: "600"
              }}
            >
              🚪 Logout
            </button>

    </div>

  );
}

export default Sidebar;