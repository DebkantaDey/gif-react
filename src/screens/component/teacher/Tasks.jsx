import React from 'react'
import { Card, CardContent } from '../../../components/ui/card';
import { Badge } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export default function Tasks() {

    const teacherTasks = [
        {
          title: "להשלים 20 מילים בעברית",
          successRate: "75% מהתלמידים הצליחו",
          timeToComplete: "זמן להשלמה: השבוע",
        },
        {
          title: "להשלים 20 מילים בעברית",
          successRate: "75% מהתלמידים הצליחו",
          timeToComplete: "זמן להשלמה: השבוע",
        },
        {
          title: "להשלים 20 מילים בעברית",
          successRate: "75% מהתלמידים הצליחו",
          timeToComplete: "זמן להשלמה: השבוע",
        },
        {
          title: "להשלים 20 מילים בעברית",
          successRate: "75% מהתלמידים הצליחו",
          timeToComplete: "זמן להשלמה: השבוע",
        },
        {
          title: "להשלים 20 מילים בעברית",
          successRate: "75% מהתלמידים הצליחו",
          timeToComplete: "זמן להשלמה: השבוע",
        },
        {
          title: "להשלים 20 מילים בעברית",
          successRate: "75% מהתלמידים הצליחו",
          timeToComplete: "זמן להשלמה: השבוע",
        },
      ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full p-4">
            {teacherTasks.map((task, index) => (
              <Card
                key={index}
                className="border border-solid border-[#c3c3c3] rounded-xl"
              >
                <CardContent className="flex flex-col items-end justify-center gap-3 p-4">
                  <div className="flex flex-col items-end gap-3 w-full">
                    <div className="flex flex-col items-start gap-1 w-full">
                      <div className="flex items-center justify-end gap-2 w-full">
                        <div className="w-full text-right [font-family:'Secular_One',Helvetica] font-normal text-[#1d1d1d] text-lg sm:text-xl lg:text-[23px] leading-tight">
                          {task.title}
                        </div>
                      </div>
                    </div>

                    <div className="text-right [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-xs sm:text-sm tracking-[0] whitespace-normal sm:whitespace-nowrap">
                      {task.successRate}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-end sm:items-center justify-between w-full gap-3">
                    <Badge
                      variant="outline"
                      className="h-auto p-2 sm:p-3 bg-[#ef4e281a] rounded-xl flex items-center gap-2 order-2 sm:order-1"
                    >
                      <img
                        className="w-3 h-3 sm:w-4 sm:h-4"
                        alt="Clock"
                        src="/clock-2.svg"
                      />
                      <span className="[font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-xs sm:text-sm whitespace-normal sm:whitespace-nowrap">
                        {task.timeToComplete}
                      </span>
                    </Badge>

                    <Button className="w-full sm:w-[100px] h-auto px-4 py-2 bg-[#4659f7] rounded-[100px] text-white order-1 sm:order-2">
                      <span className="[font-family:'Roboto',Helvetica] font-normal text-white text-xs tracking-[0] leading-4 whitespace-nowrap">
                        התחל
                      </span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
  )
}
