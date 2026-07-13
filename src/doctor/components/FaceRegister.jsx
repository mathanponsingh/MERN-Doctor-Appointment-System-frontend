import { useRef, useState } from "react";
import Webcam from "react-webcam";
import axios from "axios";
import { registerDoctorAttendance } from "../../api/docter_controller.js";
import { toast } from "react-hot-toast";

export default function FaceRegister({ setShowModal }) {
  const webcamRef = useRef(null);

  const [name, setName] = useState("");

  const capture = async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    const blob = await (await fetch(imageSrc)).blob();
    const formData = new FormData();
    formData.append("photo", blob, "doctor.jpg");
    try{
      const response = await registerDoctorAttendance(formData);
      toast.success("Doctor Attendance Image Registered Successfully");
      console.log(response.data);
      setShowModal(false);
    }
    catch (error) {
      console.error("Error registering doctor attendance:", error);
      toast.error("Failed to register doctor attendance. Please try again.");
      return;
    }
    
  };

  return (
    <div style={{ padding: 30 }}>

      <Webcam
        className="rounded-lg border-4 border-gray-700"
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        width={400}
      />

      <br />
      <br />

      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={capture}>
        Capture & Save
      </button>
    </div>
  );
}