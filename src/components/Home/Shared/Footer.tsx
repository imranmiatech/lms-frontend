import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { employersLinks, jobSeekersLinks, legalLinks } from "./footerLinks";

import brandLogo from "@/assets/daanklerk/icon/logo.png";
import footerBackground from "@/assets/daanklerk/photo/footerbacground.svg";

import { MdOutlineEmail } from "react-icons/md";
import { MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <motion.footer
      className="relative overflow-hidden text-gray-700"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Layer (Figma Accurate) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.25,
          backgroundImage: `url(${footerBackground})`,
          backgroundRepeat: "no-repeat",
          backgroundColor: "lightgray",
          backgroundPosition: "-142px -0.191px",
          backgroundSize: "119.722% 197.624%",
          zIndex: 0,
        }}
      />

      {/* Soft overlay for readability */}
      <div className="absolute inset-0 bg-white/60 pointer-events-none z-[1]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-8 py-16">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <img src={brandLogo} alt="Logo" className="w-16 h-16" />

            <p className="text-sm leading-relaxed text-gray-600">
              Connecting students with expert teachers for live, interactive
              learning experiences.
            </p>
          </motion.div>

          {/* Job Seekers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wide text-gray-900">
              Job Seekers
            </h4>

            <ul className="space-y-3 text-sm">
              {jobSeekersLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.to}
                    className="text-gray-600 hover:text-green-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Employers */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wide text-gray-900">
              Employers
            </h4>

            <ul className="space-y-3 text-sm">
              {employersLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    to={link.to}
                    className="text-gray-600 hover:text-green-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="mb-5 text-sm font-semibold uppercase tracking-wide text-gray-900">
              Contact
            </h4>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <MdOutlineEmail className="text-green-600" />
                <a
                  href="mailto:support@farmconnect.com"
                  className="text-gray-600 hover:text-green-600"
                >
                  support@farmconnect.com
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={16} className="text-green-600" />
                <a
                  href="tel:1800FARMCONNECT"
                  className="text-gray-600 hover:text-green-600"
                >
                  1-800-FARM-CONNECT
                </a>
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-green-600" />
                <span className="text-gray-600">123 Agriculture Way, USA</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>© 2025 FarmConnect. All rights reserved.</p>

          <div className="flex gap-5">
            {legalLinks.map((link, idx) => (
              <Link
                key={idx}
                to={link.to}
                className="text-gray-500 hover:text-green-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
