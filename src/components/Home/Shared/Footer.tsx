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
              {/* Instagram */}
              <a href="https://instagram.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              {/* X (Twitter) */}
              <a href="https://x.com" className="text-[#D1D5DB] hover:text-[#ED8A37] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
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
