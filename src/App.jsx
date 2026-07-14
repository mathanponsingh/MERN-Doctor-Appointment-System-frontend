import {Routes,Route, useNavigate} from 'react-router-dom'
import DoctorLogin from './doctor/pages/DoctorLogin.jsx'
import {Toaster} from 'react-hot-toast'
import { useEffect, useState } from 'react'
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
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      if (!doctorToken) {
        navigate("/");
        return;
      }

      try {
        const data = await getDoctorProfile();
        setUser(data.doctor);
      } catch (err) {
        console.error(err);
      }
    };

    loadProfile();
  }, [doctorToken, navigate]);


  return (
    <div className="min-h-screen bg-blue-50">
      <Toaster/>
      <Routes>
        {user ? (
          <Route path="/" element={<Dashboard />}>
            <Route index element={<Home user={user} />} />
            <Route path="dashboard" element={<Home user={user} />} />
            <Route path="appointments" element={<Appointments user={user} />} />
            <Route path="patients" element={<Patients user={user} />} />
            <Route path="settings" element={<Settings user={user} />} />
            <Route path="profile" element={<Profile user={user} />} />
            
          </Route>
        ) : (
          <Route path="/" element={<DoctorLogin />} />
        )}
      </Routes>
    </div>
  )
}

export default App