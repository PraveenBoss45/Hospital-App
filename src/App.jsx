import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import PatientDashboard from "./Pages/Patients/Patients";
import DoctorDashboard from "./Pages/Doctors/Doctors";
import Login from "./Pages/Login/Login";
import FeedbackForm from "./Pages/Feedback/Feedback";
import FeedbackSubmissions from "./Pages/Feedback/FeedbackSubmissions";
import Appointment from "./Pages/Appointments/Appointment";
import Navigation from "./components/Navigation";

function App() {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <Navigation />
              <Home />
            </div>
          }
        />
        <Route
          path="/home"
          element={
            <div>
              <Navigation />
              <Home />
            </div>
          }
        />
        <Route
          path="/patients"
          element={
            <div>
              <Navigation />
              <PatientDashboard />
            </div>
          }
        />
        <Route
          path="/doctors"
          element={
            <div>
              <Navigation />
              <DoctorDashboard />
            </div>
          }
        />
        <Route
          path="/login"
          element={
            <div>
              <Navigation />
              <Login />
            </div>
          }
        />
        <Route
          path="/feedback"
          element={
            <div>
              <Navigation />
              <FeedbackForm />
            </div>
          }
        />
        <Route
          path="/feedback-submissions"
          element={
            <div>
              <Navigation />
              <FeedbackSubmissions />
            </div>
          }
        />
        <Route
          path="/appointments"
          element={
            <div>
              <Navigation />
              <Appointment />
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
