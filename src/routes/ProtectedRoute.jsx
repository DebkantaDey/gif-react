import { useContext } from "react";
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from "../context/AuthProvider";
// import { Link, useNavigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { accessToken, userDetails, authLoading } = useContext(AuthContext);
  // const location = useLocation();
  console.log('userDetails--route----', userDetails);
  console.log('authLoading--route----', authLoading);

  const location = useLocation();

  const pathNames = [
    '/',
    '/login',
    '/register',
    '/forgotpassword',
    '/verifyemail',
    '/setuppassword/:id',
    '/payment',
    '/payment-success?',
    '/parent-registration',
    '/teacher-register',
    '/signup',
    '/add-child',
    '/update-child/:step',
    '/student-login'
  ];
  
  if (!accessToken) {
    return <Navigate to="/login" />;
  }

  
  const pathValue = location.pathname === pathNames.map((path) => path);

  console.log("path : ", location);
  console.log("path exist : ", pathValue);
  

  // if (authLoading === true || !userDetails) return <div>Loading...</div>;
  if(userDetails && authLoading === false){
    const role = userDetails.role

    if(role == "teacher"){
      if(location.pathname.includes("/student") || location.pathname.includes("/parent")) 
        return <Navigate to="/teacher" replace />
      return children
    }else if(role == "student"){
      if(location.pathname.includes("/teacher") || location.pathname.includes("/parent")) 
        return <Navigate to="/student" replace />
      return children
    }else if(role == "parent"){
      if(location.pathname.includes("/teacher") || location.pathname.includes("/student")) 
        return <Navigate to="/parent" replace />
      return children
    }
    // return children
  }else if(!userDetails && authLoading === true){
    console.log('else', authLoading, userDetails);
    return <Navigate to="/login" replace />
  }
  // return children;
};

export default ProtectedRoute;
