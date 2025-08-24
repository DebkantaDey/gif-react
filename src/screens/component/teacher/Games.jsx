import React from 'react'
import { Card } from '../../../components/ui/card';
import { Badge } from 'lucide-react';

export default function Games() {
    const friendsGames = [
        {
          title: "הגיה מהירה",
          duration: "5 דק׳",
          image: "/unsplash-mq2xybhimkm-5.png",
        },
        {
          title: "הגיה מהירה",
          duration: "5 דק׳",
          image: "/unsplash-mq2xybhimkm-5.png",
        },
        {
          title: "הגיה מהירה",
          duration: "5 דק׳",
          image: "/unsplash-mq2xybhimkm-5.png",
        },
        {
          title: "הגיה מהירה",
          duration: "5 דק׳",
          image: "/unsplash-mq2xybhimkm-5.png",
        },
        {
          title: "הגיה מהירה",
          duration: "5 דק׳",
          image: "/unsplash-mq2xybhimkm-5.png",
        },
        {
          title: "הגיה מהירה",
          duration: "5 דק׳",
          image: "/unsplash-mq2xybhimkm-5.png",
        },
      ];
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2 sm:gap-3 w-full">
            {friendsGames.map((game, index) => (
                <Card
                    key={index}
                    className="flex flex-col items-end justify-center gap-2 sm:gap-3 p-2 sm:p-3 border border-solid border-[#e1e1e1] rounded-lg sm:rounded-xl"
                >
                    <div className="flex flex-col h-[120px] sm:h-[140px] md:h-[168px] w-full">
                        <div className="flex flex-col w-full h-full">
                            <img
                                className="w-full h-full object-cover rounded-lg"
                                alt="Game thumbnail"
                                src={game.image}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 sm:gap-2.5 pt-0 pb-2 sm:pb-3 px-0 w-full">
                        <div className="flex flex-col items-start w-full">
                            <div className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#1d1d1d] text-sm sm:text-base tracking-[0] leading-5 sm:leading-6 [direction:rtl]">
                                {game.title}
                            </div>
                        </div>

                        <Badge
                            variant="outline"
                            className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-[100px] border border-solid border-[#d1d1d1]"
                        >
                            <span className="w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#010527] text-[10px] sm:text-xs text-left tracking-[0] leading-4 sm:leading-5 whitespace-nowrap [direction:rtl]">
                                {game.duration}
                            </span>
                            <div className="inline-flex items-center gap-1.5 sm:gap-2.5 self-stretch">
                                <img
                                    className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                                    alt="Clock"
                                    src="/clock.svg"
                                />
                            </div>
                        </Badge>
                    </div>
                </Card>
            ))}
        </div>
    )
}
