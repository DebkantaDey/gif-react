import { Card, CardContent } from '../../components/ui/card'
import { Progress } from '../../components/ui/progress'
import { Button } from '../../components/ui/button'
import { ChevronDown } from 'lucide-react'

export default function SummeryProgress(): JSX.Element {
  // Data for progress bars
  const progressData = [
    { id: 1, name: "מתמטיקה", percentage: 82 },
    { id: 2, name: "קריאה", percentage: 82 },
    { id: 3, name: "הבנת הנקרא", percentage: 82 },
  ];

  // Data for months on x-axis
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  // Data for y-axis values
  const yAxisValues = [100, 80, 60, 40, 20, 0];

  // Data for chart legend
  const chartLegend = [
    { id: 1, name: "ספרות", color: "bg-blue-600" },
    { id: 2, name: "קריאה", color: "bg-orange-400" },
    { id: 3, name: "הבנת הנקרא", color: "bg-purple-400" },
  ];
  return (
    <div className="flex flex-col rounded-lg overflow-hidden border-2 border-solid border-[#ced4da] bg-white mt-6">
      <div className="flex flex-col w-full">
        <div className="relative w-full bg-[#ff95001a]">
          <div className="p-4 md:p-6 flex flex-col lg:flex-row gap-4 md:gap-6">
            {/* Left side cards */}
            <div className="flex flex-col gap-4 md:gap-5 w-full lg:w-[40%]">
              {/* Summary card */}
              <Card className="shadow-md bg-white">
                <CardContent className="p-4 md:p-6">
                  <div className="mb-4 md:mb-6">
                    <h2 className="text-lg md:text-xl font-normal text-black [font-family:'Secular_One',Helvetica] [direction:rtl]">
                      סיכום
                    </h2>
                  </div>

                  <div className="space-y-4 md:space-y-6">
                    {progressData.map((item) => (
                      <div key={item.id} className="w-full">
                        <div className="flex justify-between mb-2">
                          <div className="text-sm md:text-base font-normal">
                            {item.percentage}%
                          </div>
                          <div className="text-sm md:text-base font-normal [font-family:'Secular_One',Helvetica] [direction:rtl]">
                            {item.name}
                          </div>
                        </div>
                        <div className="relative">
                          <Progress
                            value={item.percentage}
                            className="h-2 bg-[#4e43f51a] rounded-full"
                          />
                          <div
                            className="absolute top-0 right-0 h-2 rounded-full"
                            style={{ width: `${item.percentage * 0.34}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Status card */}
              <Card className="shadow-md bg-white">
                <CardContent className="p-4 md:p-6">
                  <div className="mb-4">
                    <h2 className="text-base md:text-lg font-normal text-black [font-family:'Inter',Helvetica] [direction:rtl]">
                      סטטוס
                    </h2>
                  </div>

                  <div className="space-y-6 md:space-y-8">
                    {/* Status items with responsive spacing */}
                    <div className="flex items-center justify-end gap-3 md:gap-4">
                      <div className="flex items-center gap-1 md:gap-2">
                        <div className="text-sm md:text-base font-normal text-black text-right">
                          82.3%
                        </div>
                        <div className="text-xs md:text-sm font-normal text-neutral-600 [direction:rtl]">
                          ממוצע
                        </div>
                      </div>
                      <img
                        className="w-6 md:w-[27px] h-5 md:h-6"
                        alt="Frame"
                        src="/parent/Frame.svg"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 md:gap-4">
                      <div>
                        <div className="text-sm font-normal text-neutral-600 [direction:rtl]">
                          נושא מצטיין
                        </div>
                        <div className="text-base font-normal text-black text-left [direction:rtl]">
                          אנגלית
                        </div>
                      </div>
                      <img
                        className="w-6 md:w-[27px] h-5 md:h-6"
                        alt="Frame"
                        src="/parent/Frame (1).svg"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-3 md:gap-4">
                      <div>
                        <div className="text-sm font-normal text-neutral-600 [direction:rtl]">
                          אחוז שיפור
                        </div>
                        <div className="text-base font-normal text-black">
                          +12%
                        </div>
                      </div>
                      <img
                        className="w-6 h-[21px]"
                        alt="Vector"
                        src="/parent/Vector.svg"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right side - Progress over time chart */}
            <Card className="w-full lg:w-[60%] shadow-md bg-white">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 md:mb-6">
                  <div className="text-lg md:text-xl font-normal text-black [font-family:'Secular_One',Helvetica] [direction:rtl] order-2 md:order-1">
                    התקדמות לאורך זמן
                  </div>

                  <Button className="w-full md:w-auto h-[38px] bg-[#4659f7] rounded-[118px] text-white order-1 md:order-2">
                    <span className="text-sm md:text-base font-normal [direction:rtl]">
                      30 ימים אחרונים
                    </span>
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                {/* Chart container with responsive height */}
                <div className="w-full h-[300px] md:h-[400px] rounded-lg border border-solid border-neutral-200">
                  <div className="relative h-full p-2 md:p-4">
                    {/* Responsive chart elements */}
                    <div className="absolute left-0 top-0 h-full flex flex-col justify-between">
                      {yAxisValues.map((value, index) => (
                        <div
                          key={index}
                          className="text-xs md:text-sm font-normal text-neutral-600"
                        >
                          {value}
                        </div>
                      ))}
                    </div>

                    {/* Responsive grid and chart elements */}
                    <div className="absolute left-8 md:left-12 right-0 top-4 bottom-6 flex">
                      {[...Array(6)].map((_, index) => (
                        <div
                          key={index}
                          className="flex-1 h-full border-l border-neutral-200"
                        >
                          {index === 5 && (
                            <div className="relative w-[83px] h-5 left-[12px] bg-neutral-100">
                              <div className="absolute w-[68px] top-px left-2 text-sm text-black [direction:rtl]">
                                יעד: 85
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Target line */}
                    <div className="absolute left-12 right-0 top-[73px] border-t border-dashed border-neutral-400" />

                    {/* X-axis labels */}
                    <div className="absolute left-12 right-0 bottom-0 flex justify-between">
                      {months.map((month, index) => (
                        <div
                          key={index}
                          className="text-sm font-normal text-neutral-600"
                        >
                          {month}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Legend with responsive layout */}
                <div className="flex flex-wrap gap-4 md:gap-6 mt-4 md:mt-6 justify-center">
                  {chartLegend.map((item) => (
                    <div key={item.id} className="flex items-center gap-2">
                      <div className={`w-3 md:w-4 h-3 md:h-4 ${item.color} rounded`} />
                      <div className="text-sm md:text-base font-normal text-black [direction:rtl]">
                        {item.name}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
