import React from 'react'
import Header from './screens/Teachers/pages/Header'
import { Outlet, useLocation } from 'react-router-dom'

export default function TeacherLayout() {
  const location = useLocation();
  const showHeader = location.pathname !== '/login' && 
                     location.pathname !== '/teacher-register' && 
                     location.pathname !== '/teacher/profile-review';

  return (
    <>
    {showHeader && <Header/>}
    <Outlet/>
    </>
  )
}
