import api from "../api_config/api";
export const logout = () => {
  localStorage.removeItem("doctorAccessToken");
  localStorage.removeItem("doctorRefreshToken");
};

export const profileUpload = async (formData) => {
  try {
    const token = localStorage.getItem("doctorAccessToken");
    const response = await api.post("/doctor/upload-profile", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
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
    if (error.response) {
      throw error.response.data;
    } else if (error.request) {
      throw { message: "No response from server. Check your connection or API URL." };
    } else {
      throw { message: error.message };
    }
  }
};