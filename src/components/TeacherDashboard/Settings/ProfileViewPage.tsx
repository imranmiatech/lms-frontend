import { useNavigate } from "react-router-dom";

interface ProfileViewPageProps {
  profileData: {
    name: string;
    bio: string;
    location: string;
    rating: number;
    reviews: number;
    experience: string;
    lessonsCompleted: string;
    languages: string;
    price: string;
    aboutMe: string;
    skills: string[];
    credentials: { degree: string; school: string }[];
    photoUrl: string;
  };
}

export default function ProfileViewPage({ profileData }: ProfileViewPageProps) {
  const navigate = useNavigate();

  return (
    <div className="flex gap-6 p-6">
      {/* Left Card */}
      <div className="w-72 shrink-0 bg-white rounded-2xl border border-gray-200 p-6 flex flex-col items-center text-center">
        <img
          src={profileData.photoUrl || "https://i.pravatar.cc/120?img=47"}
          alt="Profile"
          className="w-28 h-28 rounded-xl object-cover mb-4"
        />
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-[17px] font-bold text-gray-900">
            {profileData.name || "Sarah John"}
          </span>
          <span className="text-blue-500">✓</span>
        </div>
        <p className="text-[13px] text-gray-500 mb-3">
          {profileData.bio ||
            "Senior Software Engineer & Programming Instructor"}
        </p>
        <div className="flex items-center gap-1 text-[13px] text-gray-500 mb-3">
          <span>📍</span>
          <span>{profileData.location || "San Francisco, CA, USA"}</span>
        </div>
        <div className="flex items-center gap-1 mb-5">
          <span className="text-yellow-400 text-[14px]">★★★★★</span>
          <span className="text-[14px] font-bold text-gray-800">
            {profileData.rating || "4.8"}
          </span>
          <span className="text-[13px] text-gray-400">
            ({profileData.reviews || "112"} reviews)
          </span>
        </div>
        <div className="w-full space-y-2.5 text-left mb-5">
          <div className="flex items-center gap-2 text-[13px] text-gray-600">
            <span>🎓</span>
            <span>{profileData.experience || "8 Years of experience"}</span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-gray-600">
            <span>📚</span>
            <span>
              {profileData.lessonsCompleted || "200+ Lessons completed"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-gray-600">
            <span>🌐</span>
            <span>{profileData.languages || "English, Hindi, Arabic"}</span>
          </div>
        </div>
        <div className="w-full mb-5 text-left">
          <p className="text-[12px] text-gray-400 mb-1">From</p>
          <p className="text-[22px] font-bold text-gray-900">
            {profileData.price || "$29/hr"}
          </p>
        </div>
        <button
          onClick={() => navigate("/teacher/settings/edit/basic-info")}
          className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-xl text-[14px] font-semibold transition-colors"
        >
          Edit Profile
        </button>
      </div>

      {/* Right Content */}
      <div className="flex-1 bg-white rounded-2xl border border-gray-200 p-6">
        {/* About / Availability tabs */}
        <div className="flex gap-6 border-b border-gray-200 mb-6">
          <button className="pb-3 text-[15px] font-semibold text-gray-900 border-b-2 border-gray-900 -mb-px">
            About
          </button>
          <button className="pb-3 text-[15px] font-medium text-gray-400 hover:text-gray-600 transition-colors">
            Availability
          </button>
        </div>

        {/* About Me */}
        <h3 className="text-[18px] font-bold text-gray-900 mb-3">About Me</h3>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-4">
          {profileData.aboutMe ||
            "Hi! I'm David, a full-stack developer with over 10 years of experience in the tech industry. I've worked at companies like Google and Microsoft, and I'm passionate about teaching others to code. I specialize in JavaScript, React, Node.js, and Python. My teaching style is hands-on and project-based - we'll build real applications together while learning fundamental concepts. Whether you're a complete beginner or looking to level up your skills, I'll create a personalized learning plan tailored to your goals and pace."}
        </p>
        <ul className="list-disc list-inside space-y-1 mb-6 text-[14px] text-gray-600">
          <li>Project-based learning with real-world applications</li>
          <li>Step-by-step explanations with visual diagrams</li>
          <li>Code reviews and best practices feedback</li>
        </ul>

        {/* Teaching Skills */}
        <h3 className="text-[18px] font-bold text-gray-900 mb-3">
          Teaching Skill
        </h3>
        <div className="grid grid-cols-2 gap-2 mb-6">
          {(profileData.skills.length > 0
            ? profileData.skills
            : [
                "JavaScript & ES6+",
                "React & Next.js",
                "Node.js & Express",
                "Python & Django",
                "Database Design (SQL & NoSQL)",
                "Git & Version Control",
                "API Development",
                "Algorithm & Data Structures",
              ]
          ).map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2 bg-green-50 rounded-lg px-3 py-2.5"
            >
              <span className="text-green-500 text-[14px]">✓</span>
              <span className="text-[13px] text-gray-700 font-medium">
                {skill}
              </span>
            </div>
          ))}
        </div>

        {/* Credentials */}
        <h3 className="text-[18px] font-bold text-gray-900 mb-3">
          Credentials & Experience
        </h3>
        <div className="space-y-2 mb-6">
          {(profileData.credentials.length > 0
            ? profileData.credentials
            : [
                {
                  degree: "BS Computer Science",
                  school: "Stanford University",
                },
                {
                  degree: "MS Computer Science",
                  school: "Stanford University",
                },
              ]
          ).map((c, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3"
            >
              <span className="text-gray-500">🎓</span>
              <span className="text-[14px] text-gray-700 font-medium">
                {c.degree}, {c.school}
              </span>
            </div>
          ))}
        </div>

        {/* Intro Video */}
        <div className="relative rounded-xl overflow-hidden bg-gray-800 h-48 flex items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&auto=format&fit=crop&q=60"
            alt="Intro Video"
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
          <button className="relative z-10 w-14 h-14 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
            <span className="text-gray-800 text-xl ml-1">▶</span>
          </button>
        </div>
      </div>
    </div>
  );
}
