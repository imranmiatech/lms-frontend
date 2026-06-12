import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
} from "date-fns";
import { useGetTutorCalendarQuery } from "@/redux/features/home/calander/calanderApi";

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Map weekday names to the API's dayOfWeek format
const WEEKDAY_TO_API_MAP: Record<string, string> = {
  Sun: "SUNDAY",
  Mon: "MONDAY",
  Tue: "TUESDAY",
  Wed: "WEDNESDAY",
  Thu: "THURSDAY",
  Fri: "FRIDAY",
  Sat: "SATURDAY",
};

// Helper to format time from "HH:MM:SS" to "h:MM am/pm"
const formatTime = (timeStr: string) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes);
  return format(date, "h:mm a").toLowerCase();
};

// Assign colors based on time slot or availability type
const getEventStyle = (startTime: string) => {
  const hour = parseInt(startTime.split(":")[0], 10);
  if (hour < 12) {
    return "bg-[#E0E7FF] text-[#4F46E5]"; // morning - blue
  }
  if (hour < 17) {
    return "bg-[#FFF3E0] text-[#F97316]"; // afternoon - orange
  }
  return "bg-[#F3E8FF] text-[#9333EA]"; // evening - purple
};

export default function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const month = currentMonth.getMonth() + 1;
  const year = currentMonth.getFullYear();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const {
    data: calendarData,
    isLoading,
    error,
  } = useGetTutorCalendarQuery(
    {
      month,
      year,
      timezone,
    },
    {
      refetchOnMountOrArgChange: true,
    }
  );

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  // Generate the days for the grid
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const daysInGrid = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  // Get availability for a specific date
  const getAvailabilityForDate = (date: Date) => {
    if (!calendarData?.data?.availability) return [];

    const dayOfWeek = format(date, "EEE"); // "Mon", "Tue", etc.
    const apiDayOfWeek = WEEKDAY_TO_API_MAP[dayOfWeek];

    return calendarData.data.availability.filter(
      (av) => av.dayOfWeek.toUpperCase() === apiDayOfWeek
    );
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-[24px] p-6 lg:p-8 border border-gray-100 shadow-sm w-full">
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-500">Loading calendar...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-[24px] p-6 lg:p-8 border border-gray-100 shadow-sm w-full">
        <div className="flex justify-center items-center h-64 text-red-500">
          Failed to load calendar. Please try again.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[24px] p-6 lg:p-8 border border-gray-100 shadow-sm w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-[24px] font-semibold text-[#111827]">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrevMonth}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <button
            onClick={handleNextMonth}
            className="text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto pb-2 -mx-2 px-2 sm:mx-0 sm:px-0">
        <div className="min-w-[500px]">
          {/* Days of Week */}
          <div className="grid grid-cols-7 gap-3 sm:gap-4 mb-4 text-center">
            {WEEK_DAYS.map((day) => (
              <div
                key={day}
                className={`text-[14px] font-medium pb-2 ${
                  day === "Mon" ? "text-[#111827]" : "text-[#9CA3AF]"
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-7 gap-3 sm:gap-4">
            {daysInGrid.map((date, index) => {
              if (!isSameMonth(date, monthStart)) {
                return <div key={index} className="min-h-[70px] sm:min-h-[110px]" />;
              }

              const isActive = isSameDay(date, selectedDate);
              const availability = getAvailabilityForDate(date);

              return (
                <div
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={`min-h-[70px] sm:min-h-[110px] rounded-2xl p-2 sm:p-3 flex flex-col gap-1 transition-all cursor-pointer ${
                    isActive
                      ? "border-2 border-[#EC8936] bg-[#F8FAFC]"
                      : "border border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <span
                    className={`text-[13px] sm:text-[14px] font-medium mb-1 ${
                      isActive ? "text-[#EC8936]" : "text-[#374151]"
                    }`}
                  >
                    {format(date, "d")}
                  </span>

                  <div className="flex flex-col gap-1 sm:gap-1.5">
                    {availability.map((av, i) => (
                      <span
                        key={i}
                        className={`text-[10px] sm:text-[12px] font-medium px-1.5 sm:px-2 py-0.5 rounded-md w-fit leading-tight ${getEventStyle(
                          av.startTime
                        )}`}
                      >
                        {formatTime(av.startTime)} - {formatTime(av.endTime)}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// import { useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import {
//   format,
//   addMonths,
//   subMonths,
//   startOfMonth,
//   endOfMonth,
//   startOfWeek,
//   endOfWeek,
//   eachDayOfInterval,
//   isSameMonth,
//   isSameDay,
//   getDate,
//   setDate,
// } from "date-fns";

// export default function CustomCalendar() {
//   const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

//   // Initialize with the current month and today's date
//   const [currentMonth, setCurrentMonth] = useState(new Date());
  
//   // Set default selected date to the 12th of the current month to match the UI screenshot exactly initially
//   const [selectedDate, setSelectedDate] = useState<Date>(
//     setDate(new Date(), 12)
//   );

//   // If the user navigates away, we want the grid to update
//   const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
//   const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

//   // Generate the days for the grid
//   const monthStart = startOfMonth(currentMonth);
//   const monthEnd = endOfMonth(monthStart);
//   const startDate = startOfWeek(monthStart);
//   const endDate = endOfWeek(monthEnd);

//   const daysInGrid = eachDayOfInterval({
//     start: startDate,
//     end: endDate,
//   });

//   // Keep the exact same event structure based on the day of the month to preserve the UI design perfectly
//   const getEventsForDay = (date: Date) => {
//     const day = getDate(date);
//     switch (day) {
//       case 12:
//         return [
//           { time: "3:00", type: "orange" },
//           { time: "5:00", type: "blue" },
//         ];
//       case 13:
//         return [{ time: "2:00", type: "purple" }];
//       case 15:
//         return [{ time: "10:00", type: "text" }];
//       case 16:
//         return [{ time: "4:00", type: "green" }];
//       case 19:
//         return [{ time: "3:00", type: "blue" }];
//       case 20:
//         return [{ time: "2:00", type: "purple" }];
//       default:
//         return [];
//     }
//   };

//   const getEventStyle = (type: string) => {
//     switch (type) {
//       case "orange":
//         return "bg-[#FFF3E0] text-[#F97316]";
//       case "blue":
//         return "bg-[#E0E7FF] text-[#4F46E5]";
//       case "purple":
//         return "bg-[#F3E8FF] text-[#9333EA]";
//       case "green":
//         return "bg-[#DCFCE7] text-[#16A34A]";
//       case "text":
//         return "bg-transparent text-[#374151] px-0";
//       default:
//         return "";
//     }
//   };

//   return (
//     <div className="bg-white rounded-[24px] p-6 lg:p-8 border border-gray-100 shadow-sm w-full">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-8">
//         <h2 className="text-[24px] font-semibold text-[#111827]">
//           {format(currentMonth, "MMMM yyyy")}
//         </h2>
//         <div className="flex items-center gap-4">
//           <button 
//             onClick={handlePrevMonth}
//             className="text-gray-400 hover:text-gray-700 transition-colors"
//           >
//             <ChevronLeft size={20} strokeWidth={2.5} />
//           </button>
//           <button 
//             onClick={handleNextMonth}
//             className="text-gray-400 hover:text-gray-700 transition-colors"
//           >
//             <ChevronRight size={20} strokeWidth={2.5} />
//           </button>
//         </div>
//       </div>

//       <div className="overflow-x-auto pb-2 -mx-2 px-2 sm:mx-0 sm:px-0">
//         <div className="min-w-[500px]">
//           {/* Days of Week */}
//           <div className="grid grid-cols-7 gap-3 sm:gap-4 mb-4 text-center">
//             {daysOfWeek.map((day) => (
//               <div
//                 key={day}
//                 className={`text-[14px] font-medium pb-2 ${
//                   day === "Mon" ? "text-[#111827]" : "text-[#9CA3AF]"
//                 }`}
//               >
//                 {day}
//               </div>
//             ))}
//           </div>

//           {/* Grid */}
//           <div className="grid grid-cols-7 gap-3 sm:gap-4">
//             {daysInGrid.map((date, index) => {
//               // If the date is not in the current month, render an empty block to match the original design
//               if (!isSameMonth(date, monthStart)) {
//                 return <div key={index} className="min-h-[70px] sm:min-h-[90px]" />;
//               }

//               const isActive = isSameDay(date, selectedDate);
//               const events = getEventsForDay(date);

//               return (
//                 <div
//                   key={index}
//                   onClick={() => setSelectedDate(date)}
//                   className={`min-h-[70px] sm:min-h-[110px] rounded-2xl p-2 sm:p-3 flex flex-col gap-1 transition-all cursor-pointer ${
//                     isActive
//                       ? "border-2 border-[#EC8936] bg-[#F8FAFC]"
//                       : "border border-gray-200 hover:border-gray-300 bg-white"
//                   }`}
//                 >
//                   <span
//                     className={`text-[13px] sm:text-[14px] font-medium mb-1 ${
//                       isActive ? "text-[#EC8936]" : "text-[#374151]"
//                     }`}
//                   >
//                     {format(date, "d")}
//                   </span>
                  
//                   <div className="flex flex-col gap-1 sm:gap-1.5">
//                     {events.map((event, i) => (
//                       <span
//                         key={i}
//                         className={`text-[10px] sm:text-[12px] font-medium px-1.5 sm:px-2 py-0.5 rounded-md w-fit leading-tight ${getEventStyle(
//                           event.type,
//                         )}`}
//                       >
//                         {event.time}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
