import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import resetImg from "@/assets/auth/resetpassword/resetimg.png";
import { EyeOff, Eye } from "lucide-react";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { email?: string; otp?: string } | null;
  const email = state?.email;
  const otp = state?.otp;

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  // Guard: if email/otp not in state, redirect to forgot-password
  useEffect(() => {
    if (!email || !otp) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, otp, navigate]);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    try {
      const res = await resetPassword({
        email: email!,
        otp: otp!,
        newPassword,
      }).unwrap();
      toast.success(res.message || "Password reset successful!");
      navigate("/login");
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || "Failed to reset password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden">
      <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        
        {/* Left Side - Image */}
        <MotionWrapper direction="right" className="hidden md:block w-full h-[600px]">
          <img 
            src={resetImg} 
            alt="Create new password" 
            className="w-full h-full object-cover rounded-[16px]"
          />
        </MotionWrapper>

        {/* Right Side - Form */}
        <MotionWrapper direction="left" delay={0.2} className="w-full bg-[#FAFAFA] border border-gray-200 rounded-[16px] p-8 lg:p-10 flex flex-col justify-center">
          <h2 className="text-[28px] lg:text-[32px] font-semibold text-[#111111] mb-8">
            Create new password
          </h2>

          <form className="space-y-6" onSubmit={handleResetPassword}>
            
            {/* New Password */}
            <div className="space-y-2 relative">
              <label className="text-[15px] text-[#111111]">
                Password
              </label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="********"
                  required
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

            {/* Confirm New Password */}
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
                  required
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

            {/* Submit Button */}
            <button
              disabled={isLoading}
              className="w-full bg-[#0B251C] hover:bg-[#081811] text-white py-3.5 rounded-[10px] font-medium text-[15px] transition-colors mt-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Resetting..." : "Reset password"}
            </button>
          </form>

        </MotionWrapper>
      </div>
    </div>
  );
};

export default ResetPassword;

