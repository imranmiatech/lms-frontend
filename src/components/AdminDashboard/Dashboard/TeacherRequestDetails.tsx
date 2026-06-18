import React from "react";
import { X, GraduationCap, Briefcase, Languages, MapPin, BadgeCheck, Check } from "lucide-react";

export interface TeacherRequestItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  status: string;
  requested: string;
  image: string;
}

interface TeacherRequestDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  request: TeacherRequestItem | null;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
}

const TeacherRequestDetails: React.FC<TeacherRequestDetailsProps> = ({
  isOpen,
  onClose,
  request,
  onApprove,
  onReject,
}) => {
  if (!isOpen || !request) return null;

  // Specific profile data mapped by request.id to make the app feel alive and unique
  const profileDetailsMap: Record<
    string,
    {
      title: string;
      experience: string;
      languages: string;
      location: string;
      rate: string;
      aboutText: string;
      bullets: string[];
      skills: string[];
      credentials: string[];
    }
  > = {
    "1": {
      title: "Physics & Mathematics Professor",
      experience: "8 Years of experience",
      languages: "English, Spanish",
      location: "San Francisco, CA, USA",
      rate: "$35/hr",
      aboutText: "Hi! I'm Albert, a passionate educator with over 8 years of experience teaching university-level Physics and Calculus. I focus on conceptual understanding and real-world application of formulas, helping students build confidence in problem-solving.",
      bullets: [
        "Intuitive explanations of complex physical concepts",
        "Interactive math problem-solving sessions",
        "Tailored test preparation for AP/SAT tests",
      ],
      skills: ["Classical Mechanics", "Calculus I & II", "Electromagnetism", "Algebra & Geometry", "Linear Algebra", "Physics Lab Prep"],
      credentials: ["BS Physics, Stanford University", "MS Applied Mathematics, UC Berkeley"],
    },
    "2": {
      title: "Health Coach & Wellness Advisor",
      experience: "5 Years of experience",
      languages: "English, French",
      location: "Austin, TX, USA",
      rate: "$25/hr",
      aboutText: "Hello, I'm Jacob. I teach anatomy, physiology, and nutrition. I believe a healthy mind lives in a healthy body. My classes are structured around practical daily habits and biochemical foundations of health.",
      bullets: [
        "Customized wellness and exercise planning",
        "Anatomy & Physiology fundamentals simplified",
        "Interactive dietary design workshops",
      ],
      skills: ["Anatomy", "Nutritional Science", "Physiology", "Physical Training", "Dietary Planning", "Public Health"],
      credentials: ["BS Kinesiology, UT Austin", "Certified Nutrition Specialist (CNS)"],
    },
    "3": {
      title: "Pure Mathematics Researcher",
      experience: "12 Years of experience",
      languages: "English, German",
      location: "Boston, MA, USA",
      rate: "$45/hr",
      aboutText: "Hi, I'm Floyd. I specialize in pure mathematics, number theory, and advanced algebra. My goal is to make math beautiful and understandable, from middle school math to graduate level algebra.",
      bullets: [
        "Logical proof formulation workshops",
        "Advanced calculus and algebra problem sets",
        "Engaging explanations of number theory concepts",
      ],
      skills: ["Number Theory", "Abstract Algebra", "Real Analysis", "Topology", "Discrete Mathematics", "Combinatorics"],
      credentials: ["BS Mathematics, MIT", "PhD Mathematics, Harvard University"],
    },
    "4": {
      title: "Concert Pianist & Music Theorist",
      experience: "10 Years of experience",
      languages: "English, Italian",
      location: "New York, NY, USA",
      rate: "$40/hr",
      aboutText: "Hi! I'm Robert, a concert pianist and composition tutor. I teach classical piano technique, music theory, and history. I work with beginners to advanced musicians aiming to refine their performance.",
      bullets: [
        "Classical and modern piano instruction",
        "Music theory and composition feedback",
        "Audition and performance preparation support",
      ],
      skills: ["Classical Piano", "Music Theory", "Ear Training", "Sight Reading", "Music Composition", "Jazz Piano"],
      credentials: ["BM Piano Performance, Juilliard School", "MM Music Theory, Juilliard School"],
    },
    "5": {
      title: "Environmental Scientist & Ecologist",
      experience: "6 Years of experience",
      languages: "English, Portuguese",
      location: "Seattle, WA, USA",
      rate: "$30/hr",
      aboutText: "Hello! I'm Darlene. I lead environmental science classes focusing on conservation, ecosystem dynamics, and climate policies. I combine scientific theory with local community case studies.",
      bullets: [
        "Ecology and ecosystem study guides",
        "Climate change policy analysis",
        "Practical environmental fieldwork methods",
      ],
      skills: ["Ecology", "Climate Science", "Environmental Science", "Conservation Biology", "GIS Mapping", "Botany"],
      credentials: ["BS Environmental Science, UW Seattle", "MS Ecology, Oregon State University"],
    },
    "6": {
      title: "Film Director & Screenwriter",
      experience: "7 Years of experience",
      languages: "English, Spanish",
      location: "Los Angeles, CA, USA",
      rate: "$38/hr",
      aboutText: "Hi! I'm Leslie, an independent filmmaker. I teach screenplay writing, cinematography, and post-production editing. My classes are highly practical, guiding students from script to final screen.",
      bullets: [
        "Screenplay drafting and formatting",
        "Cinematography and camera guidance",
        "Video editing and color grading tutorials",
      ],
      skills: ["Screenwriting", "Directing", "Cinematography", "Premiere Pro & DaVinci", "Film Theory", "Storyboarding"],
      credentials: ["BFA Film & Television, NYU Tisch", "MFA Film Production, USC Cinematic Arts"],
    },
    "7": {
      title: "Applied Economics Professor & Consultant",
      experience: "9 Years of experience",
      languages: "English, Vietnamese",
      location: "Boston, MA, USA",
      rate: "$42/hr",
      aboutText: "Hi! I'm Savannah. I teach microeconomics, macroeconomics, and financial markets. My goal is to make economic theory intuitive by studying current real-world market events and policies.",
      bullets: [
        "Interactive data-driven lessons",
        "Case studies on global financial trends",
        "Exam prep for AP Economics and College level courses",
      ],
      skills: ["Microeconomics", "Macroeconomics", "Financial Analysis", "Econometrics", "Game Theory", "Public Policy"],
      credentials: ["BS Economics, Yale University", "MS Economics, London School of Economics"],
    },
  };

  const defaultDetails = {
    title: "Qualified Educator & Instructor",
    experience: "5 Years of experience",
    languages: "English",
    location: "United States",
    rate: "$30/hr",
    aboutText: `Hi! I'm ${request.name}, and I'm passionate about teaching ${request.subject}. I focus on creating a supportive and interactive learning environment where students can master concepts and succeed.`,
    bullets: [
      "Customized lesson plans based on student goals",
      "Interactive practice and real-time feedback",
      "Comprehensive test and exam preparation",
    ],
    skills: request.subject.split(", ").concat(["Curriculum Design", "Student Assessment"]),
    credentials: [`Bachelor's Degree in ${request.subject.split(", ")[0] || "Education"}`],
  };

  const details = profileDetailsMap[request.id] || defaultDetails;

  const handleApproveAction = () => {
    if (onApprove) {
      onApprove(request.id);
    }
  };

  const handleRejectAction = () => {
    if (onReject) {
      onReject(request.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white rounded-[16px] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
          <h3 className="text-xl font-bold text-gray-900 font-sans">
            Teacher request details
          </h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-red-500 transition-all cursor-pointer"
            title="Close details"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Card Header Section */}
        <div className="w-full bg-white border border-[#F2F4F7] rounded-[16px] p-5 shadow-[0px_1px_2px_rgba(16,24,40,0.05)] flex flex-col sm:flex-row gap-5 items-start sm:items-center mb-6">
          {/* Large Square Photo */}
          <div className="w-32 h-32 rounded-[12px] overflow-hidden bg-[#E8F8F0] shrink-0 border border-gray-100">
            <img
              src={request.image}
              alt={request.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* User Profile Info */}
          <div className="flex-1 space-y-2.5">
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="text-xl font-bold text-gray-900 font-sans leading-tight">
                {request.name}
              </h4>
              <span
                className="w-4 h-4 rounded-full bg-[#1570EF] flex items-center justify-center text-white"
                title="Verified applicant"
              >
                <Check className="w-2.5 h-2.5 stroke-[4px]" />
              </span>
            </div>
            <p className="text-sm text-gray-600 font-medium font-sans">
              {details.title}
            </p>

            {/* Info rows */}
            <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-gray-500 font-sans">
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-gray-400 shrink-0" />
                <span>{details.experience}</span>
              </div>
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-gray-400 shrink-0" />
                <span>{details.languages}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                <span>{details.location}</span>
              </div>
            </div>

            {/* Rate */}
            <div className="flex items-baseline gap-1 pt-1">
              <span className="text-xs text-gray-500 font-sans">From</span>
              <span className="text-xl font-bold text-[#101828] font-sans">
                {details.rate}
              </span>
            </div>
          </div>
        </div>

        {/* Details Content */}
        <div className="space-y-6">
          {/* About Me Section */}
          <div className="space-y-2">
            <h5 className="text-[16px] font-bold text-gray-900 font-sans">
              About Me
            </h5>
            <p className="text-sm text-[#475467] leading-relaxed font-sans">
              {details.aboutText}
            </p>
            <ul className="list-disc pl-5 text-sm text-[#475467] space-y-1.5 font-sans pt-1">
              {details.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </div>

          {/* Teaching Skill Section */}
          <div className="space-y-3">
            <h5 className="text-[16px] font-bold text-gray-900 font-sans">
              Teaching Skill
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {details.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-[#F4FDF8] border border-[#ECFDF3] rounded-[8px] px-3.5 py-2 text-sm text-[#344054] font-medium font-sans"
                >
                  <BadgeCheck className="w-4 h-4 text-[#E27E36] shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Credentials & Experience Section */}
          <div className="space-y-3 pb-2">
            <h5 className="text-[16px] font-bold text-gray-900 font-sans">
              Credentials & Experience
            </h5>
            <div className="space-y-2.5">
              {details.credentials.map((cred, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 bg-[#F1F3F5] rounded-[8px] p-3 text-sm text-gray-950 font-medium font-sans border border-transparent"
                >
                  <GraduationCap className="w-5 h-5 text-[#079455] shrink-0" />
                  <span>{cred}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-4 mt-8 pt-4 border-t border-gray-100">
          <button
            onClick={handleRejectAction}
            className="flex-1 bg-white border border-[#D92D20] text-[#D92D20] rounded-[8px] py-3 text-sm font-semibold hover:bg-[#FEF2F2] transition-colors focus:outline-none cursor-pointer text-center"
          >
            Reject
          </button>
          <button
            onClick={handleApproveAction}
            className="flex-1 bg-[#132B25] text-white rounded-[8px] py-3 text-sm font-semibold hover:bg-[#0B251E] transition-colors focus:outline-none cursor-pointer text-center"
          >
            Approved
          </button>
        </div>
      </div>
    </div>
  );
};

export default TeacherRequestDetails;
