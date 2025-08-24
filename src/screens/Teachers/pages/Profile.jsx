import { Edit3Icon, Share2Icon, StarIcon } from "lucide-react";
import React from "react";
import { Avatar } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Select, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { Textarea } from "../../components/ui/textarea";

export const Profile = () => {
  // Navigation items data
  const navItems = [
    { name: "בית", icon: null, active: true },
    { name: "השיעור שלי", icon: "/layer-1-6.svg" },
    { name: "הכנסות", icon: "/layer-1-1.svg" },
    { name: "הפרופיל שלי", icon: "/layer-1-7.svg" },
    { name: "תמיכה", icon: "/layer-1-5.svg" },
  ];

  // Profile tabs data
  const profileTabs = [
    { name: "הגדרת חשבון", icon: "/layer-1-4.svg", active: true },
    { name: "פרטי בנק", icon: "/layer-1-3.svg" },
    { name: "ביקורות", icon: "/layer-1.svg" },
    { name: "עדכן סרטון מבוא", icon: "/layer-1-2.svg" },
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#f6f7ff] overflow-x-hidden">
      {/* Browser toolbar - Hide on mobile */}
      <div className="hidden lg:fixed lg:w-full lg:h-[52px] lg:top-0 lg:left-2.5 lg:bg-white lg:shadow-[0px_0.5px_0px_#00000026,inset_0px_-0.5px_0px_#0000000d]">
        <div className="inline-flex items-center gap-2 absolute top-3 left-[1752px]">
          <img
            className="relative w-[33px] h-7"
            alt="Core safari big sur"
            src="/core---safari--big-sur----toolbar---toolbar-item-4.svg"
          />
          <img
            className="relative w-[33px] h-7"
            alt="Core safari big sur"
            src="/core---safari--big-sur----toolbar---toolbar-item-7.svg"
          />
          <img
            className="relative w-[33px] h-7"
            alt="Core safari big sur"
            src="/core---safari--big-sur----toolbar---toolbar-item-2.svg"
          />
          <img
            className="relative w-[33px] h-7"
            alt="Core safari big sur"
            src="/core---safari--big-sur----toolbar---toolbar-item-5.svg"
          />
        </div>

        <div className="inline-flex items-center absolute top-3 left-[134px]">
          <img
            className="relative w-[33px] h-7"
            alt="Core safari big sur"
            src="/core---safari--big-sur----toolbar---toolbar-item-3.svg"
          />
          <img
            className="relative w-[33px] h-7"
            alt="Core safari big sur"
            src="/core---safari--big-sur----toolbar---toolbar-item-1.svg"
          />
        </div>

        <img
          className="top-3 left-[92px] absolute w-[33px] h-7"
          alt="Core safari big sur"
          src="/core---safari--big-sur----toolbar---toolbar-item-6.svg"
        />

        <img
          className="absolute w-[52px] h-3 top-5 left-[21px]"
          alt="Core traffic lights"
          src="/core---traffic-lights--big-sur-.svg"
        />

        <div className="absolute w-[900px] h-7 top-3 left-[510px]">
          <img
            className="top-0 left-0 absolute w-[33px] h-7"
            alt="Core safari big sur"
            src="/core---safari--big-sur----toolbar---toolbar-item.svg"
          />

          <div className="absolute w-[816px] h-7 top-0 left-[42px] bg-[#0000000d] rounded-md">
            <div className="inline-flex items-center gap-1.5 absolute top-1.5 left-[339px]">
              <img
                className="relative w-[7.83px] h-[11.43px]"
                alt="Lock"
                src="/lock-1.svg"
              />
              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#4c4c4c] text-[13px] tracking-[-0.05px] leading-[normal]">
                www.growisfun.com
              </div>
            </div>

            <img
              className="absolute w-2.5 h-[13px] top-2 left-[799px]"
              alt="Lock"
              src="/lock.svg"
            />
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="flex w-full h-[60px] items-center justify-between px-4 lg:px-12 py-0 bg-[#4659f7]">
        {/* User profile section */}
        <div className="flex items-center gap-3 lg:gap-5">
          <div className="flex items-center gap-1">
            <div className="flex-col items-end justify-center hidden lg:flex gap-2 px-2.5">
              <div className="font-normal text-white text-base">
                {userDetails?.name}
              </div>
              <div className="text-white text-sm">רמה 4</div>
            </div>
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full overflow-hidden">
              <img
                src="/profile-pic.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Navigation items - Hide on mobile */}
        <div className="hidden lg:flex items-start justify-center gap-1 flex-1">
          {navItems.map((item, index) => (
            <div
              key={index}
              className={`inline-flex items-center gap-2.5 px-4 py-2 relative self-stretch ${
                item.active ? "border-b border-white" : ""
              }`}
            >
              {item.icon && (
                <div
                  className="relative w-[27px] h-6 bg-[url(${item.icon})] bg-[100%_100%]"
                  alt=""
                />
              )}
              <div className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-white text-base text-left tracking-[0] leading-[normal] whitespace-nowrap [direction:rtl]">
                {item.name}
              </div>
            </div>
          ))}
          <div className="relative self-stretch w-[49px]" />
        </div>
      </div>

      {/* Main content area */}
      <div className="w-full px-4 lg:px-12 pt-4 lg:pt-[52px]">
        {/* Profile card */}
        <Card className="w-full rounded-lg lg:rounded-[20px] border-none">
          <CardContent className="p-4 lg:p-5">
            {/* Profile header */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-6">
              {/* Avatar */}
              <Avatar className="w-20 h-20 lg:w-[95px] lg:h-[95px] rounded-full">
                <img
                  src="/profile-pic.png"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </Avatar>

              {/* Profile info */}
              <div className="flex flex-col items-center lg:items-start gap-2 text-center lg:text-right">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl lg:text-[32px] font-bold">
                    יעל בן ארי
                  </h1>
                  <img
                    src="/verified-icon.svg"
                    alt=""
                    className="w-6 h-6 lg:w-[30px] lg:h-[30px]"
                  />
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((_, index) => (
                    <StarIcon
                      key={index}
                      className="w-5 h-5 lg:w-6 lg:h-6 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 mt-4 lg:mt-6">
              <Button className="w-full lg:w-[168px] flex items-center justify-center gap-2 py-2.5 bg-[#4659f7] rounded-full">
                <Share2Icon className="w-5 h-5 lg:w-6 lg:h-6" />
                <span>שתף פרופיל</span>
              </Button>
              <Button
                variant="outline"
                className="w-full lg:w-[168px] flex items-center justify-center gap-2 py-2.5 border-[#4659f7] text-[#4659f7] rounded-full"
              >
                <Edit3Icon className="w-5 h-5 lg:w-6 lg:h-6" />
                <span>ערוך זמינות</span>
              </Button>
            </div>

            {/* Form fields */}
            <div className="mt-6 lg:mt-8 space-y-4 lg:space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm">שם פרטי</label>
                  <Input className="w-full" placeholder="שם פרטי" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm">שם משפחה</label>
                  <Input className="w-full" placeholder="שם משפחה" />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm">מספר טלפון</label>
                  <Input className="w-full" defaultValue="0525556677" />
                </div>
                <div className="space-y-1">
                  <label className="text-sm">אזור זמן</label>
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="ירושלים, ישראל" />
                    </SelectTrigger>
                  </Select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm">קצת עליי</label>
                <Textarea
                  className="w-full h-[120px] lg:h-[193px]"
                  placeholder="כתוב כאן"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
