import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate=useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    const users =
      JSON.parse(localStorage.getItem("users"))
      || [];

    const user = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (user) {

      localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
      );

      alert("Login Successful");

      if (user.role === "organizer") {

          navigate(
            "/organizer-dashboard"
          );

        } else {

          navigate(
            "/student-dashboard"
          );
        }

    } else {

      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Student Login
            </h2>

            <input
              type="email"
              placeholder="Enter Email"
              className="form-control mb-3"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter Password"
              className="form-control mb-3"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-dark w-100"
              onClick={handleLogin}
            >
              Login
            </button>
            <button
              className="btn btn-primary w-100 mt-3"
              onClick={() => navigate("/register")}
            >
              Register
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;