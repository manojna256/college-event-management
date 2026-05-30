import Sidebar from "../components/Sidebar";


function Profile() {
  const currentUser = JSON.parse(
    localStorage.getItem(
      "currentUser"
    )
  );

  return (
    <div className="d-flex">
      <Sidebar />

      <div
        className="container-fluid p-5"
        style={{
          background:
            "#f4f7fc",
          minHeight:
            "100vh"
        }}
      >
        <div className="card shadow border-0 rounded-4 p-5 mx-auto"
          style={{
            maxWidth:
              "700px"
          }}
        >
          <div className="text-center">
            <div
              className="mx-auto mb-4 d-flex justify-content-center align-items-center"
              style={{
                width: "120px",
                height: "120px",
                borderRadius:
                  "50%",
                background:
                  "linear-gradient(to right,#4f46e5,#7c3aed)",
                color:
                  "white",
                fontSize:
                  "45px",
                fontWeight:
                  "bold"
              }}
            >
              {currentUser?.name
                ?.charAt(0)
                ?.toUpperCase()}
            </div>

            <h2 className="fw-bold">
              {currentUser?.name}
            </h2>

            <p className="text-muted">
              {
                currentUser?.role
              }
            </p>
          </div>

          <hr />

          <div className="mt-4">
            <h5>
              📧 Email
            </h5>

            <p>
              {
                currentUser?.email
              }
            </p>

            <h5>
              👤 Role
            </h5>

            <p>
              {
                currentUser?.role
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;