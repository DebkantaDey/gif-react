import React, { useState } from 'react'
import { Card, CardContent } from '../../components/ui/card'
import { BarChartIcon, VideoIcon, FileTextIcon } from 'lucide-react'
import ParentProgress from '../../components/ui/ParentProgress'
import { Button } from '../../components/ui/button'
import { LessonTrackingLists } from '../../components/ui/LessonTrackingLists'
import LessonRecording from './LessonRecording'
import StudentProgress from './StudentProgress'


export default function LessonTracking() {


    const rightToolbarItems = [
        "/core---safari--big-sur----toolbar---toolbar-item-1.svg",
        "/core---safari--big-sur----toolbar---toolbar-item-5.svg",
        "/core---safari--big-sur----toolbar---toolbar-item.svg",
        "/core---safari--big-sur----toolbar---toolbar-item-4.svg",
    ];

    const leftToolbarItems = [
        "/core---safari--big-sur----toolbar---toolbar-item-3.svg",
        "/core---safari--big-sur----toolbar---toolbar-item-2.svg",
    ];

    const [navOptions, setNavOptions] = useState([
        {
            id: 1,
            label: "טבלת התקדמות",
            icon: <img src="/parent/Group 1597885073.svg" alt="" />,
            active: false,
        },
        {
            id: 2,
            label: "שיעורים מוקלטים",
            icon: <img src="/parent/Group 1597885075.svg" alt="icon" />,
            active: false,
        },
        {
            id: 3,
            label: "דוחות שיעורים",
            icon: <img src="/parent/Group 1597885074.svg" alt="icon" />,
            active: true,   
        },
    ]);

    const handleNavClick = (clickedId: number) => {
        const updatedOptions = navOptions.map(option => ({
          ...option,
          active: option.id === clickedId
        }));
        setNavOptions(updatedOptions);
      };

    return (
        <div className="relative w-full bg-[#f6f7ff] min-h-screen overflow-x-hidden">
            <main className="w-full">
                {/* Hero banner */}
                <section className="w-full bg-white">
                    <div className="w-full h-[120px] lg:h-[206px] bg-[#fadb391a]">
                        <img
                            className="w-full h-[120px] lg:h-[206px] object-cover"
                            alt="Mask group"
                            src="/mask-group.png"
                        />
                    </div>
                </section>

                {/* Main content sections */}
                <section className="relative top-[-60px] lg:top-[-150px] bg-white w-[95%] lg:w-[94%] mx-auto">
                    <Card className="w-full rounded-[10px_10px_0px_0px] lg:rounded-[20px_20px_0px_0px]">
                        <CardContent className="flex flex-col items-start gap-4 lg:gap-6 p-3 lg:p-5">
                            {/* Progress Component */}
                            <div className="w-full">
                                <ParentProgress bgColor={"#4659F7"} color={"#FFF"}/>
                            </div>

                            {/* Navigation Buttons */}
                            <nav className="flex flex-col lg:flex-row items-stretch lg:items-center justify-end gap-2 lg:gap-1 py-2 w-full">
                                {navOptions.map((option) => (
                                    <Button
                                        key={option.id}
                                        onClick={() => handleNavClick(option.id)}
                                        variant={option.active ? "default" : "outline"}
                                        className={`flex flex-row items-center justify-center lg:justify-start gap-2 px-3 lg:px-6 py-2 lg:py-3 rounded-[100px] w-full lg:w-auto
                                            ${option.active ? "bg-[#4659f7]" : "bg-white border-[#d4d2d2]"}
                                        `}
                                    >
                                        <span
                                            className={`
                                                font-normal text-sm lg:text-base leading-4 whitespace-nowrap [direction:rtl]
                                                [font-family:'Roboto',Helvetica] 
                                                ${option.active ? "text-white" : "text-[#010527]"}
                                            `}
                                        >
                                            {option.label}
                                        </span>
                                        <span 
                                            className={`text-xs lg:text-sm ${option.active ? "text-white" : "text-[#010527]"}`}
                                            style={{
                                                filter: option.active ? "brightness(0) invert(1)" : "brightness(0) invert(0 )",
                                                width: '20px',
                                                height: '20px'
                                            }}
                                        >
                                            {option.icon}
                                        </span>
                                    </Button>
                                ))}
                            </nav>

                            {/* Content Components */}
                            <div className="w-full">
                                {navOptions[2].active && <LessonTrackingLists />}
                                {navOptions[1].active && <LessonRecording />}
                                {navOptions[0].active && <StudentProgress />}
                            </div>
                        </CardContent>
                    </Card>
                </section>
            </main>
        </div>
    )
}
