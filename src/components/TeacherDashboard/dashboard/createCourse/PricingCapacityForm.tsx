import React, { useState } from "react";
import { Calendar } from "lucide-react";
import StepNavButtons from "./StepNavButtons";

const PricingCapacityForm: React.FC = () => {
  const [pricePerStudent, setPricePerStudent] = useState(210);
  const [maximumStudent, setMaximumStudent] = useState(20);
  const [minimumStudent, setMinimumStudent] = useState(5);
  const [enrolmentDeadline, setEnrolmentDeadline] = useState("2026-05-31");

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Pricing & Capacity
        </h2>

        <div className="border border-gray-200 rounded-2xl p-5 flex flex-col gap-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price per student
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-500">
                  $
                </span>
                <input
                  type="number"
                  value={pricePerStudent}
                  onChange={(e) => setPricePerStudent(Number(e.target.value))}
                  className="w-full border border-gray-200 rounded-xl pl-8 pr-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Maximum student
              </label>
              <input
                type="number"
                value={maximumStudent}
                onChange={(e) => setMaximumStudent(Number(e.target.value))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Minimum student
              </label>
              <input
                type="number"
                value={minimumStudent}
                onChange={(e) => setMinimumStudent(Number(e.target.value))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enrolment deadline
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={enrolmentDeadline}
                  onChange={(e) => setEnrolmentDeadline(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
                />
                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <StepNavButtons
        prevPath="/teacher/create-course/schedule"
        nextPath="/teacher/create-course/publish"
      />
    </>
  );
};

export default PricingCapacityForm;
