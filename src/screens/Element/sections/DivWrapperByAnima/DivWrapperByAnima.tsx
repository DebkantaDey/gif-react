import { BellIcon, HomeIcon, SearchIcon } from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Badge } from "../../../../components/ui/badge";
import { Input } from "../../../../components/ui/input";

export const DivWrapperByAnima = (): JSX.Element => {
  // Navigation items data
  const navigationItems = [
    {
      name: "בית",
      icon: <HomeIcon className="w-5 h-5" />,
      alt: "Home",
    },
    {
      name: "משימות",
      icon: (
        <img
          className="w-[17.9px] h-[20.4px]"
          alt="Tasks"
          src="/group-1597885035.png"
        />
      ),
      alt: "Tasks",
    },
    {
      name: "שיעורים",
      icon: <img className="w-5 h-[21px]" alt="Lessons" src="/vector.svg" />,
      alt: "Lessons",
    },
    {
      name: "חנות מתנות",
      icon: (
        <img
          className="w-[18px] h-5"
          alt="Gift Shop"
          src="/group-1597885034.png"
        />
      ),
      alt: "Gift Shop",
    },
  ];

 

  return (
    <header className="flex flex-col w-full items-start">
    
      {/* Main navigation bar */}
      <nav className="h-[70px] flex items-end justify-between px-12 py-0 bg-[#4659f7] border-b border-[#d8ddff] w-full">
        {/* User profile section */}
        <div className="flex items-center gap-5 self-stretch">
          <div className="flex items-center gap-1 self-stretch">
            <div className="flex items-center gap-1 self-stretch">
              <Avatar className="w-12 h-12 rounded-full">
                <AvatarImage src="..//img.png" alt="User avatar" />
                <AvatarFallback>יעל</AvatarFallback>
              </Avatar>

              <div className="flex flex-col items-center justify-center gap-2 px-2.5 py-0 self-stretch">
                <div className="self-stretch font-normal text-white text-base text-left tracking-[0] leading-4 [direction:rtl] [font-family:'Secular_One',Helvetica]">
                  יעל
                </div>
                <div className="w-[55px] font-normal text-white text-sm text-left tracking-[0] leading-3 [direction:rtl]">
                  רמה 4
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Notification section */}
        <div className="flex justify-end gap-5 px-1 py-0 items-center self-stretch">
          <div className="flex gap-1 items-center self-stretch">
            <div className="relative w-10 h-10">
              <div className="relative h-[43px] top-[-3px]">
                <div className="flex w-10 h-10 items-center justify-center gap-2.5 absolute top-[3px] left-0 bg-white rounded-[100px]">
                  <BellIcon className="w-5 h-5" />
                </div>
                <Badge className="w-4 h-4 absolute top-0 left-[23px] bg-[#ed2f34] rounded-lg border-2 border-white p-0 min-w-0 min-h-0" />
              </div>
            </div>
          </div>
        </div>

        {/* Search section */}
        <div className="flex items-center justify-end gap-5 px-3 py-2 self-stretch">
          <div className="flex w-[400px] h-[42px] items-center justify-between px-3 py-2.5 bg-white rounded-[100px]">
            <SearchIcon className="w-5 h-5" />
            <Input
              className="border-0 shadow-none focus-visible:ring-0 text-neutral-500 text-sm text-center tracking-[-0.28px] [direction:rtl] font-medium bg-transparent"
              placeholder="חפש באפליקציה"
            />
          </div>
        </div>

        {/* Navigation links */}
        <div className="flex items-start justify-center gap-1 flex-1 self-stretch">
          {navigationItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2.5 px-4 py-2 self-stretch"
            >
              <div className="w-fit font-normal text-white text-base text-left tracking-[0] whitespace-nowrap [direction:rtl]">
                {item.name}
              </div>
              {item.icon}
            </div>
          ))}
          <div className="self-stretch w-[49px]" />
        </div>

        {/* Logo section */}
        <div className="flex flex-col items-end justify-center gap-1 px-0 py-1 self-stretch">
          <div className="flex flex-col w-[388px] items-end justify-center gap-2">
            <div className="relative w-[60.9px] h-[42.2px]">
              <img
                className="absolute w-[60px] h-[37px] top-[3px] left-0"
                alt="Logo"
                src="/group-5.png"
              />
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
