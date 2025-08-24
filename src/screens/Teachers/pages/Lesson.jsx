import React from 'react'
import { Card, CardContent } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'
import { Progress } from '../../../components/ui/progress'
import { Input } from '../../../components/ui/input'
import { EraserIcon, PencilIcon } from 'lucide-react'
import Header from '../../parent/Header'

function Teacherlesson() {
 
    // Chat messages data
  const chatMessages = [
    {
      id: 1,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-10.png",
    },
    {
      id: 2,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-9.png",
    },
    {
      id: 3,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-10.png",
    },
    {
      id: 4,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-10.png",
    },
    {
      id: 5,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-9.png",
    },
    {
      id: 6,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-9.png",
    },
    {
      id: 7,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-10.png",
    },
    {
      id: 8,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-9.png",
    },
    {
      id: 9,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-10.png",
    },
    {
      id: 10,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-9.png",
    },
    {
      id: 11,
      name: "שם שם שם שם משתמש",
      message: "צאט משתמש",
      avatar: "..//frame-17-10.png",
    },
  ];

  // Navigation buttons data
  const navButtons = [
    { id: 1, text: "שתף מסך" },
    { id: 2, text: "משחקים" },
    { id: 3, text: "לוח" },
  ];


  return (
    <>
     
   
      <div className="flex w-full h-full items-start gap-2 pt-0 pb-8 px-12">
      <div className="flex flex-col h-full items-start gap-2 pt-3 pb-0 px-0 relative flex-1 grow">
        {/* Top navigation bar */}
        <div className="flex items-center gap-1 px-0 py-1 relative self-stretch w-full">
          {/* Navigation buttons */}
          {navButtons.map((button) => (
            <Button
              key={button.id}
              variant="outline"
              className="h-10 rounded-[39px] border border-[#4659f7] text-[#4659f7] [direction:rtl]"
            >
              {button.text}
            </Button>
          ))}

          {/* Live video button */}
          <Button className="h-10 bg-[#4659f7] rounded-[100px] [direction:rtl]">
            <span className="text-white text-base leading-4">סרטון חי</span>
          </Button>

          {/* Right side tools */}
          <div className="flex items-end justify-end relative flex-1 self-stretch">
            <div className="flex items-center justify-end gap-2.5 px-3 py-2 relative flex-1">
              <Button
                variant="outline"
                size="icon"
                className="p-2.5 bg-white rounded-[72px]"
              >
                <PencilIcon className="w-6 h-6" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="p-2.5 bg-white rounded-[72px]"
              >
                <EraserIcon className="w-6 h-6" />
              </Button>

              <Button
                variant="outline"
                className="p-2.5 rounded-[92px] border border-[#ed2f2f] text-[#ff2a2a] [direction:rtl]"
              >
                סיום מושב
              </Button>
            </div>
          </div>
        </div>

        {/* Subject title */}
        <div className="flex items-start gap-2 px-2 py-0 relative self-stretch w-full">
          <img className="w-9 h-9" alt="Color swatch" src="/color-swatch.svg" />

          <div className="flex flex-col items-end gap-2.5 relative flex-1">
            <div className="flex items-start justify-end gap-2.5 pt-0 pb-3 px-0 w-full relative self-stretch">
              <h1 className="flex-1 mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-[#010527] text-[32px] tracking-[-0.28px] leading-9 [direction:rtl]">
                מתמטיקה
              </h1>
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex flex-col items-end justify-end gap-2.5 relative self-stretch w-full flex-[0_0_auto] mb-[-36.00px]">
          <div className="flex h-[740px] items-start gap-6 relative self-stretch w-full">
            {/* Main video/content area */}
            <div className="flex flex-1 h-[994px] items-start gap-2.5 relative mb-[-254.00px]">
              <div className="relative flex-1 grow h-[994px] [background:linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(0,0,0,0.2)_100%),url(..//video.png)_50%_50%_/_cover]" />
            </div>

            {/* Chat sidebar */}
            <Card className="flex w-[396px] items-center gap-2.5 p-3 relative self-stretch mr-[-20.00px] bg-white rounded-2xl">
              <CardContent className="flex flex-col items-end justify-center p-0 relative flex-1 self-stretch grow">
                {/* Chat header */}
                <header className="flex items-start gap-2.5 relative self-stretch w-full flex-[0_0_auto] bg-transparent">
                  <div className="flex items-center gap-2.5 px-0 py-2.5 relative flex-1 grow">
                    <span className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#b4b4b4] text-sm text-left tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                      ראה עוד
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 px-0 py-2.5 relative flex-1 grow">
                    <h2 className="flex-1 font-medium text-black text-xl leading-5 relative mt-[-1.00px] [font-family:'Inter',Helvetica] tracking-[0] [direction:rtl]">
                      צ'אט
                    </h2>
                  </div>
                </header>

                {/* Chat messages */}
                <div className="flex flex-col items-end justify-end gap-2.5 px-0 py-3 relative self-stretch w-full flex-[0_0_auto]">
                  <div className="flex flex-col items-start justify-center gap-4 relative self-stretch w-full flex-[0_0_auto]">
                    {chatMessages.map((message) => (
                      <div
                        key={message.id}
                        className="flex items-end justify-end gap-2 relative self-stretch w-full flex-[0_0_auto]"
                      >
                        <div className="flex flex-col w-[149px] items-start relative">
                          <div className="flex items-center justify-end gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                            <div className="relative w-fit mt-[-1.00px] [font-family:'Secular_One',Helvetica] font-normal text-black text-sm tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                              {message.name}
                            </div>
                          </div>

                          <div className="flex items-center justify-end gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                            <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#9e9e9e] text-[11px] tracking-[0] leading-5 whitespace-nowrap [direction:rtl]">
                              {message.message}
                            </div>
                          </div>
                        </div>

                        <div
                          className="relative w-10 h-10 rounded-[80px]"
                          style={{
                            background: `url(${message.avatar}) 50% 50% / cover`,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chat input */}
                <div className="flex items-center gap-2 relative self-stretch w-full flex-[0_0_auto]">
                  <img
                    className="relative w-12 h-12"
                    alt="Frame"
                    src="/frame-20.svg"
                  />

                  <Input
                    className="h-12 px-6 py-1 bg-[#f6f7ff] rounded-[112px] text-[#1d1d1d] text-sm text-center [direction:rtl]"
                    placeholder="ההודעה שלך"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Feedback section */}
          <div className="inline-flex items-center justify-end gap-4 relative pb-7 flex-[0_0_auto]">
            <Card className="flex flex-col w-96 h-[268px] items-start relative bg-white">
              <CardContent className="flex items-start justify-around gap-2.5 p-2 relative flex-1 self-stretch w-full">
                <div className="flex flex-col items-start justify-between relative flex-1 self-stretch grow">
                  {/* Engagement metrics */}
                  <div className="flex flex-col items-end justify-end gap-2.5 px-0 py-2.5 relative self-stretch w-full flex-[0_0_auto]">
                    {/* Engagement */}
                    <div className="items-start justify-center flex flex-col h-10 gap-1 relative self-stretch w-full">
                      <div className="flex flex-col items-start gap-1 relative self-stretch w-full flex-[0_0_auto]">
                        <h3 className="relative self-stretch h-5 mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#1d1d1d] text-base tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                          מעורבות
                        </h3>
                      </div>

                      <div className="items-start flex gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="inline-flex items-center gap-2 relative self-stretch flex-[0_0_auto]">
                          <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-[#1d1d1d] text-sm tracking-[0] leading-4 whitespace-nowrap">
                            59%
                          </div>
                        </div>

                        <div className="flex flex-col items-end justify-center gap-2.5 relative flex-1 self-stretch grow">
                          <div className="flex flex-col items-start justify-center gap-2.5 relative flex-1 self-stretch w-full grow">
                            <Progress
                              value={59}
                              className="flex flex-col items-end justify-end relative self-stretch w-full flex-[0_0_auto] bg-[#4e43f51a] rounded-[100px] overflow-hidden h-2"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Correct answers */}
                    <div className="items-end justify-end flex flex-col h-10 gap-1 relative self-stretch w-full">
                      <div className="flex flex-col items-end justify-center gap-1 relative self-stretch w-full flex-[0_0_auto]">
                        <h3 className="relative self-stretch h-5 mt-[-1.00px] [font-family:'Inter',Helvetica] font-medium text-[#1d1d1d] text-base tracking-[0] leading-6 whitespace-nowrap [direction:rtl]">
                          תשובות נכונות
                        </h3>
                      </div>

                      <div className="items-center justify-end flex gap-2.5 relative self-stretch w-full flex-[0_0_auto]">
                        <div className="inline-flex items-center gap-2 flex-[0_0_auto] relative self-stretch">
                          <div className="relative w-fit mt-[-1.00px] [font-family:'Roboto',Helvetica] font-bold text-[#1d1d1d] text-sm tracking-[0] leading-4 whitespace-nowrap">
                            100%
                          </div>
                        </div>

                        <div className="flex flex-col items-end justify-end gap-2.5 relative flex-1 self-stretch grow">
                          <div className="flex flex-col items-start justify-center gap-2.5 relative flex-1 self-stretch w-full grow">
                            <Progress
                              value={100}
                              className="flex flex-col items-end justify-end relative self-stretch w-full flex-[0_0_auto] bg-[#4e43f51a] rounded-[100px] overflow-hidden h-2"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Reaction buttons */}
                  <div className="flex items-start gap-3 relative self-stretch w-full flex-[0_0_auto]">
                    <Button
                      variant="outline"
                      className="flex flex-col items-center justify-center gap-2.5 px-2.5 py-[17px] relative flex-1 grow rounded-xl border border-solid border-[#c1c1c1]"
                    >
                      <img
                        className="relative self-stretch w-full flex-[0_0_auto]"
                        alt="Thumb up"
                        src="/ri-thumb-up-line.svg"
                      />
                    </Button>

                    <Button
                      variant="outline"
                      className="flex flex-col items-center justify-center gap-2.5 px-2.5 py-[17px] relative flex-1 grow rounded-xl border border-solid border-[#c1c1c1]"
                    >
                      <img
                        className="relative flex-[0_0_auto]"
                        alt="Smile"
                        src="/uil-smile.svg"
                      />
                    </Button>

                    <Button
                      variant="outline"
                      className="flex flex-col items-center justify-center gap-2.5 px-2.5 py-[17px] relative flex-1 grow rounded-xl border border-solid border-[#c1c1c1]"
                    >
                      <img
                        className="relative self-stretch w-full flex-[0_0_auto]"
                        alt="Star"
                        src="/material-symbols-star-outline.svg"
                      />
                    </Button>
                  </div>

                  {/* Feedback button */}
                  <Button className="flex items-center justify-center gap-2.5 p-2.5 relative self-stretch w-full flex-[0_0_auto] bg-[#4659f7] rounded-[28px] [direction:rtl]">
                    תן משוב
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Teacherlesson