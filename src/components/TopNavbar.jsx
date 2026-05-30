import { useNavigate } from "react-router-dom";

function TopNavbar() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(
    localStorage.getItem(
      "currentUser"
    )
  );

  const handleLogout = () => {
    const confirmLogout =
      window.confirm(
        "Are you sure you want to logout?"
      );

    if (!confirmLogout)
      return;

    localStorage.removeItem(
      "currentUser"
    );

    navigate("/");
  };

  return (
    <div
      className="d-flex justify-content-end align-items-center p-3 mb-4"
      style={{
        background: "white",
        borderRadius: "20px",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.08)"
      }}
    >
      <div className="dropdown">
        <button
          className="btn border-0 d-flex align-items-center gap-3"
          data-bs-toggle="dropdown"
        >
          {/* Profile Circle */}
          <div
            className="d-flex justify-content-center align-items-center"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              background:
                "linear-gradient(to right, #4f46e5, #7c3aed)",
              color: "white",
              fontWeight: "bold",
              fontSize: "20px"
            }}
          >
            {currentUser?.name
              ?.charAt(0)
              ?.toUpperCase()}
          </div>

          <div className="text-start">
            <h6 className="mb-0 fw-bold">
              {currentUser?.name}
            </h6>

            <small className="text-muted">
              {currentUser?.role}
            </small>
          </div>
        </button>

        <ul className="dropdown-menu dropdown-menu-end shadow border-0 rounded-4 p-2">
          <li>
            <button
              className="dropdown-item rounded-3"
              onClick={() =>
                navigate(
                  "/profile"
                )
              }
            >
              👤 My Profile
            </button>
          </li>

          <li>
            <hr className="dropdown-divider" />
          </li>

          <li>
            <button
              className="dropdown-item text-danger rounded-3"
              onClick={
                handleLogout
              }
            >
              🚪 Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default TopNavbar;