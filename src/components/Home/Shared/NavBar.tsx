import React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { AiOutlineClose } from "react-icons/ai";
import logo from "@/assets/daanklerk/icon/logo.png";
import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { FiLogOut, FiUser, FiLayout } from "react-icons/fi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { logOut } from "@/redux/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks/redux-hook";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Teacher", path: "/teachers" },
  { label: "Course", path: "/courses" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

const socialLinks = [
  { href: "#", label: "Facebook", icon: FaFacebookF },
  { href: "#", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "#", label: "YouTube", icon: FaYoutube },
];

const PRIMARY = "#061A14";

const NavBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  // Get user from Redux store
  const user = useAppSelector((state) => state.auth.user);
  console.log(user);
  const token = useAppSelector((state) => state.auth.token);
  const isAuthenticated = !!token && !!user;

  const handleLogout = () => {
    dispatch(logOut());
    navigate("/");
    setIsMenuOpen(false);
  };

  const getDashboardPath = () => {
    if (!user) return "/dashboard";
    switch (user.role) {
      case "admin":
        return "/admin-dashboard";
      case "tutor":
        return "/teacher";
      case "student":
        return "/student";
      default:
        return "/dashboard";
    }
  };

  const getUserInitials = () => {
    if (!user?.name) return "U";
    return user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getAvatarFallback = () => {
    if (!user?.name) return "👤";
    return getUserInitials();
  };

  // Desktop Auth Buttons / User Menu
  const renderDesktopAuth = () => {
    if (isAuthenticated) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="h-11 rounded-xl px-3 gap-2 text-sm font-semibold text-[#061A14] hover:bg-gray-100 cursor-pointer transition-colors"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src="" />
                <AvatarFallback className="bg-[#061A14] text-white text-xs">
                  {getAvatarFallback()}
                </AvatarFallback>
              </Avatar>

              <span className="max-w-[120px] truncate">
                {user?.role?.split(" ")[0] || "N/A"}
              </span>
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-56 bg-white border border-gray-200 shadow-lg rounded-xl p-1"
          >
            <DropdownMenuLabel className="font-normal px-2 py-2">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none text-gray-900">
                  {user?.name}
                </p>
                <p className="text-sm leading-none font-bold text-gray-600">
                  {user?.email}
                </p>
                <p className="text-sm leading-none font-bold text-gray-600 capitalize mt-1">
                  Role: {user?.role}
                </p>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-gray-200" />

            <DropdownMenuItem
              onClick={() => navigate(getDashboardPath())}
              className="cursor-pointer hover:bg-gray-100 rounded-md px-2 py-2 transition-colors"
            >
              <FiLayout className="mr-2 h-4 w-4" />
              Dashboard
            </DropdownMenuItem>

            {/* <DropdownMenuItem
              onClick={() => navigate("/profile")}
              className="cursor-pointer hover:bg-gray-100 rounded-md px-2 py-2 transition-colors"
            >
              <FiUser className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem> */}

            <DropdownMenuSeparator className="bg-gray-200" />

            <DropdownMenuItem
              onClick={handleLogout}
              className="cursor-pointer hover:bg-red-50 hover:text-red-600 rounded-md px-2 py-2 transition-colors"
            >
              <FiLogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
      <div className="flex items-center gap-4">
        <Link to="/login">
          <Button
            variant="ghost"
            className="h-11 cursor-pointer rounded-xl px-6 text-sm font-semibold text-[#061A14] hover:bg-[#E6F4EF] hover:text-[#061A14]"
          >
            Log In
          </Button>
        </Link>

        <Link to="/signup">
          <Button className="h-11 cursor-pointer rounded-xl px-6 text-sm font-semibold text-white bg-[#061A14] shadow-[0_10px_25px_rgba(6,26,20,0.25)] hover:bg-[#0B2A21] hover:shadow-[0_14px_35px_rgba(6,26,20,0.35)]">
            Get Started
          </Button>
        </Link>
      </div>
    );
  };

  // Mobile Auth Buttons / User Menu
  const renderMobileAuth = () => {
    if (isAuthenticated) {
      return (
        <>
          <div className="flex items-center gap-3 px-5 py-3 bg-[#E6F4EF] rounded-xl mb-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-[#061A14] text-white text-base">
                {getAvatarFallback()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-[#061A14]">{user?.name}</p>
              <p className="text-xs text-gray-600">{user?.email}</p>
              <p className="text-xs text-gray-500 capitalize mt-0.5">
                {user?.role}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              navigate(getDashboardPath());
              setIsMenuOpen(false);
            }}
            className="px-5 py-3 rounded-xl font-semibold transition text-[#061A14] hover:bg-[#E6F4EF] flex items-center gap-3 cursor-pointer"
          >
            <FiLayout className="text-xl" />
            Dashboard
          </button>

          <button
            onClick={() => {
              navigate("/profile");
              setIsMenuOpen(false);
            }}
            className="px-5 py-3 rounded-xl font-semibold transition text-[#061A14] hover:bg-[#E6F4EF] flex items-center gap-3 cursor-pointer"
          >
            <FiUser className="text-xl" />
            Profile
          </button>

          <button
            onClick={handleLogout}
            className="px-5 py-3 rounded-xl font-semibold transition text-red-600 hover:bg-red-50 flex items-center gap-3 cursor-pointer"
          >
            <FiLogOut className="text-xl" />
            Logout
          </button>
        </>
      );
    }

    return (
      <>
        <Link to="/login">
          <Button
            variant="outline"
            className="w-full cursor-pointer h-12 rounded-xl border-[rgba(6,26,20,0.2)] text-[#061A14]"
          >
            Log In
          </Button>
        </Link>

        <Link to="/signup">
          <Button className="w-full cursor-pointer h-12 rounded-xl bg-[#061A14] text-white hover:bg-[#0B2A21]">
            Get Started
          </Button>
        </Link>
      </>
    );
  };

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

            {/* Desktop Auth Section */}
            <div className="hidden lg:block">{renderDesktopAuth()}</div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer"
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
              className="cursor-pointer"
              onClick={() => setIsMenuOpen(false)}
            >
              <AiOutlineClose className="text-2xl text-[#061A14]" />
            </Button>
          </div>

          {/* Navigation Links */}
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

          {/* Mobile Auth Section */}
          <div className="px-6 pb-6 flex flex-col gap-3">
            {renderMobileAuth()}
          </div>

          {/* Social Links */}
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

// import React from "react";
// import { NavLink, Link } from "react-router-dom";
// import { Button } from "@/components/ui/button";
// import { HiOutlineMenuAlt2 } from "react-icons/hi";
// import { AiOutlineClose } from "react-icons/ai";
// import logo from "@/assets/daanklerk/icon/logo.png";
// import { FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa";

// const navLinks = [
//   { label: "Home", path: "/" },
//   { label: "Teacher", path: "/teachers" },
//   { label: "Course", path: "/courses" },
//   { label: "About", path: "/about" },
//   { label: "Contact", path: "/contact" },
// ];

// const socialLinks = [
//   { href: "#", label: "Facebook", icon: FaFacebookF },
//   { href: "#", label: "LinkedIn", icon: FaLinkedinIn },
//   { href: "#", label: "YouTube", icon: FaYoutube },
// ];

// const PRIMARY = "#061A14";

// const NavBar: React.FC = () => {
//   const [isMenuOpen, setIsMenuOpen] = React.useState(false);

//   return (
//     <>
//       {/* Navbar */}
//       <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
//         <div className="bg-white/90 backdrop-blur-xl border border-[rgba(6,26,20,0.15)] rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] px-4 md:px-6 py-4">
//           <div className="flex items-center justify-between">
//             {/* Logo */}
//             <Link to="/" className="flex items-center gap-2 shrink-0">
//               <img src={logo} alt="Logo" className="h-10 md:h-11 w-auto" />
//             </Link>

//             {/* Desktop Nav */}
//             <div className="hidden lg:flex items-center gap-3">
//               {navLinks.map((link) => (
//                 <NavLink
//                   key={link.path}
//                   to={link.path}
//                   className={({ isActive }) =>
//                     `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
//                       isActive
//                         ? `bg-[${PRIMARY}] text-[#E6F4EF]`
//                         : "text-[#0F172A] hover:bg-[#E6F4EF] hover:text-[#061A14]"
//                     }`
//                   }
//                 >
//                   {link.label}
//                 </NavLink>
//               ))}
//             </div>

//             {/* Desktop Buttons */}
//             <div className="hidden lg:flex items-center gap-4">
//               <Link to="/login">
//                 <Button
//                   variant="ghost"
//                   className="h-11 rounded-xl px-6 text-sm font-semibold text-[#061A14] hover:bg-[#E6F4EF] hover:text-[#061A14]"
//                 >
//                   Log In
//                 </Button>
//               </Link>

//               <Link to="/signup">
//                 <Button className="h-11 rounded-xl px-6 text-sm font-semibold text-white bg-[#061A14] shadow-[0_10px_25px_rgba(6,26,20,0.25)] hover:bg-[#0B2A21] hover:shadow-[0_14px_35px_rgba(6,26,20,0.35)]">
//                   Get Started
//                 </Button>
//               </Link>
//             </div>

//             {/* Mobile Button */}
//             <div className="lg:hidden">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//               >
//                 {isMenuOpen ? (
//                   <AiOutlineClose className="text-2xl text-[#061A14]" />
//                 ) : (
//                   <HiOutlineMenuAlt2 className="text-2xl text-[#061A14]" />
//                 )}
//               </Button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Sidebar */}
//       <div
//         className={`fixed top-0 right-0 h-screen w-[82%] max-w-sm bg-white z-[60] shadow-2xl transition-transform duration-300 lg:hidden ${
//           isMenuOpen ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         <div className="flex flex-col h-full">
//           {/* Header */}
//           <div className="flex items-center justify-between px-5 py-5 border-b border-[rgba(6,26,20,0.15)]">
//             <img src={logo} alt="Logo" className="h-9" />

//             <Button
//               variant="ghost"
//               size="icon"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               <AiOutlineClose className="text-2xl text-[#061A14]" />
//             </Button>
//           </div>

//           {/* Links */}
//           <div className="flex-1 px-6 py-8 flex flex-col gap-3">
//             {navLinks.map((link) => (
//               <NavLink
//                 key={link.path}
//                 to={link.path}
//                 onClick={() => setIsMenuOpen(false)}
//                 className={({ isActive }) =>
//                   `px-5 py-3 rounded-xl font-semibold transition ${
//                     isActive
//                       ? "bg-[#061A14] text-[#E6F4EF]"
//                       : "text-[#061A14] hover:bg-[#E6F4EF]"
//                   }`
//                 }
//               >
//                 {link.label}
//               </NavLink>
//             ))}
//           </div>

//           {/* Buttons */}
//           <div className="px-6 pb-6 flex flex-col gap-3">
//             <Link to="/login">
//               <Button
//                 variant="outline"
//                 className="w-full h-12 rounded-xl border-[rgba(6,26,20,0.2)] text-[#061A14]"
//               >
//                 Log In
//               </Button>
//             </Link>

//             <Link to="/signup">
//               <Button className="w-full h-12 rounded-xl bg-[#061A14] text-white hover:bg-[#0B2A21]">
//                 Get Started
//               </Button>
//             </Link>
//           </div>

//           {/* Social */}
//           <div className="border-t border-[rgba(6,26,20,0.15)] px-6 py-5 flex justify-center gap-4">
//             {socialLinks.map(({ href, label, icon: Icon }) => (
//               <a
//                 key={label}
//                 href={href}
//                 className="w-11 h-11 flex items-center justify-center rounded-full border border-[rgba(6,26,20,0.2)] text-[#061A14] hover:bg-[#061A14] hover:text-white transition"
//               >
//                 <Icon />
//               </a>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Overlay */}
//       {isMenuOpen && (
//         <div
//           onClick={() => setIsMenuOpen(false)}
//           className="fixed inset-0 bg-black/40 z-50 lg:hidden"
//         />
//       )}
//     </>
//   );
// };

// export default NavBar;
