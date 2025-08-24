import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthProvider";

const PublicRoute = ({ children }) => {
  const { accessToken, userDetails, authLoading } = useContext(AuthContext);
  console.log('userDetails--PublicRoute----', userDetails);
  console.log('accessToken--PublicRoute----', accessToken);

    // if (!accessToken) {
    //     return children
    // }

  if (accessToken && userDetails) {
    // Redirect role-wise
    if (userDetails.role === "parent") {
      return <Navigate to="/parent" replace />;
    } else if (userDetails.role === "teacher") {
      return <Navigate to="/teacher" replace />;
    } else if (userDetails.role === "student") {
      return <Navigate to="/student" replace />;
    } else {
      return <Navigate to="/" replace />;
    }
  }
console.log('userDetails--PublicRoute--elseeee--', userDetails);
  return children;
};

export default PublicRoute;
