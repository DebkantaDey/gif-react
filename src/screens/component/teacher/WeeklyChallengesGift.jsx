import React from 'react'
import { Card, CardContent } from '../../../components/ui/card';
import { Progress } from '../../../components/ui/progress';

export default function WeeklyChallengesGift() {

    const gifts = [
        {
          id: 1,
          title: "סוני פלייסטיישן 5",
          stars: "36/1000 כוכבים",
          image: "/frame-2147223236.svg",
        },
        {
          id: 2,
          title: "כרטיס לפסטיגל",
          stars: "36/1000 כוכבים",
          image: "/frame-2147223236.svg",
        },
        {
          id: 3,
          title: "לישון אצל חבר",
          stars: "36/1000 כוכבים",
          image: "/frame-2147223236.svg",
        },
      ];
    
      const challenges = Array(9).fill({
        points: 25,
        title: "אתגר שבועי",
        description: "השלם 20 משפטים ב-48 שעות",
        progress: 59,
        remaining: "נשארו עוד 20 משפטים",
      });
  return (
    <div className="p-4">
      {[0, 1, 2].map((rowIndex) => (
        <div
          key={`row-${rowIndex}`}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4"
        >
          {challenges
            .slice(rowIndex * 3, rowIndex * 3 + 3)
            .map((challenge, index) => (
              <Card
                key={`challenge-${rowIndex}-${index}`}
                className="border border-[#c3c3c3] rounded-xl hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-4 sm:p-5 flex flex-col gap-4 sm:gap-5">
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <div className="text-xl sm:text-2xl font-medium text-[#010527]">
                        {challenge.points}
                      </div>
                      <img
                        className="w-5 h-5 sm:w-[22px] sm:h-[22px]"
                        alt="Star"
                        src="/star.svg"
                      />
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-[#010527] [direction:rtl]">
                      {challenge.title}
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-[#010527] [direction:rtl] line-clamp-2">
                    {challenge.description}
                  </div>

                  <div className="w-full">
                    <Progress 
                      value={challenge.progress} 
                      className="h-2 sm:h-2.5"
                    />
                  </div>

                  <div className="text-xs sm:text-sm text-[#6d6d6d] [direction:rtl]">
                    {challenge.remaining}
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      ))}
    </div>
  )
}
