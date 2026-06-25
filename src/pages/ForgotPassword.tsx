import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import forgotPasswordImg from "@/assets/auth/forgotpassword/forgotpasswordimg.png";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import { useForgotPasswordMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      const res = await forgotPassword({ email }).unwrap();
      toast.success(res.message || "OTP sent to your email");
      navigate("/verify-otp", { state: { email } });
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || "Failed to send OTP. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden">
      <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        <MotionWrapper
          direction="right"
          className="hidden md:block w-full h-[600px]"
        >
          <img
            src={forgotPasswordImg}
            alt="Forgot Password"
            className="w-full h-full object-cover rounded-2xl"
          />
        </MotionWrapper>

        <MotionWrapper
          direction="left"
          delay={0.2}
          className="w-full bg-[#FAFAFA] border border-gray-200 rounded-2xl p-8 lg:p-10 flex flex-col justify-center"
        >
          <h2 className="text-[28px] lg:text-[32px] font-semibold text-[#111111] mb-8">
            Forgot Password
          </h2>

          <form className="space-y-6" onSubmit={handleSendEmail}>
            {/* Email */}
            <div className="space-y-2">
              <label className="text-[15px] text-[#111111]">E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ia.turjo18@gmail.com"
                required
                className="w-full bg-[#EEF2F6] border-none text-[#334155] rounded-[10px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 placeholder:text-gray-400 text-[15px]"
              />
            </div>

            <button
              disabled={isLoading}
              className="w-full bg-[#0B251C] hover:bg-[#081811] text-white py-3.5 rounded-[10px] font-medium text-[15px] transition-colors mt-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Sending..." : "Send an email"}
            </button>
          </form>

          <div className="mt-8 text-center text-[14.5px] text-[#6B7280]">
            Have an account?{" "}
            <Link
              to="/signup"
              className="text-[#E68A45] font-medium hover:underline"
            >
              Create account
            </Link>
          </div>
        </MotionWrapper>
      </div>
    </div>
  );
};

export default ForgotPassword;
