import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
// import { verifyEmail } from "../../../store/module/admin/teachers/VerifyEmail";
import CreateAccount from "../../SignUp";
import { ToastContainer, toast } from 'react-toastify';
import { verifyEmail } from "../../../store/module/auth/authSlice";

const VerifyEmail = () => {
  const [otp, setOtp] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  const [verificationError, setVerificationError] = useState("");
  const inputRefs = useRef([]);
  const location = useLocation();
  const email = location.state?.email;

  console.log("email", email)

  useEffect(() => {
    // Clear any previous errors when component mounts
    setVerificationError("");
  }, []);

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    
    // Only process if the pasted data contains numbers
    if (/^\d+$/.test(pastedData)) {
      // Take only the first 4 digits
      const otpDigits = pastedData.slice(0, 4).split('');
      
      // Update the OTP state
      setOtp(otpDigits.join(''));
      setVerificationError("");

      // Focus the next empty input or the last input
      const nextEmptyIndex = otpDigits.length < 4 ? otpDigits.length : 3;
      if (inputRefs.current[nextEmptyIndex]) {
        inputRefs.current[nextEmptyIndex]?.focus();
      }
    }
  };

  const handleChange = (e, index) => {
    const value = e.target.value;
    // Only allow numbers
    if (!/^\d*$/.test(value)) return;

    const newOtp = otp.split("");
    newOtp[index] = value;
    setOtp(newOtp.join(""));
    setVerificationError("");

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = inputRefs.current[index + 1];
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = inputRefs.current[index - 1];
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log(otp)

    try {
      setLoading(true);
      setVerificationError("");
      
      const result = await dispatch(verifyEmail({
        email: email,
        otp: otp
      })).unwrap()
       .then((res) => {
        console.log("response:", res);
        navigate("/teacher-register", { state: { accessToken: res.data.data.accessToken } });
      })

      console.log("Verification successful:", result);
      setLoading(false);
      setIsSubmit(true);
    } catch (error) {
      console.error("Verification failed:", error);
      setLoading(false);
      setVerificationError(error.message || "Failed to verify OTP. Please try again.");
    }
  };

  return (
    <>
      <ToastContainer />
      {isSubmit ? (
        <CreateAccount />
      ) : (
        <div className="flex min-h-screen font-sans" dir="rtl">
          {/* Right Side */}
          <div className="hidden md:flex w-1/2 bg-[#FFF9ED] relative items-center justify-center overflow-hidden">
            {/* Orange Shape */}
            <div className="absolute w-[450px] h-[450px] bg-[#FF9500] rounded-[200px] rotate-12 -z-10 right-[10%] top-[10%]" />

            {/* Paper Plane Icon */}
            <svg
              className="absolute right-[15%] top-[20%]"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M21 14L12 7L3 14"
                stroke="#FFA500"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Image */}
            <div className="relative z-10 flex items-center justify-center">
              <img
                src="/verifyEmail.svg"
                alt="Smiling man with tablet"
                className="object-contain w-1/2"
              />
            </div>

            {/* Page Indicator */}
            <div className="absolute bottom-10 flex gap-2">
              <span className="w-12 h-1 rounded-full bg-[#FF4D4D]" />
              <span className="w-12 h-1 rounded-full bg-[#F0F0F0]" />
              <span className="w-12 h-1 rounded-full bg-[#F0F0F0]" />
            </div>
          </div>

          {/* Left Side */}
          <div className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-40 bg-[#F9F8F6]">
            <h1 className="text-3xl font-bold text-right text-[#121433] mb-2">
              אמת את הדוא״ל שלך
            </h1>
            <p className="text-right text-gray-500 mb-8">
              הקלד את הקוד ששלחנו לך על מנת להמשיך
            </p>

            {/* OTP Input */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="text-sm text-gray-500 mb-2 text-right">otp</div>
              <div className="flex gap-4 justify-center" dir="ltr">
                {[...Array(4)].map((_, index) => (
                  <input
                    key={index}
                    ref={el => inputRefs.current[index] = el}
                    maxLength={1}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    name={`otp-${index}`}
                    className="w-16 md:w-36 h-16 text-center text-2xl border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={otp[index] || ""}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    disabled={isLoading}
                  />
                ))}
              </div>

              {verificationError && (
                <p className="text-red-500 text-right text-sm mt-2">
                  {verificationError}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading || otp.length !== 4}
                className={`w-full bg-[#4659F7] text-white py-3 rounded-[30px] font-bold transition ${
                  (isLoading || otp.length !== 4) 
                    ? 'opacity-50 cursor-not-allowed' 
                    : 'hover:bg-[#3A4CD8]'
                }`}
              >
                {isLoading ? 'מאמת...' : 'הבא'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default VerifyEmail;
