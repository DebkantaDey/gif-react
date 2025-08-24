import React, { useState } from "react";
import { Avatar } from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { X } from "lucide-react";
import Header from "../../../parent/Header";

export const WrapperByAnima = (): JSX.Element => {
  // Add state for sidebar and selected color
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState("#4659f7"); // Default blue color

  // Color options for the sidebar
  const colorOptions = {
    featured: [
      { id: 1, color: "#4CAF50" }, // Green
      { id: 2, color: "#F25822" }, // Orange
      { id: 3, color: "#FFA500" }, // Orange
      { id: 4, color: "#1CA47E" }, // Green
      { id: 5, color: "#EB193E" }, // Red
      { id: 6, color: "#4659f7" }, // Blue
    ],
    all: [
      { id: 7, color: "#FFA500" }, // Orange
      { id: 8, color: "#6D6D6D" }, // Gray
      { id: 9, color: "#FF9999" }, // Pink
      { id: 10, color: "#1CA47E" }, // Green
      { id: 11, color: "#EB193E" }, // Red
      { id: 12, color: "#8B4513" }, // Brown
    ]
  };

  // Toggle sidebar function
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Add state for success popup
  const [showSuccess, setShowSuccess] = useState(false);

  // Function to handle color selection
  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    setShowSuccess(true);
    // Close success popup after 2 seconds
    setTimeout(() => {
      setShowSuccess(false);
      setSidebarOpen(false);
    }, 100000);
  };

  return (
    <>
    
    <div className="flex w-full items-start gap-2 pt-4 pb-2 px-12" style={{ 
      backgroundColor: `${selectedColor}05` 
    }}>
      {/* Success Popup */}
      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center z-50  backdrop-blur-sm">
          <div className="bg-[#ffffff] rounded-2xl pt-16 px-10 pb-10 flex flex-col items-center gap-4 shadow-lg w-[700px]">
            <img 
              src="/party.svg" 
              alt="Celebration" 
              className="w-40 h-40 ml-10"
            />
            <h2 className="text-2xl font-bold text-center [font-family:'Secular_One',Helvetica]">!כל הכבוד יעל</h2>
            <p className="text-lg text-center [font-family:'Secular_One',Helvetica]">!קיבלת 4 כוכבים, המשיכי כך</p>
            <div className="flex gap-4 mt-4 w-full">
              <button
                onClick={() => setShowSuccess(false)}
                className="px-8 py-2 w-1/2 text-[#4659f7] border border-[#4659f7] rounded-[30px] hover:bg-gray-50"
              >
                דלג/י את המורה
              </button>
              <button
                onClick={() => setShowSuccess(false)}
                className="px-8 py-2 w-1/2 bg-[#4659f7] text-white rounded-[30px] hover:bg-blue-700"
              >
                המשך
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Overlay when sidebar is open */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={toggleSidebar}
        />
      )}
      
      {/* Color Switch Sidebar */}
      <div 
        className={`fixed top-0 left-0 h-full w-[480px] bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-semibold [font-family:'Secular_One',Helvetica] [direction:rtl]">רקע</h3>
            <button 
              onClick={toggleSidebar}
              className="p-1 rounded-full hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-right mb-4 text-sm text-gray-600">רקעים מתאימים עבורך</h4>
              <div className="grid grid-cols-6 gap-4">
                {colorOptions.featured.map((option) => (
                  <button
                    key={option.id}
                    className={`w-[60px] h-[60px] rounded-full transition-all ${
                      selectedColor === option.color ? "ring-2 ring-offset-2 ring-black" : ""
                    }`}
                    style={{ backgroundColor: option.color }}
                    onClick={() => handleColorSelect(option.color)}
                    aria-label={`Select color ${option.id}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-right mb-4 text-sm text-gray-600">כל הרקעים</h4>
              <div className="grid grid-cols-6 gap-4">
                {colorOptions.all.map((option) => (
                  <button
                    key={option.id}
                    className={`w-[60px] h-[60px] rounded-full transition-all ${
                      selectedColor === option.color ? "ring-2 ring-offset-2 ring-black" : ""
                    }`}
                    style={{ backgroundColor: option.color }}
                    onClick={() => handleColorSelect(option.color)}
                    aria-label={`Select color ${option.id}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t">
          <button
            className="w-full py-3 bg-[#4659f7] text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            onClick={toggleSidebar}
          >
            Choose
          </button>
        </div>
      </div>

      <div className="flex flex-col items-start gap-2 pt-3 pb-0 px-0 flex-1 self-stretch">
        {/* Header */}
        <div className="flex items-center justify-end gap-2 px-2 py-0 w-full">
          <img 
            className="w-9 h-9 cursor-pointer hover:opacity-80 transition-opacity" 
            alt="Color swatch" 
            src="/color-swatch.svg" 
            onClick={toggleSidebar}
          />

          <div className="flex flex-col items-end justify-center gap-2.5 flex-1">
            <div className="flex items-center justify-end gap-2.5 pt-0 pb-3 px-0 w-full">
              <h1 className="flex-1 mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-[32px] tracking-[-0.28px] leading-10 [direction:rtl]">
                קריאה והגיה למתקדמים
              </h1>
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex items-start gap-6 w-full">
          {/* Chat panel */}
          <Card className="w-[396px] p-3 rounded-2xl">
            <CardContent className="p-0">
              <header className="flex items-start gap-2.5 w-full bg-transparent">
                <div className="flex items-center gap-2.5 px-0 py-2.5 flex-1">
                  <div className="[font-family:'Inter',Helvetica] font-medium text-[#767575] text-sm text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                    ראה הכל
                  </div>
                </div>

                <div className="flex items-center gap-2.5 px-0 py-2.5 flex-1">
                  <h2 className="flex-1 mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-xl tracking-[0] leading-5 [direction:rtl]">
                    צ&#39;אט
                  </h2>
                </div>
              </header>

              <div className="flex flex-col items-start gap-2.5 px-0 py-3 w-full">
                <div className="flex flex-col items-start justify-center gap-4 w-full">
                  {[
                    {
                      id: 1,
                      name: "יעל",
                      message: "היי, אני מוכנה להתחיל",
                      avatar: "/frame-17-9.png"
                    },
                    {
                      id: 2, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                      avatar: "frame-17-10.png"
                    },
                    {
                      id: 3, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                      avatar: "/frame-2147223338-5.png"
                    },
                    {
                      id: 4, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                      avatar: "/avtar-1.png"
                    },
                    {
                      id: 5, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                      avatar: "/frame-17-9.png"
                    },
                    {
                      id: 6, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                      avatar: "frame-17-10.png"
                    },
                    {
                      id: 7, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                     avatar: "/avtar-1.png"
                    },
                    {
                      id: 8, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                       avatar: "/frame-17-10.png"
                    },
                    {
                      id: 9, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                      avatar: "/frame-2147223338-5.png"
                    },
                    {
                      id: 10, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                      avatar: "/avtar-1.png"
                    },
                    {
                      id: 11, 
                      name: "מורה",
                      message: "מצוין! בואי נתחיל",
                       avatar: "/frame-17-10.png"
                    },
                  
                  ].map((message) => (
                    <div
                      key={message.id}
                      className="flex items-center gap-2 w-full"
                    >
                      <div className="flex flex-col items-end justify-center flex-1">
                        <div className="flex items-center justify-end gap-2.5 w-full">
                          <div className="[font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-sm tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                            {message.name}
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2.5 w-full">
                          <div className="[font-family:'Inter',Helvetica] font-medium text-[#767575] text-[11px] tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                            {message.message}
                          </div>
                        </div>
                      </div>

                      <Avatar className="w-10 h-10 rounded-[10000px]">
                        <img
                          src={message.avatar}
                          alt="User avatar"
                          className="w-full h-full object-cover"
                        />
                      </Avatar>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 w-full mt-2">
                <Input
                  className="h-12 px-6 py-1 flex-1 bg-[#f6f7ff] rounded-xl text-right [direction:rtl]"
                  placeholder="הודעת טקסט"
                />

                <Button className="w-12 h-12 p-0 flex items-center justify-center bg-[#4659f7] rounded-[100px]">
                  <div className="relative w-[18px] h-[16.5px]">
                    <img
                      className="absolute w-5 h-[18px] -top-px -left-px"
                      alt="Send message"
                      src="/chat.svg"
                    />
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Main content area */}
          <div className=" relative flex flex-col w-full rounded-xl items-start">
            {/* Video/Image display area */}
            <div className="flex flex-col items-start gap-2.5 w-full bg-white">
              <div className="w-full h-[680px] bg-[url(/teacher.jpg)] rounded-tl-lg rounded-tr-lg bg-cover bg-center relative">
                <img
                  className="absolute w-[293px] h-[210px] bottom-10 right-10"
                  alt="Image"
                  src="/student.jpg"
                />

                <div className="inline-flex h-[43px] items-center gap-2.5 p-3 absolute top-4 left-4 bg-[#ffffff1a] rounded-[100px] border-[0.6px] border-solid border-white">
                  <div className="[font-family:'Secular_One',Helvetica] font-normal text-white text-base tracking-[0] leading-[normal] [direction:rtl]">
                    זמן שנותר: 02:34 דקות
                  </div>

                  <div className="w-6 h-6">
                    <img
                      className="w-5 h-[22px]"
                      alt="Timer"
                      src="/date.svg"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Lesson navigation tabs */}
            <div className="w-full bg-white">
              <div className="flex flex-col w-full items-center justify-center gap-6 bg-white rounded-[0px_0px_16px_16px]">
                <div className="flex h-[60px] items-start justify-end w-full border-b shadow">
                  {[
                    { id: 1, name: "שיעור 1", active: true, icon: "/pills.svg" },
                    { id: 2, name: "שיעור 2", active: false, count: "2" },
                    { id: 3, name: "שיעור 3", active: false },
                    { id: 4, name: "שיעור 4", active: false }
                  ].map((tab, index) => (
                    <div
                      key={tab.id}
                      className={`inline-flex min-w-[130px] items-center justify-end gap-3 px-4 py-1.5 self-stretch
                        ${tab.active ? "bg-[#ffeae7] rounded-[0px_0px_16px_0px] border-[#f1472a]" : "bg-white border-[#eff1ff]"}
                        border border-solid`}
                    >
                      <div className="[font-family:'Secular_One',Helvetica] font-normal text-[#1d2939] text-base text-left tracking-[0] leading-8 whitespace-nowrap [direction:rtl]">
                        {tab.name}
                      </div>

                      {tab.icon ? (
                        <div className="relative w-6 h-6 bg-[#4659f7] rounded-xl overflow-hidden">
                          <div className="relative h-6 [background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]">
                            <img
                              className="absolute w-5 h-5 top-0.5 left-0.5"
                              alt="Pills"
                              src={tab.icon}
                            />
                          </div>
                        </div>
                      ) : (
                        tab.count && (
                          <Badge className="flex flex-col w-6 items-center justify-center p-1 bg-[#ffebe7] rounded-[100px]">
                            <span className="self-stretch mt-[-1.00px]  [font-family:'Montserrat',Helvetica] font-bold text-[#F25822] text-sm text-center tracking-[0] leading-4">
                              {tab.count}
                            </span>
                          </Badge>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    </>
  );
};
