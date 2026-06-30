import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";

interface Review {
  id: string;
  tutorId: string;
  tutorProfileId: string;
  reviewerId: string;
  reviewerName: string;
  reviewerImage: string | null;
  name: string;
  image: string | null;
  reviewer: {
    id: string;
    name: string;
    avatarUrl: string | null;
  };
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

const QuoteIcon = () => (
  <svg
    width="28"
    height="24"
    viewBox="0 0 28 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.747 23.364C5.234 23.364 3.126 22.428 1.423 20.556C-0.28 18.684 -1.132 16.296 -1.132 13.392C-1.132 10.488 0.05 7.644 2.414 4.86C4.778 2.076 7.822 -0.276 11.546 -1.2L12.926 2.04C10.166 3.672 8.082 5.58 6.674 7.764C5.266 9.948 4.562 12.18 4.562 14.46V15.144C5.594 13.632 7.154 12.876 9.242 12.876C11.45 12.876 13.242 13.68 14.618 15.288C15.994 16.896 16.682 18.84 16.682 21.12C16.682 23.496 16.038 25.392 14.75 26.808C13.462 28.224 11.758 28.932 9.638 28.932V23.364H7.747ZM24.635 23.364C22.122 23.364 20.014 22.428 18.311 20.556C16.608 18.684 15.756 16.296 15.756 13.392C15.756 10.488 16.938 7.644 19.302 4.86C21.666 2.076 24.71 0.276 28.434 -1.2L29.814 2.04C27.054 3.672 24.97 5.58 23.562 7.764C22.154 9.948 21.45 12.18 21.45 14.46V15.144C22.482 13.632 24.042 12.876 26.13 12.876C28.338 12.876 30.13 13.68 31.506 15.288C32.882 16.896 33.57 18.84 33.57 21.12C33.57 23.496 32.926 25.392 31.638 26.808C30.35 28.224 28.646 28.932 26.526 28.932V23.364H24.635Z"
      fill="#58697F"
    />
  </svg>
);

const TestimonialSection = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("https://api.braens.eu/student-lessons/reviews");
        const data = await response.json();
        if (data?.success && data?.data?.reviews) {
          setReviews(data.data.reviews);
        }
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchReviews();
  }, []);

  // Use static fallbacks if the API doesn't return enough reviews for a good marquee
  const displayReviews = reviews.length > 0 ? reviews : [];

  // Duplicate items for seamless marquee
  const marqueeItems = [...displayReviews, ...displayReviews, ...displayReviews, ...displayReviews];

  return (
    <section className="bg-white py-24 px-0 relative z-10 overflow-hidden">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: marquee 40s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>
      <div className="max-w-[1200px] mx-auto px-6 mb-12">
        {/* Heading */}
        <MotionWrapper direction="up" delay={0.1} className="text-center">
          <h2 className="text-[36px] md:text-[42px] font-bold text-[#061A14] tracking-wide">
            Client Success Stories
          </h2>
          <p className="text-gray-500 mt-3 text-[16px]">
            Hear from those who’ve experienced our craft firsthand
          </p>
        </MotionWrapper>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#061A14]"></div>
        </div>
      ) : displayReviews.length > 0 ? (
        <div className="w-full overflow-hidden flex justify-center">
          <div className="animate-marquee gap-8 px-4 py-4">
            {marqueeItems.map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                onClick={() => navigate(`/teachers/${review.tutorId}?tab=reviews`)}
                className="bg-[#F0F2F2] rounded-[32px] p-8 lg:p-9 flex flex-col justify-between h-[350px] w-[320px] lg:w-[360px] shrink-0 shadow-[0_8px_30px_rgba(0,0,0,0.04)] cursor-pointer hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow"
              >
                <div>
                  <div className="mb-4">
                    <QuoteIcon />
                  </div>

                  <p className="text-[#3B4149] text-[14px] leading-relaxed line-clamp-4">
                    {review.comment}
                  </p>

                  <div className="flex gap-1 mt-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-[18px] h-[18px] ${
                          star <= review.rating
                            ? "text-[#ED8A37] fill-[#ED8A37]"
                            : "text-gray-300 fill-transparent"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <img
                    src={
                      review.reviewerImage ||
                      review.reviewer?.avatarUrl ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        review.reviewerName || review.name || "User"
                      )}&background=ED8A37&color=fff`
                    }
                    alt={review.reviewerName || review.name}
                    className="w-[52px] h-[52px] rounded-full object-cover"
                  />
                  <div className="flex flex-col">
                    <h4 className="font-semibold text-[18px] text-black leading-tight">
                      {review.reviewerName || review.name}
                    </h4>
                    <p className="text-[13px] text-gray-500 mt-0.5">Student</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500 mt-10">No success stories found.</div>
      )}
    </section>
  );
};

export default TestimonialSection;
