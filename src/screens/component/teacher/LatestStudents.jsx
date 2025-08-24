import React from 'react'
import { Button } from '../../../components/ui/button';
import { Avatar } from '@radix-ui/react-avatar';

export default function LatestStudents() {
    const latestStudents = [
        {
          name: "רומי בן ארי",
          level: "שלב 4",
          stars: 20,
          profileImage: "url(/img-19.svg)",
        },
        {
          name: "רומי בן ארי",
          level: "שלב 4",
          stars: 20,
          profileImage: "url(/img-19.svg)",
        },
        {
          name: "רומי בן ארי",
          level: "שלב 4",
          stars: 20,
          profileImage: "url(/img-19.svg)",
        },
      ];

    return (
        <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {latestStudents.map((student, index) => (
                    <div
                        key={index}
                        className="flex flex-col sm:flex-row items-center sm:items-end justify-between p-3 bg-white rounded-xl shadow-sm"
                    >
                        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 w-full sm:w-auto">
                            <Avatar className="w-16 h-16 sm:w-[84px] sm:h-[84px] rounded-full mb-3 sm:mb-0">
                                <div 
                                    className="relative w-full h-full bg-cover bg-center rounded-full"
                                    style={{ backgroundImage: student.profileImage }}
                                />
                            </Avatar>

                            <div className="flex flex-col items-center sm:items-end gap-2 text-center sm:text-right">
                                <h3 className="font-normal text-lg sm:text-xl leading-6 sm:leading-7 tracking-[-0.28px] [direction:rtl]">
                                    {student.name}
                                </h3>

                                <div className="flex items-center gap-2 px-3 py-1.5 sm:py-2 bg-gray-50 rounded-full">
                                    <div className="flex items-center gap-1">
                                        <img
                                            className="w-5 h-5 sm:w-6 sm:h-6"
                                            alt="Star"
                                            src="/star.svg"
                                        />
                                        <span className="font-medium text-[#010527] text-xs">
                                            {student.stars}
                                        </span>
                                    </div>

                                    <span className="font-normal text-[#010527] text-sm sm:text-base leading-5 sm:leading-6 [direction:rtl]">
                                        {student.level}
                                    </span>

                                    <img
                                        className="w-5 h-5 sm:w-6 sm:h-6"
                                        alt="Cup"
                                        src="/cup.svg"
                                    />
                                </div>
                            </div>
                        </div>

                        <Button className="mt-4 sm:mt-0 w-full sm:w-auto items-center gap-2.5 px-3 py-1 bg-[#4659f7] rounded-full hover:bg-[#3447e5] transition-colors">
                            <span className="font-semibold text-white text-sm leading-6 [direction:rtl]">
                                צפה בפרופיל
                            </span>
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    )
}
