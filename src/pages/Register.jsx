import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [branch, setBranch] = useState("");
  const [year, setYear] = useState("");
  const [role, setRole] = useState("");

  const handleRegister = () => {

    const users =
      JSON.parse(localStorage.getItem("users"))
      || [];

    const existingUser = users.find(
      (u) => u.email === email
    );

    if (existingUser) {

      alert("Email already registered");

      return;
    }
    if (!role) {

      alert("Please Select Role");

      return;
    }
    const newUser = {
      name,
      email,
      password,
      branch,
      year,
      role
    };

    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Registration Successful");

    navigate("/");
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Student Registration
            </h2>

            <input
              type="text"
              placeholder="Enter Name"
              className="form-control mb-3"
              onChange={(e) => setName(e.target.value)}
            />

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

            <input
              type="text"
              placeholder="Enter Branch"
              className="form-control mb-3"
              onChange={(e) => setBranch(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Year"
              className="form-control mb-3"
              onChange={(e) => setYear(e.target.value)}
            />
            <select
              className="form-control mb-3"
              onChange={(e) => setRole(e.target.value)}
            >

              <option value="">
                Select Role
              </option>

              <option value="student">
                Student
              </option>

              <option value="organizer">
                Organizer
              </option>

            </select>

            <button
              className="btn btn-success w-100"
              onClick={handleRegister}
            >
              Register
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;