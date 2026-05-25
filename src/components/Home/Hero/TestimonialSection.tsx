import React from "react";

const testimonials = [
  {
    id: 1,
    name: "Michael Lee",
    role: "Founder, BrandLift",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    review:
      "Again a very valuable meeting, we are currently in validation stages of two new concepts and she was Again a very valuable meeting.",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Students of WA University",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop",
    featured: true,
  },
  {
    id: 3,
    name: "Emily Davis",
    role: "Product Manager",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop",
    review:
      "To-the-point, actionable in his advice and extremely friendly. A blinder of a session! I will definitely come back again.",
  },
];

const TestimonialSection = () => {
  return (
    <section className="bg-[#f3f3f3] py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-semibold text-black">
            Client Success Stories
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            Hear from those who’ve experienced our craft firsthand
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Left Card */}
          <div className="bg-[#e9e9e9] rounded-3xl p-8 h-[360px] flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-5xl text-gray-500 leading-none">“</span>

              <p className="text-gray-600 text-sm leading-7 mt-2">
                {testimonials[0].review}
              </p>

              <div className="flex text-orange-400 mt-5 text-lg">★★★★★</div>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <img
                src={testimonials[0].image}
                alt={testimonials[0].name}
                className="w-14 h-14 rounded-full object-cover"
              />

              <div>
                <h4 className="font-semibold text-lg">
                  {testimonials[0].name}
                </h4>
                <p className="text-sm text-gray-500">{testimonials[0].role}</p>
              </div>
            </div>
          </div>

          {/* Center Featured Card */}
          <div className="relative rounded-3xl overflow-hidden h-[420px] shadow-xl group">
            <img
              src={testimonials[1].image}
              alt={testimonials[1].name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

            {/* Content */}
            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-semibold">{testimonials[1].name}</h3>
              <p className="text-sm text-gray-200">{testimonials[1].role}</p>
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-[#e9e9e9] rounded-3xl p-8 h-[360px] flex flex-col justify-between shadow-sm">
            <div>
              <span className="text-5xl text-gray-500 leading-none">“</span>

              <p className="text-gray-600 text-sm leading-7 mt-2">
                {testimonials[2].review}
              </p>

              <div className="flex text-orange-400 mt-5 text-lg">★★★★★</div>
            </div>

            <div className="flex items-center gap-4 mt-6">
              <img
                src={testimonials[2].image}
                alt={testimonials[2].name}
                className="w-14 h-14 rounded-full object-cover"
              />

              <div>
                <h4 className="font-semibold text-lg">
                  {testimonials[2].name}
                </h4>
                <p className="text-sm text-gray-500">{testimonials[2].role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
