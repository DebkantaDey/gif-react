import React from 'react'


function TeacherHeader() {
  return (
    <header className="w-full bg-[#4659F7] flex items-center justify-between px-[40px] py-2 text-white" dir="rtl">
      {/* Logo */}
      <img src="/Gif_logo.svg" alt="" />

      {/* Navigation */}
      <nav className="flex items-center gap-8">
        <a href="#" className="flex items-center gap-1">
          <img src="/home.svg" className="me-2" alt="" />
          <span className="font-light">בית</span>
        </a>
        <a href="#" className="flex items-center gap-1">
          <img src="/check_box.svg" className="me-2" alt="" />
          <span className="font-normal">משימות</span>
        </a>
        <a href="#" className="flex items-center gap-1">
          <img src="/book.svg" className="me-2" alt="" />
          <span className="font-normal">שיעורים</span>
        </a>
        <a href="#" className="flex items-center gap-1">
          <img src="/gift.svg" className="me-2" alt="" />
          <span className="font-normal">הטבת מתנות</span>
        </a>
      </nav>

     <div className="flex items-center gap-4">
         {/* Search Bar */}
      <div className="flex items-center bg-white rounded-full px-3 py-2 w-[340px]">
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

export default TeacherHeader