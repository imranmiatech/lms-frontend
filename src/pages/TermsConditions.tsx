import React from "react";
import { motion } from "framer-motion";
import { Scale, Users, CreditCard, Video, Award, AlertTriangle, UserX, BookOpen, Landmark } from "lucide-react";
import StartLearningCTA from "@/components/Home/StartLearningCTA";

export default function TermsConditions(): React.JSX.Element {
  const sectionVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const termsSections = [
    {
      icon: Scale,
      title: "1. Acceptance of Terms",
      content:
        "By accessing or using the Braens website and services, you agree to comply with and be bound by these Terms & Conditions. If you do not agree to these terms, please do not use the services. These terms apply to all visitors, users, and others who access or use our services.",
    },
    {
      icon: Users,
      title: "2. Description of Service",
      content:
        "Braens provides an online platform that connects students seeking learning services with expert teachers providing live, interactive learning sessions (both private lessons and group classes). Braens does not directly hire tutors or provide lessons itself; we facilitate the platform, scheduling, and billing systems.",
    },
    {
      icon: BookOpen,
      title: "3. User Registration & Accounts",
      content:
        "To access certain features of the platform, you must register for an account. You agree to provide accurate, current, and complete information during registration and keep your account details updated. You are responsible for safeguarding your password and for any activities or actions under your account.",
    },
    {
      icon: CreditCard,
      title: "4. Fees, Payments & Refunds",
      content:
        "Students agree to pay the fees specified for group classes or private lessons. Payments are processed securely via Stripe. Tutors receive payouts according to our platform guidelines. Cancelations and rescheduling are allowed up to 24 hours prior to the session start. Refunds for late cancelations or no-shows are subject to the individual tutor's policy and platform review.",
    },
    {
      icon: Video,
      title: "5. Live Classrooms & Conduct",
      content:
        "Our live lessons are conducted via Agora video services. You agree to behave professionally, respectfully, and comply with our classroom rules. Harassment, abuse, inappropriate language, or sharing of offensive content will result in immediate suspension or termination of your account.",
    },
    {
      icon: Award,
      title: "6. Intellectual Property",
      content:
        "The services, including original platform content, features, layout, logo, designs, and functionality are and will remain the exclusive property of Braens. Tutors own the copyright for curriculum materials they upload but grant students access rights for educational purposes during active lessons.",
    },
    {
      icon: AlertTriangle,
      title: "7. Limitation of Liability",
      content:
        "In no event shall Braens, its directors, employees, or partners be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, use, or goodwill, arising from your access to or use of (or inability to access or use) the platform services.",
    },
    {
      icon: UserX,
      title: "8. Termination of Accounts",
      content:
        "We may terminate or suspend access to our platform immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach these Terms & Conditions. Upon termination, your right to use the services will immediately cease.",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto  mx-auto pt-32 sm:pt-34 md:pt-38 px-4 sm:px-6 lg:px-0">
      {/* Header Centered Title Block */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={sectionVariants}
        className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto"
      >
        <h1 className="text-[#111827] text-center text-3xl sm:text-4xl md:text-[48px] font-extrabold leading-[125%] sm:leading-[130%] tracking-tight">
          Terms & Conditions
        </h1>
        <p className="max-w-xl mx-auto text-[#6D7379] text-center text-sm sm:text-base md:text-[18px] font-medium leading-[145%]">
          Last updated: June 24, 2026. Please read these Terms and Conditions carefully before using our platform.
        </p>
      </motion.div>

      {/* Two-Column / Bento grid of terms content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={staggerContainer}
        className=" mx-auto my-12 sm:my-16 space-y-6 sm:space-y-8"
      >
        {termsSections.map((section, idx) => {
          const IconComponent = section.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -2 }}
              className="p-6 sm:p-8 bg-white border border-[#E5E7EB] rounded-[24px] shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-4"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="p-3 bg-[#E4F0EA] text-[#0f3024] rounded-xl flex items-center justify-center">
                  <IconComponent className="w-5 h-5 sm:w-6 h-6 stroke-[2]" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
                  {section.title}
                </h2>
              </div>
              <p className="text-sm sm:text-[15.5px] text-[#4B5563] leading-relaxed font-medium pl-0 sm:pl-[56px]">
                {section.content}
              </p>
            </motion.div>
          );
        })}

        {/* Governing Law Card */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -2 }}
          className="p-6 sm:p-8 bg-[#E4F0EA] border border-[#CCE2D7] rounded-[24px] space-y-4"
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="p-3 bg-white text-[#0f3024] rounded-xl flex items-center justify-center shadow-xs">
              <Landmark className="w-5 h-5 sm:w-6 h-6 stroke-[2]" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
              9. Governing Law
            </h2>
          </div>
          <div className="text-sm sm:text-[15.5px] text-[#374151] leading-relaxed font-semibold pl-0 sm:pl-[56px] space-y-2">
            <p>
              These Terms & Conditions shall be governed by and construed in accordance with the laws of the State of Georgia, United States, without regard to its conflict of law provisions.
            </p>
            <p>
              Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining provisions of these Terms will remain in effect.
            </p>
          </div>
        </motion.div>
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
