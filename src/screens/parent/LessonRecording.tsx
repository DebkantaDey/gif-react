import { ChevronDownIcon, CalendarIcon, ClockIcon } from 'lucide-react'
import React from 'react'
import { Button } from '../../components/ui/button'
import { Card, CardContent } from '../../components/ui/card'
import { Badge } from '../../components/ui/badge'


export default function LessonRecording(): JSX.Element {
    const lessonCards = Array(15).fill({
        title: "קריאה והגיה למתקדמים",
        teacher: "אבשלום קור",
        duration: "45 דקות",
        time: "09:00 בבוקר",
        thumbnail: "..//img-16.png",
      });

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        {/* Title */}
        <h2 className="order-1 md:order-2 text-xl md:text-2xl font-medium text-[#1d1d1d] [direction:rtl]">
          שיעור מוקלט
        </h2>

        {/* Filter buttons */}
        <div className="order-2 md:order-1 flex justify-between items-center md:gap-2.5 w-full md:w-auto">
          <span className="text-sm font-medium text-[#1d1d1d] [direction:rtl]">
            מיין לפי
          </span>

          <Button
            variant="outline"
            className="min-w-[120px] h-[38px] rounded-[40px] border border-[#4659f7]"
          >
            <div className="flex items-center justify-center gap-1 text-[#4659f7] text-sm [direction:rtl] flex-row-reverse">
              נושאים
              <ChevronDownIcon className="w-5 h-5" />
            </div>
          </Button>

          <Button
            variant="outline"
            className="min-w-[120px] h-[38px] rounded-[1000px] border border-[#4659f7]"
          >
            <div className="flex items-center gap-1">
              <CalendarIcon className="w-3.5 h-3.5 text-[#4659f7]" />
              <span className="font-medium text-[#4659f7] text-xs [direction:rtl]">
                תאריך
              </span>
            </div>
          </Button>
        </div>
      </div>

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {lessonCards.map((lesson, index) => (
          <Card
            key={index}
            className="flex flex-col bg-white rounded-2xl border border-[#e1e1e1] hover:shadow-lg transition-shadow"
          >
            <CardContent className="p-3">
              {/* Thumbnail */}
              <div
                className="w-full aspect-video rounded-lg bg-cover bg-center mb-3"
                style={{ backgroundImage: `url(${lesson.thumbnail})` }}
              />

              {/* Content */}
              <div className="flex flex-col gap-3">
                {/* Title and Teacher */}
                <div className="space-y-2">
                  <h3 className="font-normal text-[#1d1d1d] text-base leading-6 [direction:rtl]">
                    {lesson.title}
                  </h3>

                  <div className="flex items-center justify-end gap-1">
                    <span className="text-xs text-[#1d1d1d] [direction:rtl]">
                      שם המורה: {lesson.teacher}
                    </span>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap items-center justify-end gap-2">
                  <Badge className="bg-amber-50 text-xs px-3 py-1 rounded-full border-white">
                    <ClockIcon className="w-3.5 h-3.5 ml-1" />
                    <span className="text-[#010527]">
                      {lesson.duration}
                    </span>
                  </Badge>

                  <Badge className="bg-amber-50 text-xs px-3 py-1 rounded-full border-white">
                    <ClockIcon className="w-3.5 h-3.5 ml-1" />
                    <span className="text-[#010527]">
                      {lesson.time}
                    </span>
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
