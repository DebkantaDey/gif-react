import React from "react";

const CreateAwardPopup = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-96 relative shadow-xl">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl font-bold text-gray-400 hover:text-black"
        >
          ×
        </button>

        {/* Icon */}
        <div className="flex flex-col items-center mb-4">
          <div className="bg-red-100 w-16 h-16 flex items-center justify-center rounded-full mb-2">
            <span className="text-red-500 text-2xl">🏅</span>
          </div>
          <h2 className="text-lg font-bold text-center">צור פרס חדש</h2>
        </div>

        {/* Form */}
        <form className="space-y-4 text-right">
          {/* Award Name */}
          <div>
            <label className="block text-sm font-semibold">שם פרס</label>
            <input
              type="text"
              className="w-full border rounded-lg p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="שם פרס"
            />
          </div>

          {/* Award Type */}
          <div>
            <label className="block text-sm font-semibold mb-1">סוג</label>
            <div className="flex gap-2 flex-wrap">
              <button type="button" className="px-3 py-1 rounded-full border text-sm bg-gray-100">
                זמן סרבר
              </button>
              <button type="button" className="px-3 py-1 rounded-full border text-sm bg-blue-100 text-blue-700">
                זמן מחנות נוסף
              </button>
              <button type="button" className="px-3 py-1 rounded-full border text-sm bg-gray-100">
                פציעה
              </button>
            </div>
          </div>

          {/* Number of Stars */}
          <div>
            <label className="block text-sm font-semibold mb-1">כוכבים לקטע</label>
            <div className="flex items-center gap-3">
              <button type="button" className="w-8 h-8 rounded-full border text-center">2</button>
              <button type="button" className="w-8 h-8 rounded-full border text-center">3</button>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold mb-1">תיאור</label>
            <textarea
              className="w-full border rounded-lg p-2 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="רשום"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            יצירת פרס
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateAwardPopup;
