import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUserDetails } from '../../../store/module/auth/authSlice'

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userDetails, authLoading } = useSelector((state) => state.auth);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken && !userDetails) {
      dispatch(fetchUserDetails(accessToken));
    }
  }, [dispatch, userDetails]);

  const handleProfileClick = () => {
    if(userDetails.role === 'teacher'){
      navigate('/teacher/profile');
    }else if(userDetails.role === 'parent'){
      navigate('/parent/profile');
    }
  };
    // Updated notifications array with SVG icons inline
  const notifications = [
    {
      id: 1,
      message: "משימה חדשה הוקצתה לך",
      time: "לפני שעה",
      isUnread: true,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    {
      id: 2,
      message: "תלמיד השלים משימה",
      time: "לפני 2 שעות",
      isUnread: false,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden ${isSidebarOpen ? 'block' : 'hidden'}`} onClick={toggleSidebar}></div>
      <div className={`fixed top-0 right-0 h-full w-64 bg-[#4659F7] text-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4">
          {/* Add close button and header */}
          <div className="flex items-center justify-between mb-6">
            <Link to={`${userDetails && userDetails.role === 'teacher' ? '/teacher' : '/parent'}`}>
              <img src="/Gif_logo.svg" alt="" className="h-8" />
            </Link>
            <button 
              onClick={toggleSidebar}
              className="p-2 hover:bg-[#5468FF] rounded-full transition-colors"
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              </svg>
            </button>
          </div>

          {/* Rest of the sidebar content */}
          {userDetails && userDetails.role === 'teacher' && (
            <nav className="flex flex-col gap-6">
              <Link to="/teacher" className="flex items-center gap-2">
                <img src="/home.svg" alt="" />
                <span>בית</span>
              </Link>
              <Link to="/task" className="flex items-center gap-2">
                <img src="/check_box.svg" alt="" />
                <span>משימות</span>
              </Link>
              <Link to="/lesson" className="flex items-center gap-2">
                <img src="/book.svg" alt="" />
                <span>שיעורים</span>
              </Link>
              <Link to="/Giftshop" className="flex items-center gap-2">
                <img src="/gift.svg" alt="" />
                <span>הטבת מתנות</span>
              </Link>
            </nav>
          )}
          
          {userDetails && userDetails.role === 'parent' && (
            <nav className="flex flex-col gap-6">
              <Link to="/parent" className="flex items-center gap-2">
                <img src="/home.svg" alt="" />
                <span>בית</span>
              </Link>
              <Link to="/lesson-tracking" className="flex items-center gap-2">
                <img src="/parent/Chart-bar.svg" alt="" />
                <span>מעקב אחר התקדמות</span>
              </Link>
              <Link to="/gift-shop" className="flex items-center gap-2">
                <img src="/parent/Badge.svg" alt="" />
                <span>תגמולים</span>
              </Link>
              <Link to="/payment" className="flex items-center gap-2">
                <img src="/parent/File.svg" alt="" />
                <span>היסטוריית תשלומים</span>
              </Link>
              <Link to="/Giftshop" className="flex items-center gap-2">
                <img src="/parent/Headphone.svg" alt="" />
                <span>תמיכה</span>
              </Link>
            </nav>
          )}
        </div>
      </div>

      {/* Main Header */}
      <header className="w-full bg-[#4659F7] flex items-center justify-between px-4 lg:px-[40px] py-2 text-white" dir="rtl">
        {/* Mobile Menu Button */}
        <button className="lg:hidden" onClick={toggleSidebar}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Logo */}
        <Link to={`${userDetails && userDetails.role === 'teacher' ? '/teacher' : '/parent'}`} className="lg:mr-0">
          <img src="/Gif_logo.svg" alt="" className="h-8 lg:h-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {
        userDetails && userDetails.role === 'teacher' && (
          
      <nav className="flex items-center gap-8">
        <Link to="/teacher" className="flex items-center gap-1">
          <img src="/home.svg" className="me-2" alt="" />
          <span className="font-light">בית</span>
        </Link>
        <Link to="/teacher/task" className="flex items-center gap-1">
          <img src="/check_box.svg" className="me-2" alt="" />
          <span className="font-normal">משימות</span>
        </Link>
        <Link to="/teacher/lesson" className="flex items-center gap-1">
          <img src="/book.svg" className="me-2" alt="" />
          <span className="font-normal">שיעורים</span>
        </Link>
        <Link to="/teacher/Giftshop" className="flex items-center gap-1">
          <img src="/gift.svg" className="me-2" alt="" />
          <span className="font-normal">הטבת מתנות</span>
        </Link>
      </nav>
        )
      }
      {
        userDetails && userDetails.role === 'parent' && (
          
      <nav className="flex items-center gap-8">
              <Link to="/parent" className="flex items-center gap-1">
                <img src="/home.svg" className="me-2" alt="" />
                <span className="font-light">בית</span>
              </Link>
              <Link to="/parent/lesson-tracking" className="flex items-center gap-1">
                <img src="/parent/Chart-bar.svg" className="me-2" alt="" />
                <span className="font-normal">מעקב אחר התקדמות</span>
              </Link>
              <Link to="/parent/gift-shop" className="flex items-center gap-1">
                <img src="/parent/Badge.svg" className="me-2" alt="" />
                <span className="font-normal">תגמולים</span>
              </Link>
              <Link to="/payment" className="flex items-center gap-1">
                <img src="/parent/File.svg" className="me-2" alt="" />
                <span className="font-normal">היסטוריית תשלומים</span>
              </Link>
              {/* <Link to="/teacher/Giftshop" className="flex items-center gap-1">
                <img src="/parent/Headphone.svg" className="me-2" alt="" />
                <span className="font-normal">תמיכה</span>
              </Link> */}
            </nav>
        )
      }
        </nav>

        {/* Search and User Info */}
        <div className="flex items-center gap-4">
          {/* Search Bar - Hide on mobile */}
          <div className="hidden lg:flex items-center bg-white rounded-full px-3 py-2 w-[340px]">
            <input
              type="text"
              placeholder="חפש באפליקציה"
              className="bg-transparent outline-none text-black flex-1 text-sm text-right"
            />
            <img src="/search-normal.svg" alt="" />
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3">
            {/* Notification Bell */}
            <div className="relative ml-3">
              <button 
                className="bg-white rounded-full p-2 flex items-center justify-center hover:bg-gray-100 transition-colors"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <img src="/notification.svg" alt="" />
              </button>
              {/* Updated notification badge */}
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                2
              </span>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute left-0 mt-2 w-80 bg-white rounded-lg shadow-xl text-gray-800 z-50">
                  <div className="p-4 border-b flex justify-between items-center">
                    <h3 className="text-lg font-semibold">התראות</h3>
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                      2 חדש
                    </span>
                  </div>
                  <div className="max-h-[400px] overflow-y-auto">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id}
                        className={`p-4 border-b hover:bg-gray-50 cursor-pointer transition-colors relative ${
                          notification.isUnread ? 'bg-blue-50' : ''
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-blue-600">
                            {notification.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium">{notification.message}</p>
                              {notification.isUnread && (
                                <span className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0"></span>
                              )}
                            </div>
                            <span className="text-xs text-gray-500 mt-1 block">
                              {notification.time}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t bg-gray-50">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">
                      צפה בכל ההתראות
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            {/* User Profile - Show name only on desktop */}
            <div className="hidden lg:flex flex-col items-end cursor-pointer" onClick={handleProfileClick}>
              <span className="font-bold text-sm">
                {authLoading ? 'Loading...' : userDetails?.name || ''}
              </span>
              <span className="text-xs">רמה 4</span>
            </div>
            
            <img
              src="/Profile.svg"
              alt="User Avatar"
              className="w-8 h-8 rounded-full border-2 border-white cursor-pointer"
              onClick={handleProfileClick}
            />
          </div>
        </div>
      </header>
    </>
  )
}

export default Header