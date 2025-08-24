import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProfileReview() {
  const navigate = useNavigate();
  return (
    <div dir="rtl" className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9F8] text-right px-4 font-sans">
      {/* Website URL - top center */}
      
      {/* Illustration */}
      <img
        src="/Character.svg"
        alt="Profile Review"
        className="w-64 mb-8"
      />

      {/* Heading */}
      <h1 className="text-2xl md:text-3xl font-bold text-[#0B0F2F] mb-4">
        עבודה נהדרת, יעל! הפרופיל שלך נמצא בבדיקה
      </h1>

      {/* Description */}
      <p className="text-gray-600 mb-8 max-w-md text-sm md:text-base">
        הצוות שלנו סוקר כעת את הפרופיל והמסמכים שלך. תהליך זה נמשך בדרך כלל כ־24–48 שעות.
      </p>

      {/* Button */}
      <button onClick={() => (window.location.href = "/teacher")} className="bg-[#4659F7] hover:bg-[#3a4cd8] text-white w-1/4 py-3 px-8 rounded-full text-base font-semibold transition">
        עבור אל מסך הבית
      </button>
    </div>
  );
}
