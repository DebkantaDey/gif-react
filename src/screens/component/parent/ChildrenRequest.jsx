import React from 'react'
import { Card, CardContent } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'

export default function ChildrenRequest() {

    const requestCards = Array(10).fill({
        date: "5.5.25",
        subject: "מתמטיקה",
        description: "רומי רוצה לפדות 50 כוכבים תמורת כרטיס לפסטיגל",
        icon: "M",
    });
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
            {requestCards.map((card, index) => (
                <Card
                    key={index}
                    className="flex flex-col h-auto md:h-[132px] items-center justify-center gap-2 p-4 bg-white rounded-xl border border-solid border-[#d9d9d9]"
                >
                    <CardContent className="p-0 md:flex justify-between w-full">
                        <div className="flex flex-col items-end justify-around gap-2.5 self-stretch">
                            <div className="flex flex-col items-end justify-between flex-1">
                                <span className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-sm tracking-[0] leading-6">
                                    {card.date}
                                </span>

                                <div className="flex items-start gap-2">
                                    <Button className="flex items-center gap-2.5 px-[25px] py-1 bg-[#4659f7] rounded-[84px]">
                                        <span className="mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-white text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                                            אישור
                                        </span>
                                    </Button>

                                    <Button
                                        variant="outline"
                                        className="flex items-center gap-2.5 px-[26px] py-1 rounded-[84px] border border-solid border-[#4659f7]"
                                    >
                                        <span className="mt-[-1.00px] [font-family:'Inter',Helvetica] font-semibold text-[#4659f7] text-sm text-center tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                                            סרב
                                        </span>
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 mt-4 md:mt-0">
                            <div className="flex flex-col w-full md:w-[356px] h-20 items-start gap-1">
                                <span className="self-stretch mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#6d6d6d] text-base tracking-[0] leading-6 [direction:rtl]">
                                    {card.subject}
                                </span>

                                <p className="self-stretch [font-family:'Secular_One',Helvetica] font-normal text-[#010527] md:text-xl tracking-[-0.28px] leading-6 [direction:rtl]">
                                    {card.description}
                                </p>
                            </div>

                            <div className="flex flex-col w-20 h-20 items-center justify-center gap-2.5 p-2 bg-[#4659f7] rounded-xl">
                                <span className="[font-family:'Inter',Helvetica] font-normal text-white text-2xl tracking-[0] leading-6 whitespace-nowrap">
                                    {card.icon}
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
