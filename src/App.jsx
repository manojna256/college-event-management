import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import CreateEvent from "./pages/CreateEvent";
import MyRegistrations from "./pages/MyRegistrations";
import Feedback from "./pages/Feedback";
import Attendance from "./pages/Attendance";
import ProfessionalDashboard
from "./pages/ProfessionalDashboard";
import StudentDashboard
from "./pages/StudentDashboard";

import OrganizerDashboard
from "./pages/OrganizerDashboard";
import Waitlist
from "./pages/Waitlist";  
import Analytics from "./pages/Analytics";

import ManageEvents from "./pages/ManageEvents";
import EditEvent from "./pages/EditEvent";
import Profile from "./pages/Profile";
function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />

        <Route
          path="/organizer-dashboard"
          element={<OrganizerDashboard />}
        />

        <Route path="/events" element={<Events />} />
        <Route path="/create-event" element={<CreateEvent />} />

        <Route path="/create-event/:id" element={<CreateEvent />} />

        <Route path="/my-registrations" element={<MyRegistrations />} />

        <Route path="/feedback" element={<Feedback />} />
        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/attendance"
          element={<Attendance />}
        />
        <Route
          path="/waitlist"
          element={<Waitlist />}
        />
        <Route
          path="/analytics"
          element={<Analytics />}
        />
        <Route
            path="/manage-events"
            element={<ManageEvents />}
          />

          <Route
            path="/edit-event/:id"
            element={<EditEvent />}
          />

      </Routes>
      

    </BrowserRouter>
  );
}

export default App;
