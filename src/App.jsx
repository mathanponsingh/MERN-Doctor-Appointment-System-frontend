import React from 'react'
import {Routes,Route, useNavigate} from 'react-router-dom'
import DoctorLogin from './doctor/pages/DoctorLogin.jsx'
import {Toaster} from 'react-hot-toast'
import { useEffect } from 'react'
import {
  Dashboard,
  Home,
  Appointments,
  Patients,
  Settings,
  Profile
} from "./doctor/pages";
import {getDoctorProfile} from './api/docter_controller.js'

const App = () => {
  const doctorToken = localStorage.getItem("doctorAccessToken");
  const navigate = useNavigate();
  let user
  useEffect(() => {
    if (doctorToken) {
      console.log("Doctor is logged in with token:", doctorToken);
    } else {
      console.log("Doctor is not logged in.");
      navigate("/")
    }
    user = getDoctorProfile();
  }, []);
  
  return (
    <div className="min-h-screen bg-blue-50">
      <Toaster/>
      <Routes>
        {doctorToken ? (
          <Route path="/" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Home />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="patients" element={<Patients />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />

        </Route>
        ) : (
          <Route path="/" element={<DoctorLogin />} />
        )}
      </Routes>
    </div>
  )
}

export default App