import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Shield } from "lucide-react";
import StartLearningCTA from "@/components/Home/StartLearningCTA";
import { useGetPrivacyPolicyQuery } from "@/redux/features/admin/adminPrivecyTermsPlartform/adminPrivecyTermsPlartformApi";

export default function PrivacyPolicy(): React.JSX.Element {
  const { data: privacyData, isLoading } = useGetPrivacyPolicyQuery();

  const sectionVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div className="w-full bg-[#F5F9FA] mx-auto pt-32 sm:pt-34 md:pt-38 px-4 sm:px-6 lg:px-8">
      {/* Header Centered Title Block */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={sectionVariants}
        className="max-w-7xl mx-auto text-center space-y-3 sm:space-y-4"
      >
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 w-full relative">
          <div className="md:absolute md:left-0 md:top-1/2 md:-translate-y-1/2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#4B5563] bg-white border border-gray-200 px-5 py-2.5 rounded-[12px] font-medium text-[15px] hover:bg-gray-50 transition shadow-sm cursor-pointer"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>
          <h1 className="text-[#111827] text-center text-3xl sm:text-4xl md:text-[48px] font-extrabold leading-[125%] sm:leading-[130%] tracking-tight">
            Privacy Policy
          </h1>
        </div>
        <p className="max-w-xl mx-auto text-[#6D7379] text-center text-sm sm:text-base md:text-[18px] font-medium leading-[145%] pt-2">
          Please read this Privacy Policy carefully to understand our practices regarding your information.
        </p>
      </motion.div>

      {/* Dynamic Content Container */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        className="max-w-7xl mx-auto my-12 sm:my-16"
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0f3024]"></div>
          </div>
        ) : (
          <div className="p-8 sm:p-10 bg-white border border-[#E5E7EB] rounded-[24px] shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)]">
            <div className="flex items-center gap-3 sm:gap-4 mb-6">
              <div className="p-3 bg-[#E4F0EA] text-[#0f3024] rounded-xl flex items-center justify-center font-sans">
                <Shield className="w-5 h-5 sm:w-6 h-6 stroke-[2]" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight font-sans">
                Our Privacy Guidelines
              </h2>
            </div>
            
            <div className="text-sm sm:text-[16px] text-[#4B5563] leading-relaxed font-medium whitespace-pre-wrap pl-0 sm:pl-[56px] space-y-4 font-sans">
              {privacyData?.data?.privacyPolicy || "No privacy policy content available at the moment."}
            </div>
          </div>
        )}
      </motion.div>

      {/* Start Learning CTA Block */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="py-10"
      >
        <StartLearningCTA />
      </motion.div>
    </div>
  );
}



// import React from "react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";
// import { Shield, Eye, Lock, FileText, Globe, Key, UserCheck, Bell, ArrowLeft } from "lucide-react";
// import StartLearningCTA from "@/components/Home/StartLearningCTA";

// export default function PrivacyPolicy(): React.JSX.Element {
//   const sectionVariants = {
//     hidden: { opacity: 0, y: 28 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const staggerContainer = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.08,
//       },
//     },
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20, scale: 0.98 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
//     },
//   };

//   const policySections = [
//     {
//       icon: Shield,
//       title: "1. Introduction",
//       content:
//         "Welcome to Braens. We respect your privacy and are committed to protecting your personal data. This Privacy Policy will inform you about how we look after your personal data when you visit our website (regardless of where you visit it from) and tell you about your privacy rights and how the law protects you.",
//     },
//     {
//       icon: Eye,
//       title: "2. Information We Collect",
//       content:
//         "We collect personal data that you voluntarily provide to us when you register on the platform, express an interest in obtaining information about us or our services, or when you participate in activities on the website. This includes name, email address, phone number, passwords, profile details (for tutors and students), billing address, and payment information (processed securely through Stripe).",
//     },
//     {
//       icon: Globe,
//       title: "3. How We Use Your Information",
//       content:
//         "We use personal information collected via our platform for a variety of business purposes described below. We process your personal data for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations. This includes facilitating account creation and login processes, managing bookings, hosting live classrooms, and sending admin/support messages.",
//     },
//     {
//       icon: Lock,
//       title: "4. Sharing Your Information",
//       content:
//         "We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We share data with third-party service providers (like Stripe for secure payment gateways and Agora for live audio/video communication) that perform services for us or on our behalf and require access to such information to do that work.",
//     },
//     {
//       icon: Key,
//       title: "5. Security of Your Data",
//       content:
//         "We have implemented appropriate technical and organizational security measures designed to protect the security of any personal data we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure. Although we will do our best to protect your personal data, transmission of personal data to and from our website is at your own risk. You should only access the services within a secure environment.",
//     },
//     {
//       icon: UserCheck,
//       title: "6. Your Privacy Rights",
//       content:
//         "In some regions, such as the European Economic Area (EEA) and United Kingdom (UK), you have rights that allow you greater access to and control over your personal information. You may review, change, or terminate your account at any time. You have the right to request access to and obtain a copy of your personal information, request rectification or erasure, and restrict processing of your data.",
//     },
//     {
//       icon: Bell,
//       title: "7. Changes to this Policy",
//       content:
//         "We may update this privacy notice from time to time. The updated version will be indicated by an updated 'Revised' date and the updated version will be effective as soon as it is accessible. If we make material changes to this privacy notice, we may notify you either by prominently posting a notice of such changes or by directly sending you a notification.",
//     },
//   ];

//   return (
//     <div className="w-full max-w-7xl mx-auto  mx-auto pt-32 sm:pt-34 md:pt-38 px-4 sm:px-6 lg:px-0">
//       {/* Back Button */}
//       <div className="mx-auto mb-6">
//         <Link
//           to="/"
//           className="inline-flex items-center gap-2 text-[#4B5563] bg-white border border-gray-200 px-5 py-2.5 rounded-[12px] font-medium text-[15px] hover:bg-gray-50 transition shadow-sm cursor-pointer"
//         >
//           <ArrowLeft size={18} />
//           Back to Home
//         </Link>
//       </div>

//       {/* Header Centered Title Block */}
//       <motion.div
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.35 }}
//         variants={sectionVariants}
//         className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto"
//       >
//         <h1 className="text-[#111827] text-center text-3xl sm:text-4xl md:text-[48px] font-extrabold leading-[125%] sm:leading-[130%] tracking-tight">
//           Privacy Policy
//         </h1>
//         <p className="max-w-xl mx-auto text-[#6D7379] text-center text-sm sm:text-base md:text-[18px] font-medium leading-[145%]">
//           Last updated: June 24, 2026. Please read this Privacy Policy carefully to understand our practices regarding your information.
//         </p>
//       </motion.div>

//       {/* Two-Column / Bento grid of policy content */}
//       <motion.div
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.15 }}
//         variants={staggerContainer}
//         className=" mx-auto my-12 sm:my-16 space-y-6 sm:space-y-8"
//       >
//         {policySections.map((section, idx) => {
//           const IconComponent = section.icon;
//           return (
//             <motion.div
//               key={idx}
//               variants={itemVariants}
//               whileHover={{ y: -2 }}
//               className="p-6 sm:p-8 bg-white border border-[#E5E7EB] rounded-[24px] shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-4"
//             >
//               <div className="flex items-center gap-3 sm:gap-4">
//                 <div className="p-3 bg-[#E4F0EA] text-[#0f3024] rounded-xl flex items-center justify-center">
//                   <IconComponent className="w-5 h-5 sm:w-6 h-6 stroke-[2]" />
//                 </div>
//                 <h2 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
//                   {section.title}
//                 </h2>
//               </div>
//               <p className="text-sm sm:text-[15.5px] text-[#4B5563] leading-relaxed font-medium pl-0 sm:pl-[56px]">
//                 {section.content}
//               </p>
//             </motion.div>
//           );
//         })}

//         {/* Contact Info Card */}
//         <motion.div
//           variants={itemVariants}
//           whileHover={{ y: -2 }}
//           className="p-6 sm:p-8 bg-[#E4F0EA] border border-[#CCE2D7] rounded-[24px] space-y-4"
//         >
//           <div className="flex items-center gap-3 sm:gap-4">
//             <div className="p-3 bg-white text-[#0f3024] rounded-xl flex items-center justify-center shadow-xs">
//               <FileText className="w-5 h-5 sm:w-6 h-6 stroke-[2]" />
//             </div>
//             <h2 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
//               8. Contact Us
//             </h2>
//           </div>
//           <div className="text-sm sm:text-[15.5px] text-[#374151] leading-relaxed font-semibold pl-0 sm:pl-[56px] space-y-2">
//             <p>
//               If you have any questions or concerns about this Privacy Policy or our data practices, please reach out to us:
//             </p>
//             <ul className="space-y-1 list-disc list-inside">
//               <li>Email: support@braens.com</li>
//               <li>Phone: +9190-8687-3345</li>
//               <li>Address: Atlanta, Georgia</li>
//             </ul>
//           </div>
//         </motion.div>
//       </motion.div>

//       {/* Start Learning CTA Block */}
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.5 }}
//         transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//         className="py-10"
//       >
//         <StartLearningCTA />
//       </motion.div>
//     </div>
//   );
// }
