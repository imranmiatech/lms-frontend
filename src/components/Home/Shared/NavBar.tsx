import React from "react";
import { NavLink, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
import logo from "@/assets/daanklerk/icon/logo.png";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Teacher", path: "/teacher" },
  { label: "Course", path: "/course" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const socialLinks = [
  { href: "#", label: "Facebook", icon: FaFacebookF },
  { href: "#", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "#", label: "YouTube", icon: FaYoutube },
];

const PRIMARY = "#061A14";
const HOVER = "#0B2A21";

const NavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
        <div className="bg-white/90 backdrop-blur-xl border border-[rgba(6,26,20,0.15)] rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img src={logo} alt="Logo" className="h-10 md:h-11 w-auto" />
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? `bg-[${PRIMARY}] text-[#E6F4EF]`
                        : "text-[#0F172A] hover:bg-[#E6F4EF] hover:text-[#061A14]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/login">
                <Button
                  variant="ghost"
                  className="h-11 rounded-xl px-6 text-sm font-semibold text-[#061A14] hover:bg-[#E6F4EF] hover:text-[#061A14]"
                >
                  Log In
                </Button>
              </Link>

              <Link to="/course">
                <Button className="h-11 rounded-xl px-6 text-sm font-semibold text-white bg-[#061A14] shadow-[0_10px_25px_rgba(6,26,20,0.25)] hover:bg-[#0B2A21] hover:shadow-[0_14px_35px_rgba(6,26,20,0.35)]">
                  Find Course
                </Button>
              </Link>
            </div>

            {/* Mobile Button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <AiOutlineClose className="text-2xl text-[#061A14]" />
                ) : (
                  <HiOutlineMenuAlt2 className="text-2xl text-[#061A14]" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[82%] max-w-sm bg-white z-[60] shadow-2xl transition-transform duration-300 lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-5 border-b border-[rgba(6,26,20,0.15)]">
            <img src={logo} alt="Logo" className="h-9" />

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(false)}
            >
              <AiOutlineClose className="text-2xl text-[#061A14]" />
            </Button>
          </div>

          {/* Links */}
          <div className="flex-1 px-6 py-8 flex flex-col gap-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `px-5 py-3 rounded-xl font-semibold transition ${
                    isActive
                      ? "bg-[#061A14] text-[#E6F4EF]"
                      : "text-[#061A14] hover:bg-[#E6F4EF]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Buttons */}
          <div className="px-6 pb-6 flex flex-col gap-3">
            <Link to="/login">
              <Button
                variant="outline"
                className="w-full h-12 rounded-xl border-[rgba(6,26,20,0.2)] text-[#061A14]"
              >
                Log In
              </Button>
            </Link>

            <Link to="/course">
              <Button className="w-full h-12 rounded-xl bg-[#061A14] text-white hover:bg-[#0B2A21]">
                Find Course
              </Button>
            </Link>
          </div>

          {/* Social */}
          <div className="border-t border-[rgba(6,26,20,0.15)] px-6 py-5 flex justify-center gap-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="w-11 h-11 flex items-center justify-center rounded-full border border-[rgba(6,26,20,0.2)] text-[#061A14] hover:bg-[#061A14] hover:text-white transition"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 bg-black/40 z-50 lg:hidden"
        />
      )}
    </>
  );
};

export default NavBar;
