import React, { useState } from "react";
import { LockClosedIcon } from "@heroicons/react/24/outline";
import { useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "../store/module/auth/authSlice";
import { useDispatch } from "react-redux";

export default function SetupPassword() {
  const { id } = useParams();
  const [email, setEmail] = useState("");
  const [passWord, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(id);
    if (passWord !== confirmPassword) {
      return;
    } else {
      setIsLoading(true);

      dispatch(resetPassword({ new_password: passWord, confirm_password: confirmPassword, id: id }))
        .unwrap()
        .then((res) => {
          setIsLoading(false);
          navigate("/login");
        })
        .catch((error) => {
          setIsLoading(false);
        });
    }
  };
  return (
    <div className="flex h-screen font-sans">
      {/* Left - Form Section */}
      <div className="w-1/2 bg-[#F9F9F9] flex flex-col justify-center items-center px-16">
        <div className="w-full max-w-md text-right">
          <h1 className="text-3xl font-bold text-[#0B0F2F] mb-4">
            הגדר את הסיסמה החדשה שלך
          </h1>
          <p className="text-sm text-gray-600 mb-8">
            הסיסמה שלך חייבת לכלול לפחות 8 תווים, עליה לכלול גם מכמה אותיות
            עליונות לפחות, אותיות קטנות אחת, מספר אחד ותו מיוחד אחד.
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* New Password */}
            <div className="relative">
              <LockClosedIcon className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="הזן סיסמה חדשה"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                value={passWord}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <LockClosedIcon className="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                placeholder="הזן את הסיסמה החדשה שלך"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#4659F7] text-white py-3 rounded-[30px] font-bold hover:bg-[#3A4CD8] transition"
            >
              {isLoading ? (
                <div className="flex justify-center items-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                </div>
              ) : (
                "אפס סיסמא"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Right - Image Section */}
      <div className="w-1/2 relative flex justify-center items-center bg-[#FEEFEF]">
        <div className="absolute w-[480px] h-[480px] bg-gradient-to-r from-orange-400 to-red-400 rounded-full -z-10" />
        <img
          src="/signup.svg" // replace with actual image
          alt="Businessman"
          className="z-10 h-auto object-contain"
        />
      </div>
    </div>
  );
}
