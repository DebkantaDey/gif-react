import React from 'react'
import { Card, CardContent } from '../../../components/ui/card';
import { Progress} from '../../../components/ui/progress';
import { Badge } from 'lucide-react';

export default function WeeklyChallenges() {
    const weeklyChallenges = [
        {
          title: "סיפור חנוכה חלק א׳",
          progress: 59,
          date: "5.5.25",
          completed: false,
        },
        {
          title: "סיפור חנוכה חלק א׳",
          progress: 59,
          date: "5.5.25",
          completed: false,
        },
        {
          title: "סיפור חנוכה חלק א׳",
          progress: 100,
          date: "5.5.25",
          completed: true,
          stars: 25,
        },
      ];

    return (
        <div className="w-full p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {weeklyChallenges.map((challenge, index) => (
                    <Card
                        key={index}
                        className="border border-solid border-[#c3c3c3] rounded-xl"
                    >
                        <CardContent className="flex flex-col items-end justify-center gap-4 p-4">
                            <div className="flex flex-col items-end gap-4 w-full">
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex flex-row-reverse items-center gap-3 flex-wrap">
                                        <div className="flex flex-col w-10 h-10 sm:w-12 sm:h-12 items-center justify-center p-2 bg-[#4659f7] rounded-xl shrink-0">
                                            <div className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-xl sm:text-2xl leading-6">
                                                M
                                            </div>
                                        </div>
                                        <div className="[font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-lg sm:text-[23px] leading-6 text-right">
                                            {challenge.title}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-4 w-full">
                                <div className="flex items-center gap-2.5 w-full px-2">
                                    <div className="[font-family:'Roboto',Helvetica] font-normal text-[#1d1d1d] text-sm sm:text-base">
                                        {challenge.progress}%
                                    </div>
                                    <div className="flex-1 rotate-180">
                                        <div className="w-full bg-[#4e43f51a] rounded-[100px] overflow-hidden">
                                            <Progress
                                                value={challenge.progress}
                                                className="h-2 rounded-[100px] [background:linear-gradient(90deg,rgba(242,88,34,1)_0%,rgba(235,25,62,1)_100%)]"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <Badge
                                    variant="outline"
                                    className="h-auto py-2 px-3 bg-[#ef4e281a] rounded-xl flex items-center gap-2 w-full sm:w-auto"
                                >
                                    <img
                                        className="w-4 h-4"
                                        alt="Clock"
                                        src="/clock-2.svg"
                                    />
                                    <span className="[font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-xs sm:text-sm whitespace-normal sm:whitespace-nowrap text-right">
                                        בוצע בתאריך {challenge.date}
                                    </span>
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}