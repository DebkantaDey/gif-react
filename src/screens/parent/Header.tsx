import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="w-full bg-[#4659F7] flex items-center justify-between px-[40px] py-2 text-white" dir="rtl">
      {/* Logo */}
      <img src="/Gif_logo.svg" alt="" />

      {/* Navigation */}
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
        <Link to="/teacher/Giftshop" className="flex items-center gap-1">
          <img src="/parent/Headphone.svg" className="me-2" alt="" />
          <span className="font-normal">תמיכה</span>
        </Link>
      </nav>

     <div className="flex items-center gap-4">
         {/* Search Bar */}
      <div className="flex items-center bg-white rounded-full px-3 py-2 w-[340px]">
        <input
          type="text"
          placeholder="חיפוש באפליקציה"
          className="bg-transparent outline-none text-black flex-1 text-sm text-right"
        />
        <img src="/search-normal.svg" alt="" />
      </div>

      {/* User Info */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <div className="relative ml-3">
          <button className="bg-white rounded-full p-2 flex items-center justify-center">
            <img src="/notification.svg" alt="" />
          </button>
          <span className="absolute -top-[1px] -right-[2px] bg-red-500 border-2 text-xs rounded-full w-3 h-3 flex items-center justify-center">
            
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="font-bold text-sm">יעל</span>
          <span className="text-xs">רמה 4</span>
        </div>
        <img
          src="/Profile.svg"
          alt="User Avatar"
          className="w-8 h-8 rounded-full border-2 border-white"
        />
      </div>
     </div>

    </header>
  )
}

export default Header