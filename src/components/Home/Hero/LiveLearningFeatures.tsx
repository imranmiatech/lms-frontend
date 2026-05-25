import privateLession from "@/assets/daanklerk/photo/privateLession.svg";
import groupClass from "@/assets/daanklerk/photo/groupClass.svg";
import calander from "@/assets/daanklerk/photo/calander.png";
import flexibleScheduleBackground from "@/assets/daanklerk/photo/calenderbacground.jpg";
import qualityVerification from "@/assets/daanklerk/photo/qualityVerification.svg";
import smater1 from "@/assets/daanklerk/photo/smater1.png";
import smater2 from "@/assets/daanklerk/photo/smatter2.svg";
import smater3 from "@/assets/daanklerk/photo/smatter3.svg";

export default function LiveLearningFeatures() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-green-50 to-green-100 px-6 py-16 relative overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Live Learning Features
        </h1>
        <p className="text-lg text-gray-600">
          Get started in four simple steps
        </p>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Private Lessons */}
        <div className="bg-[#E4F0EA] rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-bold mb-2">Private Lessons</h3>
          <p className="text-gray-700 mb-6">
            One-on-one personalized instruction
          </p>
          <img
            src={privateLession}
            alt="Private Lesson"
            className="w-full h-64 object-contain"
          />
        </div>

        {/* Group Classes */}
        <div className="bg-[#E4F0EA] rounded-3xl p-8 shadow-lg hover:shadow-xl transition">
          <h3 className="text-2xl font-bold mb-2">Group Classes</h3>
          <p className="text-gray-700 mb-6">Learn together in small cohorts</p>
          <img
            src={groupClass}
            alt="Group Class"
            className="w-full h-64 object-contain"
          />
        </div>

        {/* Flexible Scheduling */}
        <div
          className="bg-[#E4F0EA] rounded-3xl p-8 shadow-lg hover:shadow-xl transition bg-cover bg-center"
          style={{ backgroundImage: `url(${flexibleScheduleBackground})` }}
        >
          <h3 className="text-2xl font-bold mb-2">Flexible Scheduling</h3>
          <p className="text-gray-700 mb-6">Book lessons at your convenience</p>
          <img src={calander} alt="Schedule" className="w-full mt-6" />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Smarter Education */}
        <div className="lg:col-span-2 bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-10 shadow-lg flex items-center justify-between">
          <div className="w-1/2">
            <h3 className="text-3xl font-bold mb-3">
              Smarter Education With Messaging
            </h3>
            <p className="text-gray-700 mb-6">
              Providing easy message that helps to build real skills fast and
              smart.
            </p>

            <div className="flex gap-4">
              <button className="bg-gray-900 text-white px-6 py-3 rounded-full">
                Start Learning
              </button>
              <button className="border px-6 py-3 rounded-full">
                Course Plans
              </button>
            </div>
          </div>

          {/* Images collage */}
          <div className="w-1/2 flex justify-center items-end mt-16 -gap-10">
            <img src={smater1} className="w-36 h-36 " />
            <img src={smater2} className="w-36 h-36" />
            <img src={smater3} className="w-36 h-36" />
          </div>
        </div>

        {/* Quality Verified */}
        {/* Quality Verified */}
        <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-10 shadow-lg min-h-[220px]">
          {/* Text Content (Top Center) */}
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Quality Verified</h3>
            <p className="text-gray-700">All teachers are vetted experts</p>
          </div>

          {/* Badge Icon (Bottom Right) */}
          <img
            src={qualityVerification}
            alt="badge"
            className="w-40 h-40 object-contain absolute bottom-3 right-3 opacity-90"
          />
        </div>
      </div>
    </div>
  );
}
