import React from "react";

const HowItWorks = () => {
  return (
    <section className="bg-[#041F17] text-white py-20 px-6">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-4xl font-bold">How It Works</h2>
          <p className="text-gray-300">
            Get exclusive early access to BiteDrop before everyone else
          </p>
        </div>

        {/* For Students */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Image */}
          <div className="bg-[#063524] rounded-2xl p-4">
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
              alt="Student"
              className="rounded-2xl w-full h-[360px] object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">For Students</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600">
                  🔍
                </div>
                <div>
                  <h4 className="font-semibold">Find a Teacher</h4>
                  <p className="text-gray-400 text-sm">
                    Browse expert teachers by subject and availability
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600">
                  📅
                </div>
                <div>
                  <h4 className="font-semibold">Book a Lesson</h4>
                  <p className="text-gray-400 text-sm">
                    Choose a time that works for your schedule
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600">
                  🎥
                </div>
                <div>
                  <h4 className="font-semibold">Join Live Session</h4>
                  <p className="text-gray-400 text-sm">
                    Learn interactively via video call
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* For Teachers */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-semibold mb-6">For Teachers</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600">
                  🪪
                </div>
                <div>
                  <h4 className="font-semibold">Create Profile</h4>
                  <p className="text-gray-400 text-sm">
                    Showcase your expertise and teaching style
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600">
                  ⏰
                </div>
                <div>
                  <h4 className="font-semibold">Set Schedule</h4>
                  <p className="text-gray-400 text-sm">
                    Control your availability and pricing
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600">
                  💰
                </div>
                <div>
                  <h4 className="font-semibold">Earn Teaching Online</h4>
                  <p className="text-gray-400 text-sm">
                    Get paid securely for every lesson
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="bg-[#063524] rounded-2xl p-4">
            <img
              src="https://images.unsplash.com/photo-1580894894513-541e068a3e2b"
              alt="Teacher"
              className="rounded-2xl w-full h-[360px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
