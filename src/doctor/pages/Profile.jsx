import { useState, useEffect } from "react";
import { Camera, Loader2, Pencil, X } from "lucide-react";
import { profileUpload } from "../../api/common.js";
import { getDoctorProfile } from "../../api/docter_controller.js";
import FaceRegister from "../components/FaceRegister.jsx";

const specializations = [
  "General Medicine (Internal Medicine)",
  "Psychiatry",
  "Dermatology",
  "Pediatrics",
  "Pulmonology",
  "Cardiology",
  "Nephrology",
  "Gastroenterology",
  "Neurology",
  "Endocrinology",
  "Rheumatology",
];

const emptyProfile = {
  name: "",
  description: "",
  role: "",
  experience: "",
  image: null,
};

const Profile = () => {
  const [mode, setMode] = useState("preview");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);

  const [formData, setFormData] = useState(emptyProfile);
  const [savedData, setSavedData] = useState(emptyProfile);
  const [savedPreview, setSavedPreview] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getDoctorProfile();

        const loaded = {
          name: response.doctor?.name || "",
          description: response.doctor?.description || "",
          role: response.doctor?.role || "",
          experience: response.doctor?.experience || "",
          image: null,
        };

        setFormData(loaded);
        setSavedData(loaded);

        if (response.doctor?.image) {
          setPreview(response.doctor.image);
          setSavedPreview(response.doctor.image);
        }
        if (!response.doctor.attendanceImage) {
          setShowAttendanceModal(true);
        }
        console.log("Fetched profile:", response.doctor.attendanceImage);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setFetching(false);
      }
    };

    fetchProfile();
  }, []);

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError("");

    const localPreview = URL.createObjectURL(file);
    setPreview(localPreview);

    const imageData = new FormData();
    imageData.append("profile", file);

    try {
      setImageLoading(true);
      const response = await profileUpload(imageData);

      const uploadedUrl = response?.data?.doctor?.image;
      if (uploadedUrl) {
        setPreview(uploadedUrl);
        setSavedPreview(uploadedUrl);
      } else {
        setSavedPreview(localPreview);
      }

      setFormData((prev) => ({ ...prev, image: file }));
      setSavedData((prev) => ({ ...prev, image: file }));
    } catch (err) {
      console.error("Image upload failed:", err);
      setError(err?.message || "Failed to upload image. Please try again.");
      setPreview(savedPreview);
    } finally {
      setImageLoading(false);
      e.target.value = "";
    }
  };

  const handleEditClick = () => {
    setError("");
    setMode("edit");
  };

  const handleCancel = () => {
    setFormData(savedData);
    setPreview(savedPreview);
    setError("");
    setMode("preview");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name || !formData.role) {
      setError("Please fill in required fields.");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("role", formData.role);
    data.append("experience", formData.experience);

    if (formData.image) {
      data.append("profile", formData.image);
    }

    try {
      setLoading(true);
      const response = await profileUpload(data);

      const updatedImage = response?.data?.doctor?.image;

      setSavedData(formData);
      setSavedPreview(updatedImage || preview);
      setMode("preview");

      console.log("Profile saved:", response?.data);
    } catch (err) {
      console.error(err);
      setError(err?.message || "Something went wrong while saving profile.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <div className="flex justify-center py-8 px-4">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-lg p-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-blue-600">Doctor Profile</h1>

          {mode === "preview" && (
            <button
              onClick={handleEditClick}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl transition"
            >
              <Pencil size={16} />
              Edit
            </button>
          )}
        </div>

        {mode === "preview" ? (
          <div className="space-y-8">
            <div className="flex justify-center">
              <div className="w-40 h-40 rounded-full border-4 border-blue-500 overflow-hidden bg-blue-50 flex items-center justify-center">
                {savedPreview ? (
                  <img
                    src={savedPreview}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Camera size={45} className="text-blue-500" />
                )}
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800">
                {savedData.name || "—"}
              </h2>
              <p className="text-blue-600 font-medium mt-1">
                {savedData.role || "No specialization set"}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-sm font-semibold text-gray-500">
                  Experience
                </p>
                <p className="text-lg text-gray-800 mt-1">
                  {savedData.experience
                    ? `${savedData.experience} years`
                    : "—"}
                </p>
              </div>

              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-sm font-semibold text-gray-500">
                  Specialization
                </p>
                <p className="text-lg text-gray-800 mt-1">
                  {savedData.role || "—"}
                </p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-500 mb-2">
                Description
              </p>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {savedData.description || "No description added yet."}
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex justify-center">
              <label className="relative cursor-pointer group">
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleImage}
                  disabled={imageLoading}
                />

                <div className="w-40 h-40 rounded-full border-4 border-blue-500 overflow-hidden bg-blue-50 flex items-center justify-center relative">
                  {preview ? (
                    <img
                      src={preview}
                      alt="profile"
                      className={`w-full h-full object-cover transition-opacity ${
                        imageLoading ? "opacity-40" : "opacity-100"
                      }`}
                    />
                  ) : (
                    <Camera size={45} className="text-blue-500" />
                  )}

                  {imageLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                      <Loader2 className="animate-spin text-white" size={28} />
                    </div>
                  )}
                </div>

                <div className="absolute bottom-3 right-3 bg-blue-600 p-2 rounded-full text-white group-hover:scale-110 transition">
                  <Camera size={18} />
                </div>
              </label>
            </div>

            <div>
              <label className="font-semibold text-gray-700">
                Doctor Name
              </label>
              <input
                type="text"
                placeholder="Enter doctor name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="mt-2 w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold text-gray-700">
                Description
              </label>
              <textarea
                rows={5}
                placeholder="Write about yourself..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="mt-2 w-full border rounded-xl px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="font-semibold text-gray-700">
                  Specialization
                </label>
                <select
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className="mt-2 w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Specialization</option>
                  {specializations.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-gray-700">
                  Experience
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="Years of Experience"
                  value={formData.experience}
                  onChange={(e) =>
                    setFormData({ ...formData, experience: e.target.value })
                  }
                  className="mt-2 w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <div className="flex justify-center gap-4">
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading || imageLoading}
                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-8 py-3 rounded-xl transition"
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading || imageLoading}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold px-10 py-3 rounded-xl transition"
              >
                {loading && <Loader2 className="animate-spin" size={18} />}
                {loading ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </form>
        )}
        {showAttendanceModal && (
          <FaceRegister setShowModal={setShowAttendanceModal} />
        )}
      </div>
    </div>
  );
};

export default Profile;