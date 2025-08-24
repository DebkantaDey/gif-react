import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUserGraduate, FaChalkboardTeacher, FaUserFriends } from 'react-icons/fa';

const Landing = () => {
  const navigate = useNavigate();

  const handleLogin = (userType) => {
    if(userType == "student"){
      navigate(`/student-login`);
    }else{
      navigate(`/login?userType=${userType}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-[#FADB391A]">
      <img src="/favicon.svg" alt="" className="w-28 mb-20" />
      
      <div className="flex flex-wrap justify-center gap-8 max-w-7xl">
        {/* Student Card */}
        <div className="bg-white rounded-2xl text-center p-8 shadow-lg hover:-translate-y-2 transition-transform duration-300 w-full max-w-sm">
          <FaUserGraduate className="text-5xl text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl text-center font-semibold text-gray-800 mb-4">
            Student Login
          </h2>
          <p className="text-gray-600 mb-6">
            Access your student portal, assignments, and grades
          </p>
          <button
            onClick={() => handleLogin('student')}
            className="w-full bg-blue-500 text-white py-3 px-6 rounded-full hover:bg-blue-600 transition-colors duration-300 font-medium"
          >
            Login as Student
          </button>
        </div>

        {/* Teacher Card */}
        <div className="bg-white text-center rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition-transform duration-300 w-full max-w-sm">
          <FaChalkboardTeacher className="text-5xl text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Teacher Login
          </h2>
          <p className="text-gray-600 mb-6">
            Manage your classes, grades, and student information
          </p>
          <button
            onClick={() => handleLogin('teacher')}
            className="w-full bg-blue-500 text-white py-3 px-6 rounded-full hover:bg-blue-600 transition-colors duration-300 font-medium"
          >
            Login as Teacher
          </button>
        </div>

        {/* Parent Card */}
        <div className="bg-white text-center rounded-2xl p-8 shadow-lg hover:-translate-y-2 transition-transform duration-300 w-full max-w-sm">
          <FaUserFriends className="text-5xl text-blue-500 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Parent Login
          </h2>
          <p className="text-gray-600 mb-6">
            Monitor your child's progress and communicate with teachers
          </p>
          <button
            onClick={() => handleLogin('parent')}
            className="w-full bg-blue-500 text-white py-3 px-6 rounded-full hover:bg-blue-600 transition-colors duration-300 font-medium"
          >
            Login as Parent
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;