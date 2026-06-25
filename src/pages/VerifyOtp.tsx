import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import forgotPasswordImg from "@/assets/auth/forgotpassword/forgotpasswordimg.png";
import MotionWrapper from "@/components/Shared/MotionWrapper";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useForgotPasswordMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";

const VerifyOtp = () => {
  const [otp, setOtp] = useState("");
  const [resendCountdown, setResendCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const email: string | undefined = (location.state as { email?: string })?.email;

  const [forgotPassword, { isLoading: isResending }] = useForgotPasswordMutation();

  // Guard: if no email in state, redirect back
  useEffect(() => {
    if (!email) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, navigate]);

  // Countdown timer
  useEffect(() => {
    if (resendCountdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setTimeout(() => setResendCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendCountdown]);

  const handleResend = useCallback(async () => {
    if (!email || !canResend) return;
    try {
      const res = await forgotPassword({ email }).unwrap();
      toast.success(res.message || "OTP resent to your email");
      setOtp("");
      setResendCountdown(60);
      setCanResend(false);
    } catch (err: unknown) {
      const error = err as { data?: { message?: string } };
      toast.error(error?.data?.message || "Failed to resend OTP.");
    }
  }, [email, canResend, forgotPassword]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast.error("Please enter the complete 6-digit OTP.");
      return;
    }
    // Pass email + otp to reset-password page via router state
    navigate("/reset-password", { state: { email, otp } });
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden">
      <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

        {/* Left Side - Image */}
        <MotionWrapper direction="right" className="hidden md:block w-full h-[600px]">
          <img
            src={forgotPasswordImg}
            alt="Verify OTP"
            className="w-full h-full object-cover rounded-2xl"
          />
        </MotionWrapper>

        {/* Right Side - Form */}
        <MotionWrapper
          direction="left"
          delay={0.2}
          className="w-full bg-[#FAFAFA] border border-gray-200 rounded-2xl p-8 lg:p-10 flex flex-col justify-center"
        >
          <h2 className="text-[28px] lg:text-[32px] font-semibold text-[#111111] mb-2">
            Verify OTP
          </h2>
          <p className="text-[14.5px] text-[#6B7280] mb-8">
            We've sent a 6-digit code to{" "}
            <span className="font-medium text-[#111111]">{email}</span>
          </p>

          <form className="space-y-6" onSubmit={handleVerify}>
            {/* OTP Input */}
            <div className="space-y-3">
              <label className="text-[15px] text-[#111111]">Enter OTP</label>
              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={setOtp}
                  pattern={REGEXP_ONLY_DIGITS}
                >
                  <InputOTPGroup className="gap-2 sm:gap-3">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <InputOTPSlot
                        key={i}
                        index={i}
                        className="
                          h-12 w-12 sm:h-14 sm:w-14
                          text-[18px] font-semibold text-[#111111]
                          bg-[#EEF2F6] border border-gray-200 rounded-[10px]
                          first:rounded-l-[10px] last:rounded-r-[10px]
                          data-[active=true]:border-[#0B251C] data-[active=true]:ring-2 data-[active=true]:ring-[#0B2117]/20
                          shadow-none
                        "
                      />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              </div>
            </div>

            {/* Resend */}
            <div className="text-center text-[14px] text-[#6B7280]">
              Didn't receive the code?{" "}
              {canResend ? (
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={isResending}
                  className="text-[#E68A45] font-medium hover:underline cursor-pointer disabled:opacity-60"
                >
                  {isResending ? "Resending..." : "Resend OTP"}
                </button>
              ) : (
                <span className="text-[#0B251C] font-medium">
                  Resend in{" "}
                  <span className="tabular-nums">{resendCountdown}s</span>
                </span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={otp.length !== 6}
              className="w-full bg-[#0B251C] hover:bg-[#081811] text-white py-3.5 rounded-[10px] font-medium text-[15px] transition-colors mt-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Verify OTP
            </button>
          </form>

          <div className="mt-8 text-center text-[14.5px] text-[#6B7280]">
            <Link
              to="/forgot-password"
              className="text-[#E68A45] font-medium hover:underline"
            >
              ← Back to Forgot Password
            </Link>
          </div>
        </MotionWrapper>
      </div>
    </div>
  );
};

export default VerifyOtp;
