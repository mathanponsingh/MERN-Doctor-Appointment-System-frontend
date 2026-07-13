import { useNavigate } from "react-router-dom";
import api from "../api_config/api";

export const doctorLogin = async (data) => {
  try {
    console.log("Logging in with:", data); // Log the data being sent to the API
    const response = await api.post("/doctor/login", data);
    return response;
  } catch (error) {
    throw error.response;
  }
};

export const doctorRegister = async (data) => {
  try {
    const response = await api.post("/doctor/register", data);
    return response;
  } catch (error) {
    throw error.response.data;
  }
}

export const getDoctorProfile = async () => {
  try {
    const accessToken = localStorage.getItem("doctorAccessToken");

    const response = await api.get("/doctor/profile", {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    return response.data;

  } catch (error) {

    if (error.response?.status === 401) {

      const refreshToken = localStorage.getItem("doctorRefreshToken");

      const refreshResponse = await api.post(
        "/doctor/refresh-token",
        {
          refreshToken,
        }
      );

      const newAccessToken = refreshResponse.data.accessToken;

      localStorage.setItem(
        "doctorAccessToken",
        newAccessToken
      );

      const retry = await api.get("/doctor/profile", {
        headers: {
          Authorization: `Bearer ${newAccessToken}`,
        },
      });
      console.log("Retrying with new access token:", newAccessToken);
      return retry.data;
    }

    throw error.response?.data || error;
  }
};

export const registerDoctorAttendance = async (formData) => {
  try {
    const token = localStorage.getItem("doctorAccessToken");
    if (!token) {
      throw new Error("No token found. Please log in.");
    }
    console.log("Uploading doctor profile with token:", token); // Log the token being used
    const response = await api.post("/doctor/attendance", formData, {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
}