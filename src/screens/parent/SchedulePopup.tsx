import React, { useState } from "react";

interface SchedulePopupProps {
  isShow: boolean;
}

const SchedulePopup = ({isShow}: SchedulePopupProps) => {
  const [showPopup, setShowPopup] = useState(isShow);
  console.log(isShow)

  const togglePopup = () => setShowPopup(!showPopup);

  const schedule = [
    ["זמין", "לא זמין", "לא זמין", "לא זמין", "זמין", "זמין"],
    ["זמין", "לא זמין", "לא זמין", "לא זמין", "זמין", "זמין"],
    ["זמין", "לא זמין", "לא זמין", "לא זמין", "זמין", "זמין"]
  ];

  const days = ["Mon", "Tues", "Wed", "Thurs", "Fri", "Sat"];
  const dateNumbers = [[6,5,4,3,2,1],[1,1,1,1,1,1],[1,1,1,1,1,1]];

  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-start p-6 bg-gray-50">
      <button
        onClick={togglePopup}
        className="bg-blue-600 text-white px-4 py-2 rounded shadow"
      >
        הצג לוח זמנים
      </button>

      {showPopup && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-11/12 max-w-6xl bg-white rounded-lg shadow-lg p-6 z-50">
          <div className="flex justify-end">
            <button onClick={togglePopup} className="text-red-600 text-xl">✕</button>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-1 rounded">חודשי</button>
              <button className="bg-blue-100 text-blue-600 px-4 py-1 rounded">שבועי</button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-green-200 rounded"></div>
                <span>זמין</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-4 h-4 bg-gray-100 rounded"></div>
                <span>לא זמין</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-right font-bold">אבשלום קור</span>
              <span className="text-sm text-gray-600">קצת על המורה</span>
              <img
                src="https://i.imgur.com/4M34hi2.png"
                alt="teacher"
                className="w-12 h-12 rounded-full border"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="border-b">
                  {days.map((day, idx) => (
                    <th key={idx} className="py-2 px-4 text-sm font-medium text-gray-600">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {schedule.map((week, rowIdx) => (
                  <tr key={rowIdx} className="border-b">
                    {week.map((status, colIdx) => (
                      <td key={colIdx} className="py-4 px-2">
                        <div className={
                          status === "זמין"
                            ? "bg-green-100 text-green-700 rounded px-2 py-1 inline-block"
                            : "bg-gray-100 text-blue-500 rounded px-2 py-1 inline-block"
                        }>
                          14:00 - 15:30
                        </div>
                        <div className={`mt-1 text-sm ${status === "זמין" ? "text-black" : "text-blue-500"}`}>
                          {status}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default SchedulePopup;