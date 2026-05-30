import { Link } from "react-router-dom";

function Navbar() {
  const currentUser =
    JSON.parse(
      localStorage.getItem("currentUser")
    );
  return (

    <nav className="navbar navbar-dark bg-dark">

      <div className="container">

        <Link className="navbar-brand" to="/">
          College Event Management
        </Link>

        <div className="ms-lg-auto">

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/events">
                Events
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/register">
                Register
              </Link>
            </li>
            <li className="nav-item">
            {
              currentUser?.role === "organizer" && (

                <Link
                  to="/create-event"
                  className="nav-link text-white"
                >
                  Create Event
                </Link>

              )
            }
            </li>
            <li className="nav-item">
            <Link className="nav-link" to="/my-registrations">
                My Registrations
            </Link>
            </li>
            <li className="nav-item">
            <Link className="nav-link" to="/feedback">
                Feedback
            </Link>
            </li>
            <li className="nav-item">
              {
              currentUser?.role === "organizer" && (

                <Link
                  to="/attendance"
                  className="nav-link text-white"
                >
                  Attendance
                </Link>

              )
            }
            </li>

          </ul>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;
