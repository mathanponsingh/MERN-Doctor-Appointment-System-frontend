import api from "../api_config/api";
export const logout = () => {
  localStorage.removeItem("doctorToken");
  window.location.href("/")
};

export const profileUpload = async (formData) => {
  try {
    const token = localStorage.getItem("doctorToken");
    const response = await api.post("/doctor/upload-profile", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error) {
    if (error.response) {
      throw error.response.data;
    } else if (error.request) {
      throw { message: "No response from server. Check your connection or API URL." };
    } else {
      throw { message: error.message };
    }
  }
};