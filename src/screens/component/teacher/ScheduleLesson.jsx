import React, { useState } from 'react';
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Progress } from '../../../components/ui/progress';

export default function ScheduleLesson() {
  const [isRescheduleOpen, setIsRescheduleOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');

  const scheduleLessons = [
    {
      date: "5 באוקטובר 2024",
      studentName: "רומי",
      lessonTitle: "יסודות כפל",
      progress: 59,
      initial: "מ '",
    },
    {
      date: "5 באוקטובר 2024",
      studentName: "רומי",
      lessonTitle: "יסודות כפל",
      progress: 59,
      initial: "מ '",
    },
    {
      date: "5 באוקטובר 2024",
      studentName: "רומי",
      lessonTitle: "יסודות כפל",
      progress: 59,
      initial: "מ '",
    },
  ];

  const Modal = ({ isOpen, onClose, children, title }) => {
    if (!isOpen) return null;

    return (
      <div 
        className="md:fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="bg-white rounded-lg w-[425px] max-w-full animate-in fade-in duration-200">
          <div className="flex justify-between items-center p-4 border-b">
            <button 
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <span className="text-gray-500">✕</span>
            </button>
            <h2 className="text-lg font-semibold text-right">{title}</h2>
          </div>
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3  items-start gap-2.5 self-stretch w-full relative">
      {scheduleLessons.map((lesson, index) => (
        <Card key={index} className="flex-1  border-[#d9d9d9] rounded-xl">
          <CardContent className="p-3">
            <div className="flex items-start justify-end gap-3 relative flex-1 self-stretch w-full h-full">
              <div className="inline-flex flex-col items-start justify-between relative self-stretch flex-[0_0_auto]">
                <div className="inline-flex items-start gap-2.5 relative flex-[0_0_auto]">
                  <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-sm text-left tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                    {lesson.date}
                  </span>
                </div>

                <div className="inline-flex items-start gap-2 relative flex-[0_0_auto]">
                  <Button
                    variant="outline"
                    className="h-8 px-3 py-1 text-[#4659f7] border-[#4659f7] rounded-[80px] [direction:rtl]"
                    onClick={() => {
                      setSelectedLesson(lesson);
                      setIsRescheduleOpen(true);
                    }}
                  >
                    קבע מחדש
                  </Button>
                  <Button
                    className="h-8 px-3 py-1 bg-[#4659f7] text-white rounded-[84px] [direction:rtl]"
                    onClick={() => {
                      setSelectedLesson(lesson);
                      setIsJoinOpen(true);
                    }}
                  >
                    הצטרף עכשיו
                  </Button>
                </div>
              </div>

              <div className="flex flex-col items-end justify-center gap-3 relative flex-1 self-stretch grow">
                <div className="flex flex-col items-end gap-1 relative self-stretch w-full flex-[0_0_auto]">
                  <span className="relative self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-sm tracking-[0] leading-[14px] [direction:rtl]">
                    שם התלמיד: {lesson.studentName}
                  </span>

                  <span className="relative self-stretch [font-family:'Inter',Helvetica] font-medium text-[#010527] text-base tracking-[0] leading-6 [direction:rtl]">
                    {lesson.lessonTitle}
                  </span>
                </div>

                <div className="items-start gap-2.5 self-stretch w-full flex-[0_0_auto] flex relative">
                  <div className="inline-flex items-center gap-2 flex-[0_0_auto] relative self-stretch">
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-normal text-[#010527] text-xs tracking-[0] leading-4 whitespace-nowrap">
                      {lesson.progress}%
                    </span>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-2.5 relative flex-1 self-stretch grow">
                    <div className="flex-col items-start justify-center gap-2.5 flex-1 grow flex relative self-stretch w-full">
                      <div className="bg-[#4e43f51a] rounded-[100px] w-full h-2 overflow-hidden">
                        <Progress
                          value={lesson.progress}
                          className="h-2 rounded-[100px] [background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-[84px] items-center justify-center gap-2.5 p-2 relative self-stretch bg-[#4659f7] rounded-xl">
                <span className="relative w-fit [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-2xl text-left tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                  {lesson.initial}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Reschedule Modal */}
      <Modal 
        isOpen={isRescheduleOpen} 
        onClose={() => setIsRescheduleOpen(false)}
        title="קביעת שיעור חדש"
      >
        <div className="space-y-6">
          {selectedLesson && (
            <div className="space-y-6">
              <div className="text-right space-y-2">
                <h3 className="font-semibold">{selectedLesson.studentName} עם תלמיד</h3>
                <p className="text-gray-500 text-sm">נושא: {selectedLesson.lessonTitle}</p>
              </div>
              
              <div className="space-y-3">
                <label className="block text-right text-sm font-medium text-gray-700">
                  בחר תאריך ושעה חדשים
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-right"
                  dir="rtl"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              <Button 
                className="w-full bg-[#4659f7] h-10"
                onClick={() => setIsRescheduleOpen(false)}
              >
                אישור תאריך חדש
              </Button>
            </div>
          )}
        </div>
      </Modal>

      {/* Join Modal */}
      <Modal 
        isOpen={isJoinOpen} 
        onClose={() => setIsJoinOpen(false)}
        title="הצטרפות לשיעור"
      >
        <div className="space-y-6">
          {selectedLesson && (
            <div className="space-y-6">
              <div className="text-right space-y-2">
                <h3 className="font-semibold">התחברות לשיעור עם {selectedLesson.studentName}</h3>
                <p className="text-gray-500 text-sm">{selectedLesson.lessonTitle}</p>
                <p className="text-gray-500 text-sm">תאריך: {selectedLesson.date}</p>
              </div>
              <div className="space-y-3">
                <Button 
                  className="w-full bg-[#4659f7] h-10"
                  onClick={() => setIsJoinOpen(false)}
                >
                  התחל שיעור
                </Button>
                <Button 
                  variant="outline"
                  className="w-full h-10"
                  onClick={() => setIsJoinOpen(false)}
                >
                  בדיקת מערכת
                </Button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
