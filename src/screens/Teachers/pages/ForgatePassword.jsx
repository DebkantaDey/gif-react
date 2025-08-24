import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { forgotPassword } from "../../../store/module/admin/teachers/Forgot";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ForgatePassword = () => {

  const dispatch=useDispatch()
  const [email, setEmail]=useState("")
  const [isLoading, setLoading]=useState(false)
  const navigate=useNavigate()

  const handleChange=(e)=>{
    setEmail(e.target.value)
  }

  const handleSubmit=(e)=>{
    e.preventDefault();
    setLoading(true)
    // dispatch(forgotPassword({"email": email}))
    //   .unwrap()
    //   .then((res) => {
    //     console.log("res forgot password:", res);
    //     setLoading(false)
    //     navigate("/verifyemail")
    //   })
    //   .catch((error) => {
    //     console.error("Failed to login:", error);
    //     setLoading(false)
    //   });
  }
  return (
    <div className="flex min-h-screen font-sans" dir="rtl">
      
       <div className="hidden md:flex w-1/2 relative bg-[#FFFBF0] items-center justify-center overflow-hidden">
        {/* Image */}
        <div className="relative z-10">
          <img
            src="/ForgatePassword.svg" // Update path as needed
            alt="Business woman thumbs up"
            className="object-contain"
          />
        </div>

        {/* Decorative Blur */}
        <div className="absolute right-10 top-20 bg-[#4659F7] w-[300px] h-[300px] rounded-full blur-[120px] opacity-30" />
        
        {/* Orange Line */}
        <div className="absolute bottom-10 w-28 h-1 rounded-full bg-[#FF6B6B]" />

        {/* Yellow Decorative Circle */}
        <div className="absolute left-20 top-40 border-4 border-[#FFA500] w-[100px] h-[100px] rounded-full opacity-70" />

        {/* Paper Plane Icon */}
        {/* <svg
          className="absolute top-10 right-40"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21 14L12 7L3 14"
            stroke="#FFA500"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg> */}
      </div>
      
      {/* Left Panel */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-40 bg-[#FFFBF0]">
        <h1 className="text-3xl font-bold text-right text-[#1A1A1A] mb-2">
          שכחת את הסיסמה?
        </h1>
        <p className="text-right text-gray-500 mb-8">
          הכנס את הדואר האלקטרוני שאתה רוצה לאפס
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="text-right text-sm text-gray-500 mb-1">
            כתובת דוא"ל
          </div>
          <input
            type="email"
            name="email"
            placeholder="הזן את כתובת הדוא״ל שלך"
            className="w-full border border-gray-300 rounded-xl py-3 px-5 text-right focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="w-full bg-[#4659F7] text-white py-3 rounded-xl font-bold hover:bg-[#3A4CD8] transition"
          >
            {isLoading ? <div className="flex justify-center items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
            </div> : "אפס"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            צריך עזרה? התקשר לשירות הלקוחות
          </p>
        </div>
      </div>

      {/* Right Panel */}
     
    </div>
  );
};

export default ForgatePassword;
