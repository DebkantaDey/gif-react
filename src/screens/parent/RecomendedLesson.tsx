import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { ClockIcon } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "קריאה והגיה למתקדמים",
    originalPrice: "ש״ח200",
    currentPrice: "ש״ח120",
    teacherName: "אבשלום קור",
    teacherImage: "/img-7.png",
    rating: "4.4",
    duration: "45 דקות",
    startTime: "09:00 בבוקר",
    courseImage: "/img-6.png",
  },
  {
    id: 2,
    title: "קריאה והגיה למתקדמים",
    originalPrice: "ש״ח200",
    currentPrice: "ש״ח120",
    teacherName: "אבשלום קור",
    teacherImage: "/img-7.png",
    rating: "4.4",
    duration: "45 דקות",
    startTime: "09:00 בבוקר",
    courseImage: "/img-6.png",
  },
  {
    id: 3,
    title: "קריאה והגיה למתקדמים",
    originalPrice: "ש״ח200",
    currentPrice: "ש״ח120",
    teacherName: "אבשלום קור",
    teacherImage: "/img-7.png",
    rating: "4.4",
    duration: "45 דקות",
    startTime: "09:00 בבוקר",
    courseImage: "/img-6.png",
  },
];

export default function RecomendedLesson(): JSX.Element {
  return (
    <section className="min-h-screen bg-white py-4 md:py-6 lg:py-8">
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="order-2 sm:order-1">
            <span className="text-[#b4b4b4] text-sm md:text-base cursor-pointer hover:text-[#1d1d1d] transition-colors [direction:rtl]">
              ראה הכל
            </span>
          </div>

          <div className="order-1 sm:order-2">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-normal text-[#1d1d1d] [direction:rtl]">
              שיעורים מומלצים לילד
            </h2>
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="flex-1 rounded-2xl border-[#e1e1e1] hover:shadow-lg transition-shadow"
            >
              <CardContent className="flex flex-col md:flex-row p-3 md:p-4 gap-4">
                {/* Course Image */}
                <div
                  className="w-full md:w-[180px] h-[200px] md:h-auto rounded-lg overflow-hidden relative"
                  style={{
                    backgroundImage: `url(${course.courseImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img className="w-8 h-8 md:w-6 md:h-6" alt="Gallery" src="/gallery.svg" />
                  </div>
                </div>

                {/* Course Details */}
                <div className="flex flex-col gap-4 flex-1">
                  {/* Title and Price */}
                  <div className="flex flex-col-reverse md:flex-row items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[#cacaca] text-sm line-through [direction:rtl]">
                        {course.originalPrice}
                      </span>
                      <span className="text-[#1d1d1d] text-lg md:text-xl [direction:rtl]">
                        {course.currentPrice}
                      </span>
                    </div>
                    <h3 className="text-base md:text-lg text-[#1d1d1d] [direction:rtl]">
                      {course.title}
                    </h3>
                  </div>

                  {/* Teacher Info */}
                  <div className="flex flex-col gap-3">
                    <div className="flex justify-end items-center gap-2">
                      <span className="text-xs md:text-sm text-[#1d1d1d] [direction:rtl]">
                        שם המורה: {course.teacherName}
                      </span>
                      <div className="w-3.5 h-3.5 relative">
                        <div className="absolute w-[13px] h-[13px] top-px left-px">
                          <img
                            className="absolute w-[5px] h-2 top-0 left-2"
                            alt="Group"
                            src="/group-2.png"
                          />
                          <img
                            className="absolute w-[5px] h-2 top-0 left-0"
                            alt="Group"
                            src="/group-3.png"
                          />
                          <img
                            className="absolute w-1.5 h-2 top-1 left-1"
                            alt="Group"
                            src="/group-4.png"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Rating and Teacher Avatar */}
                    <div className="flex justify-end items-center gap-3">
                      <div className="flex items-center gap-1">
                        <span className="text-xs md:text-sm">{course.rating}</span>
                        <img className="w-4 h-4" alt="Star" src="/star.svg" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs md:text-sm [direction:rtl]">
                          {course.teacherName}
                        </span>
                        <Avatar className="w-6 h-6 md:w-8 md:h-8">
                          <AvatarImage src={course.teacherImage} alt={course.teacherName} />
                          <AvatarFallback>{course.teacherName.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                  </div>

                  {/* Time Badges */}
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <Badge
                      variant="outline"
                      className="bg-amber-50 rounded-full px-3 py-1.5 flex items-center gap-1"
                    >
                      <span className="text-xs md:text-sm text-[#1d1d1d] [direction:rtl]">
                        {course.duration}
                      </span>
                      <ClockIcon className="w-3.5 h-3.5" />
                    </Badge>
                    <Badge
                      variant="outline"
                      className="bg-amber-50 rounded-full px-3 py-1.5 flex items-center gap-1"
                    >
                      <span className="text-xs md:text-sm text-[#1d1d1d] [direction:rtl]">
                        {course.startTime}
                      </span>
                      <div className="bg-[url(/clock.png)] bg-[100%_100%] w-3.5 h-3.5" />
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
