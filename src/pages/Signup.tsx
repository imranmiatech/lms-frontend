import { useState } from "react";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import { Link, useNavigate } from "react-router-dom";
import brandLogo from "@/assets/brand_logo.png";
import createAccountImg from "@/assets/auth/registration/createAccountImg.png";
import { GraduationCap, Presentation, EyeOff, Eye } from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import { toast } from "sonner";

const Signup = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<"student" | "teacher" | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [register, { isLoading }] = useRegisterMutation();
  
  // Step 2 state
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleContinue = () => {
    if (selectedRole) {
      setStep(2);
    }
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyChecked) {
      toast.error("Please accept the privacy policy to continue");
      return;
    }

    if (!fullName || !email || !password) {
      toast.error("Please fill all required fields");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Password and confirm password do not match");
      return;
    }

    const roleValue = selectedRole === "teacher" ? "teacher" : "student";

    register({ fullName: fullName, email, password, role: roleValue })
      .unwrap()
      .then((res) => {
        toast.success(res?.message || "Registration successful! Please log in.");
        if (selectedRole === "teacher") {
          navigate("/teacher-setup");
        } else {
          navigate("/login");
        }
      })
      .catch((err: any) => {
        const serverMessage = err?.data?.message || err?.error || "Registration failed. Please try again later.";
        toast.error(serverMessage);
      });
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-white flex flex-col relative font-sans overflow-hidden">
        {/* Top Right Logo */}
        <MotionWrapper direction="down" delay={0.1} className="absolute top-6 right-8">
          <img src={brandLogo} alt="Braens Logo" className="w-24 sm:w-28 h-auto" />
        </MotionWrapper>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-20">
          <div className="w-full max-w-[550px] flex flex-col items-center">
            
            <MotionWrapper direction="up" className="w-full flex flex-col items-center">
              <h1 className="text-[32px] sm:text-[36px] font-semibold text-[#111111] mb-3">
                Create Account
              </h1>
              <p className="text-[#6B7280] text-[15.5px] text-center mb-10 max-w-[440px] leading-relaxed">
                To begin this journey, tell us what type of account you'd be opening.
              </p>
            </MotionWrapper>

            <div className="w-full space-y-5">
              {/* Student Card */}
              <MotionWrapper direction="up" delay={0.2} className="w-full">
                <div 
                  onClick={() => setSelectedRole("student")}
                  className={`w-full flex items-start gap-4 p-5 sm:p-6 rounded-[12px] border-[1px] transition-all cursor-pointer ${
                    selectedRole === "student" 
                      ? "bg-[#EAF0EC] border-[#A1C6A9]" 
                      : "bg-[#F3F4F6] border-transparent hover:bg-gray-100"
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    <GraduationCap 
                      size={28} 
                      className={selectedRole === "student" ? "text-[#0B2117]" : "text-[#4B5563]"} 
                      strokeWidth={1.8}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className={`text-[17px] font-semibold mb-1 ${selectedRole === "student" ? "text-[#0B2117]" : "text-[#111111]"}`}>
                      Join as a Student
                    </h3>
                    <p className="text-[13.5px] text-[#6B7280] leading-[1.6]">
                      Connect with qualified teachers, schedule sessions, & achieve your academic goals through personalized learning support.
                    </p>
                  </div>
                </div>
              </MotionWrapper>

              {/* Teacher Card */}
              <MotionWrapper direction="up" delay={0.3} className="w-full">
                <div 
                  onClick={() => setSelectedRole("teacher")}
                  className={`w-full flex items-start gap-4 p-5 sm:p-6 rounded-[12px] border-[1px] transition-all cursor-pointer ${
                    selectedRole === "teacher" 
                      ? "bg-[#EAF0EC] border-[#A1C6A9]" 
                      : "bg-[#F3F4F6] border-transparent hover:bg-gray-100"
                  }`}
                >
                  <div className="shrink-0 mt-0.5">
                    <Presentation 
                      size={28} 
                      className={selectedRole === "teacher" ? "text-[#0B2117]" : "text-[#4B5563]"} 
                      strokeWidth={1.8}
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className={`text-[17px] font-semibold mb-1 ${selectedRole === "teacher" ? "text-[#0B2117]" : "text-[#111111]"}`}>
                      Join as a Teacher
                    </h3>
                    <p className="text-[13.5px] text-[#6B7280] leading-[1.6]">
                      Share your knowledge, teach students online, manage your classes, and earn by providing educational services.
                    </p>
                  </div>
                </div>
              </MotionWrapper>
            </div>

            <MotionWrapper direction="up" delay={0.4} className="w-full flex justify-center">
              <button 
                onClick={handleContinue}
                disabled={!selectedRole}
                className={`mt-10 px-10 py-3 rounded-[8px] text-[15px] font-medium transition-colors ${
                  selectedRole 
                    ? "bg-[#0B2117] hover:bg-[#0A1A12] text-white cursor-pointer shadow-sm" 
                    : "bg-[#0B2117] opacity-60 text-white cursor-not-allowed"
                }`}
              >
                Continue
              </button>
            </MotionWrapper>

          </div>
        </div>
      </div>
    );
  }

  // Step 2
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden">
      <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Side - Image */}
        <MotionWrapper direction="right" className="hidden md:block w-full h-[700px]">
          <img 
            src={createAccountImg} 
            alt="Create Account" 
            className="w-full h-full object-cover rounded-[16px]"
          />
        </MotionWrapper>

        {/* Right Side - Form */}
        <MotionWrapper direction="left" delay={0.2} className="w-full bg-[#FAFAFA] border border-gray-200 rounded-[16px] p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="text-[28px] lg:text-[32px] font-semibold text-[#111111] mb-8">
            Create account
          </h2>

          <form className="space-y-5" onSubmit={handleCreateAccount}>
            
            <div className="space-y-2">
              <label className="text-[15px] text-[#111111]">
                Full Name *
              </label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Istiak Turjo"
                className="w-full bg-[#EEF2F6] border-none text-[#334155] rounded-[10px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 placeholder:text-gray-400 text-[15px]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[15px] text-[#111111]">
                E-mail
              </label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ia.turjo18@gmial.com"
                className="w-full bg-[#EEF2F6] border-none text-[#334155] rounded-[10px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 placeholder:text-gray-400 text-[15px]"
              />
            </div>

            <div className="space-y-2 relative">
              <label className="text-[15px] text-[#111111]">
                Password
              </label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="w-full bg-[#EEF2F6] border-none text-[#334155] rounded-[10px] px-4 py-3.5 pr-12 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 placeholder:text-gray-400 text-[15px]"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showPassword ? <Eye size={20} strokeWidth={1.5} /> : <EyeOff size={20} strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <div className="space-y-2 relative">
              <label className="text-[15px] text-[#111111]">
                Confirm Password
              </label>
              <div className="relative">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="********"
                  className="w-full bg-[#EEF2F6] border-none text-[#334155] rounded-[10px] px-4 py-3.5 pr-12 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 placeholder:text-gray-400 text-[15px]"
                />
                <button 
                  type="button" 
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 cursor-pointer"
                >
                  {showConfirmPassword ? <Eye size={20} strokeWidth={1.5} /> : <EyeOff size={20} strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <input 
                type="checkbox" 
                id="privacy"
                checked={privacyChecked}
                onChange={(e) => setPrivacyChecked(e.target.checked)}
                className="w-4 h-4 rounded-[4px] border-gray-300 text-[#0B2117] focus:ring-[#0B2117]"
              />
              <label htmlFor="privacy" className="text-[14px] text-[#6B7280]">
                I agree & I accept the <span className="font-semibold text-[#111111]">privacy policy.</span>
              </label>
            </div>

            <button disabled={isLoading} className="w-full bg-[#0B251C] hover:bg-[#081811] text-white py-3.5 rounded-[10px] font-medium text-[15px] transition-colors mt-2 cursor-pointer">
              {isLoading ? "Creating..." : "Create account"}
            </button>
          </form>

          <div className="mt-8 text-center text-[14.5px] text-[#6B7280]">
            Already have an account? <Link to="/login" className="text-[#E68A45] font-medium hover:underline">Log in</Link>
          </div>

        </MotionWrapper>
      </div>
    </div>
  );
};

export default Signup;
