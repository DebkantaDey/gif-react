import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { forgotPassword } from "../store/module/auth/authSlice";
import { ToastContainer, toast } from 'react-toastify';

const schema = yup.object().shape({
  email: yup.string().email("כתובת דוא\"ל לא תקינה").required("כתובת דוא\"ל נדרשת"),
});

const ForgatePassword = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [isLoading, setLoading]=useState(false)

  const { register: formRegister, handleSubmit, formState: { errors },} = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    console.log("data:", data);;
    setLoading(true)
    dispatch(forgotPassword({email: data.email}))
      .unwrap()
      .then((res) => {
        console.log("res forgot password:", res);
        setLoading(false)
        // navigate("/setuppassword")
      })
      .catch((error) => {
        console.error("Failed to login:", error);
        setLoading(false)
      });
  }
  return (
    <>
      <ToastContainer />
      <div className="flex min-h-screen font-sans bg-[#FFFBF0]" dir="rtl">
        {/* Left Panel - Form */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-8">
          <div className="max-w-[450px] mx-auto w-full">
            {/* Header */}
            <h1 className="text-2xl sm:text-3xl font-bold text-right text-[#1A1A1A] mb-2">
              שכחת את הסיסמה?
            </h1>
            <p className="text-right text-gray-500 mb-6 sm:mb-8 text-sm sm:text-base">
              הכנס את הדואר האלקטרוני שאתה רוצה לאפס
            </p>

            {/* Form */}
            <div className="space-y-4">
              <div>
                <label className="block text-right text-sm text-gray-500 mb-1">
                  כתובת דוא"ל
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="הזן את כתובת הדוא״ל שלך"
                  className="w-full border border-gray-300 rounded-xl py-2.5 sm:py-3 px-4 sm:px-5 text-right 
                    focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                  {...formRegister("email")}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                onClick={handleSubmit(onSubmit)}
                className="w-full bg-[#4659F7] text-white py-2.5 sm:py-3 rounded-xl font-bold 
                  hover:bg-[#3A4CD8] transition text-sm sm:text-base"
              >
                {isLoading ? (
                  <div className="flex justify-center items-center">
                    <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 
                      border-t-2 border-b-2 border-white">
                    </div>
                  </div>
                ) : (
                  "אפס"
                )}
              </button>
            </div>

            {/* Help Text */}
            <div className="mt-6 text-center">
              <p className="text-xs sm:text-sm text-gray-600">
                צריך עזרה? התקשר לשירות הלקוחות
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel - Image */}
        <div className="hidden lg:flex w-1/2 relative bg-[#FFFBF0] items-center justify-center overflow-hidden">
          {/* Main Image */}
          <div className="relative z-10 w-full max-w-[80%] xl:max-w-[70%]">
            <img
              src="/ForgatePassword.svg"
              alt="Business woman thumbs up"
              className="object-contain w-full h-auto"
            />
          </div>

          {/* Decorative Elements */}
          <div className="absolute right-[10%] top-[20%] bg-[#4659F7] 
            w-[200px] h-[200px] xl:w-[300px] xl:h-[300px] rounded-full 
            blur-[120px] opacity-30"
          />
          
          <div className="absolute bottom-[10%] w-20 sm:w-28 h-1 rounded-full bg-[#FF6B6B]" />
          
          <div className="absolute left-[20%] top-[40%] border-4 border-[#FFA500] 
            w-[60px] h-[60px] sm:w-[100px] sm:h-[100px] rounded-full opacity-70"
          />
        </div>
      </div>
    </>
  );
};

export default ForgatePassword;
