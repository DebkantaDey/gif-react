import React, { useState } from 'react'
import { Card, CardContent } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { Badge } from 'lucide-react';
import { Avatar } from '@radix-ui/react-avatar';
import { Check, X } from 'lucide-react';

export default function LessonRequest() {
    const [actionStates, setActionStates] = useState({});

    const lessonRequests = [
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-2.png",  // Changed from backgroundImage to image
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-1.png",
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-2.png",
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-8.png",
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-4.png",
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-6.png",
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-6.png",
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-7.png",
        },
        {
          subject: "מתמטיקה",
          studentName: "רומי בן ארי",
          rating: 4.4,
          duration: "45 דקות",
          time: "09:00 בבוקר",
          image: "/img-8.png",
        },
      ];

      const handleApprove = (index) => {
        setActionStates(prev => ({
          ...prev,
          [index]: { approved: true, loading: true }
        }));
        
        // Simulate API call
        setTimeout(() => {
          setActionStates(prev => ({
            ...prev,
            [index]: { approved: true, loading: false }
          }));
        }, 1000);
      };

      const handleReject = (index) => {
        setActionStates(prev => ({
          ...prev,
          [index]: { rejected: true, loading: true }
        }));
        
        // Simulate API call
        setTimeout(() => {
          setActionStates(prev => ({
            ...prev,
            [index]: { rejected: true, loading: false }
          }));
        }, 1000);
      };

  return (
    <div className="items-start self-stretch w-full flex-[0_0_auto] flex relative mb-2">
    <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-2 relative  grow rounded-2xl">
        {lessonRequests.map((request, index) => (
          <Card
            key={index}
            className="flex items-start gap-3 p-2 relative flex-1 grow bg-white rounded-2xl border border-solid border-[#e1e1e1]"
          >
            <CardContent className="flex flex-col items-start gap-4 px-0 py-2 relative flex-1 grow p-0">
              <div className="flex-col items-end justify-center gap-2 flex-[0_0_auto] flex relative self-stretch w-full">
                <div className="flex items-start gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <h3 className="relative flex-1 mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-xl tracking-[-0.28px] leading-6 [direction:rtl]">
                    {request.subject}
                  </h3>
                </div>

                <div className="flex flex-col items-end justify-center gap-1 relative self-stretch w-full flex-[0_0_auto]">
                  <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                    מבוקש על ידי
                  </span>

                  <div className="flex items-center justify-end gap-2 relative self-stretch w-full flex-[0_0_auto]">
                    <div className="inline-flex items-center relative flex-[0_0_auto]">
                      <div className="flex w-4 h-4 justify-center gap-[2.78px] rounded-[27.78px] overflow-hidden items-center relative">
                        <img
                          className="relative w-3 h-3"
                          alt="Star"
                          src="/star.svg"
                        />
                      </div>

                      <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs tracking-[0] leading-5 whitespace-nowrap">
                        {request.rating}
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                      <span className="relative w-fit [font-family:'Inter',Helvetica] font-normal text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                        {request.studentName}
                      </span>

                      <Avatar className="w-6 h-6 rounded-[41.67px]">
                        <div className="relative flex-1 self-stretch grow bg-[url(/img-10.svg)] bg-cover bg-[50%_50%]" />
                      </Avatar>
                    </div>
                  </div>
                </div>
              </div>

              <div className="items-center justify-between flex-[0_0_auto] flex relative self-stretch w-full">
                <div className="inline-flex items-center gap-2 relative flex-[0_0_auto]">
                  <Button 
                    onClick={() => handleApprove(index)}
                    disabled={actionStates[index]?.loading}
                    className={`w-[72px] h-7 justify-center items-center gap-1 px-3 py-1 relative rounded-[100px]
                      ${actionStates[index]?.approved 
                        ? 'bg-green-500 cursor-default' 
                        : 'bg-[#4659f7] hover:opacity-90'}`}
                  >
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-white text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl] flex items-center">
                      {actionStates[index]?.approved ? <Check size={16} /> : 'אישור'}
                    </span>
                  </Button>

                  <Button
                    onClick={() => handleReject(index)}
                    disabled={actionStates[index]?.loading}
                    variant="outline"
                    className={`w-[72px] h-7 justify-center border border-solid items-center gap-1 px-3 py-1 relative rounded-[100px]
                      ${actionStates[index]?.rejected 
                        ? 'bg-red-100 border-red-200 cursor-default' 
                        : 'border-[#ea0037] text-[#ea0037] hover:bg-red-50'}`}
                  >
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl] flex items-center">
                      {actionStates[index]?.rejected ? <X size={16} /> : 'דחה'}
                    </span>
                  </Button>
                </div>

                <div className="inline-flex items-center gap-1 relative flex-[0_0_auto]">
                  <Badge className="bg-amber-50 border border-solid border-white text-[#010527]">
                    <div className="gap-2.5 inline-flex items-center relative self-stretch flex-[0_0_auto]">
                      <img
                        className="relative w-3.5 h-3.5 mr-1"
                        alt="Clock"
                        src="/clock.svg"
                      />
                    </div>
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                      {request.duration}
                    </span>
                  </Badge>

                  <Badge className="bg-amber-50 border border-solid border-white text-[#010527]">
                    <div className="gap-2.5 inline-flex items-center relative self-stretch flex-[0_0_auto]">
                      <img
                        className="relative w-3.5 h-3.5 mr-1"
                        alt="Clock"
                        src="/clock.svg"
                      />
                    </div>
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-xs text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                      {request.time}
                    </span>
                  </Badge>
                </div>
              </div>
            </CardContent>

            {/* <div
              className="relative self-stretch w-[180px] h-full rounded-[7px]"
              style={{
                background: request.backgroundImage + " 50% 50% / cover",
              }}

                   
            /> */}

            <img className="relative self-stretch w-[100px] md:w-[170px]  h-full rounded-[7px]" src={request.image} alt="" />
          </Card>
        ))}
      </div>
    </div>
  )
}
