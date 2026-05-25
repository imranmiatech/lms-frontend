export default function LearningProgress() {
  const progressData = [
    {
      title: "Web Development Bootcamp",
      percentage: 60,
      lessons: "13/20 lessons",
    },
    {
      title: "Spanish Conversation Circle",
      percentage: 80,
      lessons: "8/10 lessons",
    },
    {
      title: "Jazz Piano Fundamentals",
      percentage: 60,
      lessons: "4/10 lessons",
    },
  ];

  return (
    <div className="w-full">
      <h2 className="text-[22px] font-semibold text-[#111827] mb-6">
        Learning Progress
      </h2>

      <div className="flex flex-col gap-6">
        {progressData.map((item, index) => (
          <div key={index} className="flex flex-col gap-2">
            {/* Title and Percentage */}
            <div className="flex justify-between items-center">
              <span className="text-[#111827] font-medium text-[15px]">
                {item.title}
              </span>
              <span className="text-[#6B7280] text-[14px]">
                {item.percentage}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-in-out"
                style={{
                  width: `${item.percentage}%`,
                  backgroundImage:
                    "linear-gradient(to right, #0E3128, #185D4B)",
                }}
              ></div>
            </div>

            {/* Lessons count */}
            <span className="text-[#6B7280] text-[13px]">{item.lessons}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
