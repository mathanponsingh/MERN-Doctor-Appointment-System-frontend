import { useState } from "react";
import { Mail, Lock, User, Stethoscope, Eye, EyeOff } from "lucide-react";
import { toast } from "react-hot-toast";
import { doctorLogin, doctorRegister } from "../../api/docter_controller.js";

export default function DoctorLogin() {
  const [isLogin, setIsLogin] = useState(true);
  const [showpassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleLogin = async(e) => {
    e.preventDefault();
    const submittedData = {
      email: formData.email,
      password: formData.password,
    };
    if(!submittedData.email || !submittedData.password) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (submittedData.password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }
     // Log the submitted data for debugging
    try {
      if (isLogin) {
        const response = await doctorLogin(submittedData);
        if (response.status !== 200) {
          toast.error(response.data.message || "Login failed. Please try again.");
          return;
        }
        
        localStorage.setItem("doctorAccessToken", response.data.token);
        localStorage.setItem("doctorRefreshToken", response.data.refreshToken);
        toast.success(response.data.message || "Login successful!");
        window.location.href = "/";  // Redirect to dashboard after successful login
      } else {
        submittedData.fullName = formData.fullName;
        console.log("Form Data Submitted:", submittedData); // Include fullName for registration
        if(!submittedData.fullName) {
          toast.error("Please fill in all required fields.");
          return;
        }
        const response = await doctorRegister(formData);
        toast.success(response.data.message || "Registration successful!");
        window.location.href = "/"; // Redirect to login page after successful registration
      }
    }catch (error) {
      console.error("Error during login:", error);
      toast.error(error.data.message || "An error occurred during login.");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden ">
        {/* Right Section */}
        <div className="p-8 sm:p-12">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-6">
            <div className="bg-blue-600 p-3 rounded-full">
              <Stethoscope className="text-white w-8 h-8" />
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center text-gray-800">
            {isLogin ? "Doctor Login" : "Create Account"}
          </h2>

          <p className="text-gray-500 text-center mt-2">
            {isLogin
              ? "Login to continue"
              : "Sign up to access your account"}
          </p>

          <form className="mt-8 space-y-5">
            {!isLogin && (
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Full Name
                </label>

                <div className="flex items-center border rounded-xl mt-2 px-3 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                  <User className="text-gray-400 mr-3 w-5 h-5" />
                  <input
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    type="text"
                    placeholder="John Doe"
                    className="w-full outline-none"
                    {...(isLogin && { required: true })}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-gray-600">
                Email
              </label>

              <div className="flex items-center border rounded-xl mt-2 px-3 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                <Mail className="text-gray-400 mr-3 w-5 h-5" />
                <input
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  type="email"
                  placeholder="example@gmail.com"
                  className="w-full outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Password
              </label>

              <div className="flex items-center border rounded-xl mt-2 px-3 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                <Lock className="text-gray-400 mr-3 w-5 h-5" />
                <input
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  type={showpassword ? "text" : "password"}
                  placeholder="********"
                  className="w-full outline-none"
                  required
                />
                {
                  showpassword ? (
                    <Eye
                      className="text-gray-400 w-5 h-5 cursor-pointer"
                      onClick={() => setShowPassword(!showpassword)}
                    />
                  ) : (
                    <EyeOff
                      className="text-gray-400 w-5 h-5 cursor-pointer"
                      onClick={() => setShowPassword(!showpassword)}
                    />
                  )
                }
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  Remember Me
                </label>

                <button
                  type="button"
                  className="text-blue-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button onClick={handleLogin}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
            >
              {isLogin ? "Login" : "Create Account"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-blue-600 font-semibold hover:underline"
            >
              {isLogin
                ? "Don't have an account? Sign Up"
                : "Already have an account? Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}