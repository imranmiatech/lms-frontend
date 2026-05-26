import React, { useState } from "react";
import StepNavButtons from "./StepNavButtons";

const numberInputStyle = `
  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button {
    opacity: 1;
    height: 28px;
  }
`;

const PricingCapacityForm: React.FC = () => {
  const [pricePerStudent, setPricePerStudent] = useState(210);
  const [maximumStudent, setMaximumStudent] = useState(20);
  const [minimumStudent, setMinimumStudent] = useState(5);
  const [enrolmentDeadline, setEnrolmentDeadline] = useState("2026-05-31");

  const NumberInput = ({
    label,
    value,
    onChange,
    prefix,
  }: {
    label: string;
    value: number;
    onChange: (v: number) => void;
    prefix?: string;
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="flex items-center border border-gray-200 rounded-xl bg-white focus-within:ring-2 focus-within:ring-orange-400 overflow-hidden">
        {prefix && (
          <span className="pl-4 pr-1 text-sm text-gray-900 font-medium select-none">
            {prefix}
          </span>
        )}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onWheel={(e) => e.currentTarget.blur()}
          className={`w-full py-2.5 pr-2 text-sm text-gray-900 focus:outline-none bg-transparent ${prefix ? "pl-0" : "pl-4"}`}
        />
      </div>
    </div>
  );

  return (
    <>
      <style>{numberInputStyle}</style>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">
          Pricing & Capacity
        </h2>

        <div className="border border-gray-200 rounded-2xl p-5 flex flex-col gap-5">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <NumberInput
              label="Price per student"
              value={pricePerStudent}
              onChange={setPricePerStudent}
              prefix="$"
            />
            <NumberInput
              label="Maximum student"
              value={maximumStudent}
              onChange={setMaximumStudent}
            />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <NumberInput
              label="Minimum student"
              value={minimumStudent}
              onChange={setMinimumStudent}
            />

            {/* Enrolment deadline */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enrolment deadline
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={enrolmentDeadline}
                  onChange={(e) => setEnrolmentDeadline(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400
                    [&::-webkit-calendar-picker-indicator]:opacity-0
                    [&::-webkit-calendar-picker-indicator]:absolute
                    [&::-webkit-calendar-picker-indicator]:right-0
                    [&::-webkit-calendar-picker-indicator]:w-10
                    [&::-webkit-calendar-picker-indicator]:h-full
                    [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-gray-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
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
