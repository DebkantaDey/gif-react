import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { studentLogin } from "../store/module/auth/authSlice";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "react-toastify";

// Define Yup validation schema
const schema = yup.object().shape({
  email: yup.string()
    .required("Email or phone number is required")
    .test('is-email-or-phone', 'Invalid email or phone number', function(value) {
      if (!value) return false;
      // Check if it's a valid email
      const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
      // Check if it's a valid phone number (international format with country code)
      const phoneRegex = /^\+\d{1,3}\s?\(\d{3}\)\s?\d{3}-\d{4}$/;
      return emailRegex.test(value) || phoneRegex.test(value);
    }),
  password: yup.string().required("Password is required").min(8, "Password must be at least 8 characters"),
});

const StudentLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const userType = searchParams.get('userType') || 'user';
  const [isLoading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Determine if the input is an email or phone number
      const isEmail = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(data.email);
      
      // Create login data with the input value in the appropriate field
      const loginData = {
        email: data.email, // Always send the input value in email field
        phone: "", // Keep phone empty for now
        password: data.password
      };

      console.log("Submitting login data:", loginData); // Debug log

      const response = await dispatch(studentLogin(loginData)).unwrap();

      console.log(response)
     
      if (response.data?.data?.accessToken) {
        localStorage.setItem('accessToken', response.data.data.accessToken);
        localStorage.setItem('userDetails', JSON.stringify(response.data.data));
      }
      
      if(response.status == 200){
        navigate("/student");
      }
    } catch (error) {
      console.error("Login error:", error); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left side - Form */}
      <div className="w-1/2 flex flex-col justify-center items-center bg-[#FAF9F8] px-40">
        <h1 className="text-3xl font-bold text-center mb-2 text-blue-900">
          ברוך הבא ל-GIF
        </h1>
        <p className="text-center text-gray-600 mb-6">
          {userType === 'teacher' ? 'הירשמו בקלות ובמהירות, והפכו למורים ב-GIF עוד היום!' : 
           userType === 'parent' ? 'הירשמו בקלות ובמהירות, והפכו להורים ב-GIF עוד היום!' : 
           'הירשמו בקלות ובמהירות, והפכו לתלמידים ב-GIF עוד היום!'}
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
          <div className="mb-4">
            <input
              type="text"
              {...register("email")}
              placeholder='הזן את כתובת הדוא"ל או מספר הטלפון שלך'
              className="w-full px-4 py-3 border border-gray-300 rounded-full text-right"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1 text-right">{errors.email.message}</p>
            )}
          </div>

          <div className="mb-4">
            <input
              type="password"
              {...register("password")}
              placeholder="הזן את הסיסמה שלך"
              className="w-full px-4 py-3 border border-gray-300 rounded-full text-right"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1 text-right">{errors.password.message}</p>
            )}
          </div>

          <button 
            disabled={isLoading} 
            className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold mb-4 hover:bg-blue-700 transition disabled:bg-blue-400" 
            type="submit"
          >
            {isLoading ? (
              <div className="flex justify-center items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
              </div>
            ) : "התחבר"}
          </button>

          {/* <div className="text-center">
            <Link to="/forgot-password" className="text-blue-600 hover:text-blue-800">
              שכחת סיסמה?
            </Link>
          </div> */}
        </form>
      </div>

      {/* Right side - Image */}
      <div className="w-1/2 bg-yellow-50 flex items-center justify-center relative">
        <div className="relative z-10">
          <img
            src="/parent/Kid-group2.png"
            alt="Welcome"
            className="rounded-full object-cover"
          />
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-28 h-1 rounded-full bg-red-400" />
      </div>
    </div>
  );
};

export default StudentLogin;
