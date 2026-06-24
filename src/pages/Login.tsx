import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import loginImg from "@/assets/auth/login/loginimg.png";
import { EyeOff, Eye } from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import { toast } from "sonner";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden">
      <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Side - Image */}
        <MotionWrapper direction="right" className="hidden md:block w-full h-[650px]">
          <img 
            src={loginImg} 
            alt="Log in" 
            className="w-full h-full object-cover rounded-[16px]"
          />
        </MotionWrapper>

        {/* Right Side - Form */}
        <MotionWrapper direction="left" delay={0.2} className="w-full bg-[#FAFAFA] border border-gray-200 rounded-[16px] p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="text-[28px] lg:text-[32px] font-semibold text-[#111111] mb-8">
            Log in your account
          </h2>

          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              if (!email || !password) return;
              login({ email, password })
                .unwrap()
                .then((res) => {
                  toast.success(res?.message || "Login successful");
                  const user = res?.user;
                  const userRole = (user?.role || "").toString().toLowerCase();
                  if (userRole.includes("student")) {
                    navigate("/student");
                  } else if (userRole.includes("teacher") || userRole.includes("tutor")) {
                    navigate("/teacher");
                  } else {
                    navigate("/admin-dashboard");
                  }
                })
                .catch((err) => {
                  console.error("Login failed", err);
                  toast.error(err?.data?.message || "Login failed. Please check your credentials.");
                });
            }}
          >
            
            {/* Email */}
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

            {/* Password */}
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

            {/* Forgot Password Link */}
            <div className="flex justify-end pt-1">
              <Link 
                to="/forgot-password" 
                className="text-[14.5px] font-semibold text-[#3B4C46] hover:text-[#0B2117] underline decoration-gray-400 hover:decoration-[#0B2117] transition-colors"
              >
                Forgot password
              </Link>
            </div>

            {/* Submit Button */}
            <button disabled={isLoading} className="w-full bg-[#0B251C] hover:bg-[#081811] text-white py-3.5 rounded-[10px] font-medium text-[15px] transition-colors mt-6 cursor-pointer">
              {isLoading ? "Logging in..." : "Log in"}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-8 text-center text-[14.5px] text-[#6B7280]">
            Don't have an account? <Link to="/signup" className="text-[#E68A45] font-medium hover:underline">Create account</Link>
          </div>

        </MotionWrapper>
      </div>
    </div>
  );
};

export default Login;
