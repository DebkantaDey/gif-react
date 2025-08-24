import React, { useDebugValue, useState } from "react";
import { GoogleLogin } from '@react-oauth/google';
// import jwt_decode from "jwt-decode";
import { useDispatch, useSelector } from "react-redux";
import { register, googleLogin } from "../store/module/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { ToastContainer, toast } from 'react-toastify';
// import { FaEye, FaEyeSlash } from "react-icons/fa";

const schema = yup.object().shape({
  name: yup.string().required("שם נדרש"),
  email: yup.string().email("כתובת דוא\"ל לא תקינה").required("כתובת דוא\"ל נדרשת"),
  password: yup.string().min(6, "הסיסמה חייבת להכיל לפחות 6 תווים").required("סיסמה נדרשת"),
  rememberMe: yup.boolean(),
});


const CreateAccount = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { register: formRegister, handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const [isLoading, setLoading] = useState(false);
  const [isGoogleLoading, setGoogleLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate()


  const onSubmit = (data) => {
    console.log("data:", data);
    setLoading(true);
    dispatch(register(data))
      .unwrap()
      .then((res) => {
        console.log("response:", res);
        setLoading(false);
        navigate("/verifyemail", { state: { email: res.data.data.email } });
      })
      .catch((error) => {
        console.log("error:", error);
        setLoading(false);
      });
  };

   const handleSuccess = (credentialResponse) => {
      console.log("credentialResponse:", credentialResponse);
      setGoogleLoading(true);
      dispatch(googleLogin(credentialResponse.credential))
      .unwrap()
      .then((res) => {
        console.log("response:", res);
        setGoogleLoading(false);
        navigate("/teacher-register", { state: { accessToken: res.data.data.accessToken} });
      })
      .catch((error) => {
        console.log("error:", error);
        setGoogleLoading(false);
      });
  };

    const handleError = (error) => {
    console.error("Google Login Failed", error);
  };


  
  return (
    <>
      <ToastContainer />
      <div className="flex min-h-screen font-sans">
        {/* Left Side */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-4 md:px-40 bg-[#FAF9F8]">
          <h1 className="text-3xl font-bold text-right text-[#1A1A1A] mb-2">
            צור חשבון
          </h1>
          <p className="text-right text-gray-500 mb-8">
            הירשמו בקלות ובמהירות, והפכו למורים ב-GIF עוד היום!
          </p>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="הזן את שם החשבון שלך"
                  className="w-full border border-gray-300 rounded-xl py-3 px-5 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
                  {...formRegister("name")}
                />
                {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
              </div>
              <div>
                <input
                  type="email"
                  placeholder="הזן את כתובת הדוא״ל שלך"
                  className="w-full border border-gray-300 rounded-xl py-3 px-5 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
                  {...formRegister("email")}
                />
                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="הזן את הסיסמה שלך"
                  className="w-full border border-gray-300 rounded-xl py-3 px-5 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
                  {...formRegister("password")}
                />
                <div
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {/* Eye Icon */}
                </div>
                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition"
              >
                {isLoading ? (
                  <div className="flex justify-center items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  </div>
                ) : (
                  <span onClick={handleSubmit(onSubmit)} >
                    הבא
                  </span>
                )}
              </button>

              <div className="flex justify-between text-sm text-gray-600 mt-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    {...formRegister("rememberMe")}
                  />
                  זכור אותי
                </label>
                <Link to="/forgotpassword" className="hover:underline">
                  שכחתי סיסמה
                </Link>
              </div>
            </div>

          </form>
            {/* Google Button */}
            <div className="mt-10 text-center">
              <button className="flex items-center justify-center gap-3 border rounded-full px-6 py-2 shadow hover:bg-gray-50 transition mx-auto">
                {/* <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="Google"
                  className="w-5 h-5"
                /> */}
                <GoogleLogin
                  onSuccess={handleSuccess}
                  onError={handleError}
                />
                <span className="font-semibold text-sm">צור חשבון</span>
              </button>
            </div>
            {isGoogleLoading && 
            <div className="flex justify-center items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
            </div>
            }
        </div>

        {/* Right Side */}
        <div className="w-1/2 relative bg-[#FFEFEF] hidden md:flex items-center justify-center">
          <div className="relative z-10 flex items-center justify-center">
            <img
              src="/signup.svg" // Replace with correct URL or use local import
              alt="Person"
              className="rounded-full object-cover w-1/2"
            />
          </div>
          <div className="absolute bottom-10 w-28 h-1 rounded-full bg-[#EF4444]" />
          <div className="absolute right-10 top-20 bg-red-500 w-[300px] h-[300px] rounded-full blur-[150px] opacity-30" />
        </div>
      </div>
    </>
  );
};

export default CreateAccount;
