import { Link, useNavigate } from "react-router-dom";
import forgotPasswordImg from "@/assets/auth/forgotpassword/forgotpasswordimg.png";
import MotionWrapper from "@/components/Shared/MotionWrapper";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/reset-password");
  };
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 font-sans overflow-hidden">
      <div className="max-w-[1000px] w-full grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Side - Image */}
        <MotionWrapper
          direction="right"
          className="hidden md:block w-full h-[600px]"
        >
          <img
            src={forgotPasswordImg}
            alt="Forgot Password"
            className="w-full h-full object-cover rounded-[16px]"
          />
        </MotionWrapper>

        {/* Right Side - Form */}
        <MotionWrapper
          direction="left"
          delay={0.2}
          className="w-full bg-[#FAFAFA] border border-gray-200 rounded-[16px] p-8 lg:p-10 flex flex-col justify-center"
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
                placeholder="ia.turjo18@gmial.com"
                className="w-full bg-[#EEF2F6] border-none text-[#334155] rounded-[10px] px-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-[#0B2117]/20 placeholder:text-gray-400 text-[15px]"
              />
            </div>

            {/* Submit Button */}
            <button className="w-full bg-[#0B251C] hover:bg-[#081811] text-white py-3.5 rounded-[10px] font-medium text-[15px] transition-colors mt-2 cursor-pointer">
              Send an email
            </button>
          </form>

          {/* Links */}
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
