import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import brandLogo from "@/assets/daanklerk/icon/logo.png";
import footerBackground from "@/assets/footer/footerimg.png";
import { useSubscribeNewsletterMutation } from "@/redux/features/admin/adminSubscribtion/adminSubscribtionApi";
import { toast } from "sonner";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribeNewsletter, { isLoading }] = useSubscribeNewsletterMutation();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      await subscribeNewsletter({ email }).unwrap();
      toast.success("Thank you for subscribing!");
      setEmail("");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to subscribe. Please try again.");
    }
  };
  return (
    <motion.footer
      className="relative overflow-hidden bg-[#111111]"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Layer with blur */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url(${footerBackground})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          filter: "blur(4px)",
          opacity: 0.6,
          zIndex: 0,
        }}
      />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none z-[1]" />

      {/* Content */}
      <div className="relative z-10 container max-w-[1200px] mx-auto px-6 lg:px-0 py-16 pb-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Info - Spans 4 cols */}
          <div className="lg:col-span-4 space-y-6">
            <img src={brandLogo} alt="Logo" className="w-[120px] h-auto" />
            <p className="text-[16px] leading-relaxed text-[#D1D5DB] max-w-[280px]">
              Connecting students with expert teachers for live, interactive
              learning experiences.
            </p>
          </div>

          {/* Platform - Spans 2 cols */}
          <div className="lg:col-span-2">
            <h4 className="mb-6 text-[17px] font-medium text-[#9CA3AF]">
              Platform
            </h4>
            <ul className="space-y-4 text-[15px]">
              <li>
                <Link to="/teachers" className="text-white hover:text-[#ED8A37] transition-colors">
                  Find Teachers
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-white hover:text-[#ED8A37] transition-colors">
                  Browse Courses
                </Link>
              </li>
              <li>
                <Link to="/teachers" className="text-white hover:text-[#ED8A37] transition-colors">
                  Become a Teacher
                </Link>
              </li>
              <li>
                <Link
                  to="/#upcoming-group-classes"
                  onClick={() => {
                    const element = document.getElementById("upcoming-group-classes");
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="text-white hover:text-[#ED8A37] transition-colors"
                >
                  Group Classes & Course
                </Link>
              </li>
            </ul>
          </div>

          {/* Reach - Spans 2 cols */}
          <div className="lg:col-span-2">
            <h4 className="mb-6 text-[17px] font-medium text-[#9CA3AF]">
              Reach
            </h4>
            <ul className="space-y-4 text-[15px]">
              <li>
                <Link to="/about" className="text-white hover:text-[#ED8A37] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white hover:text-[#ED8A37] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="text-white hover:text-[#ED8A37] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-white hover:text-[#ED8A37] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay up to date - Spans 4 cols */}
          <div className="lg:col-span-4">
            <h4 className="mb-6 text-[17px] font-medium text-[#9CA3AF]">
              Stay up to date
            </h4>
            
            <form onSubmit={handleSubscribe} className="relative bg-white rounded-[8px] p-1.5 flex items-center shadow-sm w-full max-w-[360px] mb-10 border border-gray-200">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 min-w-0 bg-transparent border-none outline-none px-2 sm:px-3 text-[#111111] text-[14px] placeholder:text-[#9CA3AF]"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#0B231B] hover:bg-[#0A261D] text-white text-[14px] font-medium px-4 sm:px-6 py-2 rounded-[6px] transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
              >
                {isLoading ? "Subscribing..." : "Subscribe"}
              </button>
            </form>

            <div className="flex items-center gap-6">
              {/* X (Twitter) */}
              <a href="https://x.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="https://facebook.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3 8h-1.35c-.538 0-.65.221-.65.778v1.222h2l-.209 2h-1.791v7h-3v-7h-2v-2h2v-2.308c0-1.769.931-2.692 3.029-2.692h1.971v3z"/>
                </svg>
              </a>
              {/* GitHub */}
              <a href="https://github.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              {/* Dribbble */}
              <a href="https://dribbble.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm8.414 7.64c.732 1.258 1.168 2.732 1.168 4.305 0 1.196-.254 2.336-.713 3.371-1.077-.384-3.953-1.328-6.195-1.353-.298-1.516-.689-3.031-1.189-4.516 3.037-1.246 5.626-1.554 6.929-1.807zm-4.733-4.22c1.782 1.22 3.125 2.977 3.82 5.03-1.21.226-4.068.562-7.391 2.01-.892-1.637-1.884-3.21-2.975-4.708 2.083-1.01 4.398-1.674 6.546-2.332zm-8.814-1.233c1.072-.81 2.417-1.326 3.882-1.42 1.849-.118 3.659.395 5.174 1.341-2.072.645-4.316 1.282-6.321 2.254-1.107-1.518-2.327-3.153-3.666-4.836 2.656-.05 5.617.513 8.351 1.761zm-4.103 2.087c2.146.402 5.093 1.127 7.781 2.981 1.096 1.503 2.096 3.084 2.994 4.731-1.673.744-4.809 1.956-8.232 1.83-1.173-.043-2.274-.234-3.242-.49-.408-1.123-.637-2.344-.637-3.608 0-2.046.54-3.963 1.458-5.597h-.011v.004-.005h.001-.002zm1.611 11.235c.983.3 2.149.522 3.392.569 3.551.134 6.848-1.125 8.618-1.93.523 1.638.868 3.308 1.175 4.887-2.181 1.52-4.857 2.42-7.731 2.42-3.327 0-6.335-1.365-8.497-3.568.966-.757 2.012-1.528 3.043-2.378z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4 text-[15px]">
          <p className="text-[#D1D5DB]">
            © Copyright. All Rights Reserved.
          </p>
          <p className="text-[#E3883C]">
            @BRAENS
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
