import { createContext, useState, useEffect } from 'react';
import {useLocation, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserDetails } from '../store/module/auth/authSlice';
import FullPageLoader from '../components/ui/FullPageLoader';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch()
  // const [loading, setloading] = useState(true);
  
  const { userDetails, authLoading, accessToken, error } = useSelector(state => state.auth);

  console.log("authLoading", authLoading)
  console.log("accessToken", accessToken)
  
  // On app load, check if user is logged in
  useEffect(() => {
    const checkAuth = async () => {
      
      if (accessToken && !userDetails) {
        dispatch(fetchUserDetails(accessToken))
      };
      
    }
    
    checkAuth();
  }, [accessToken, dispatch]);

  // setloading(authLoading)
  
  if(authLoading === true) {
    return  <FullPageLoader />
  }


  return (
    <AuthContext.Provider value={{ accessToken, userDetails, authLoading, error}}>
      {children}
    </AuthContext.Provider>
  );
};
