import { Link } from "react-router-dom";
import React from "react";

export default function FinalRegister() {
  return (
    <div className="min-h-screen w-full bg-[#F6F7FF] flex flex-col justify-center items-center p-4">
      <div className="w-full sm:w-[80%] md:w-[60%] lg:w-[40%] bg-white rounded-lg p-6 shadow-sm">
        <div className="space-y-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-[#1d1d1d] [direction:rtl]">
            כל פרטי הילדים הושלמו!
          </h1>
          
          <div className="flex justify-center items-center">
            <img 
              src="/parent/Group 1597885076.png" 
              alt="Registration Complete" 
              className="w-full h-auto max-w-[300px] sm:max-w-[400px] object-contain"
            />
          </div>
        </div>
      </div>

      <Link to="/parent" className="mt-6 sm:mt-10 w-full max-w-[240px] sm:max-w-[280px]">
        <button className="w-full bg-[#4659f7] text-white py-3 sm:py-4 px-6 sm:px-10 rounded-full text-sm sm:text-base font-medium hover:bg-[#3747c5] transition-colors">
          המשך לאפליקציה
        </button>
      </Link>
    </div>
  );
}
