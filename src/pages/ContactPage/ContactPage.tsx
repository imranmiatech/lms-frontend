// src/pages/ContactPage.tsx (updated with API)

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import StartLearningCTA from "@/components/Home/StartLearningCTA";
import { motion } from "framer-motion";
import { useSubmitContactMutation } from "@/redux/features/home/contact/contactApi";
import { toast } from "react-hot-toast"; // or your preferred toast library

export default function ContactPage(): React.JSX.Element {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");

  const [submitContact, { isLoading, isError }] = useSubmitContactMutation();

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do I know if a teacher is right for me?",
      answer:
        "Browse teacher profiles to see their qualifications, ratings, and reviews from other students. Many teachers offer trial lessons at a discounted rate so you can try before committing.",
    },
    {
      question: "What if I need to cancel or reschedule?",
      answer:
        "You can easily cancel or reschedule your lesson up to 24 hours in advance through your student dashboard without any penalty. Cancelations within 24 hours may incur a partial fee depending on the instructor's policy.",
    },
    {
      question: "How do the live sessions work?",
      answer:
        "Live sessions are conducted in our high-quality integrated online classroom. You can join with a single click from your browser, share your screen, write on a collaborative whiteboard, and communicate via high-definition audio and video.",
    },
    {
      question: "Are group classes different from private lessons?",
      answer:
        "Yes, group classes offer dynamic collaborative atmospheres with 4-8 peers focusing on a structured syllabus, while private lessons provide customized 1-on-1 feedback tailored exclusively to your individual learning pace.",
    },
    {
      question: "Is my payment information secure?",
      answer:
        "Absolutely. All transactions are fully encrypted, processed securely through Stripe, and of industry-standard PCI-compliant security. We never store your full credit card credentials on our servers.",
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    try {
      const response = await submitContact(formData).unwrap();

      if (response.success) {
        setSubmittedName(formData.name);
        setSubmittedEmail(formData.email);
        setIsSubmitted(true);
        toast.success(response.message || "Message sent successfully!");

        // Reset form after submission
        setFormData({ name: "", email: "", phone: "", message: "" });

        // Auto-hide success message after 10 seconds
        setTimeout(() => {
          setIsSubmitted(false);
        }, 10000);
      }
    } catch (err: any) {
      console.error("Contact submission error:", err);
      const errorMessage =
        err?.data?.message || "Failed to send message. Please try again.";
      toast.error(errorMessage);
    }
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitted(false);
  };

  // Show error toast if API error occurs
  useEffect(() => {
    if (isError) {
      toast.error(
        "Failed to send message. Please check your connection and try again.",
      );
    }
  }, [isError]);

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

  return (
    <div className="w-full bg-white mx-auto pt-8 sm:pt-10 md:pt-16 mt-[96px] sm:mt-[110px] md:mt-[120px] px-4 sm:px-6 lg:px-8">
      {/* 1. Header Centered Title Block */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={sectionVariants}
        className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto"
      >
        <h1 className="text-[#121417] text-center text-3xl sm:text-4xl md:text-[48px] font-medium leading-[125%] sm:leading-[130%]">
          Get in Touch
        </h1>
        <p className="max-w-xl mx-auto text-[#6D7379] text-center text-sm sm:text-base md:text-[18px] font-normal leading-[145%] tracking-[0.09px]">
          Use this form to submit questions, suggest helpful resources, report
          issues, or recommend topics for AFH Hub.
        </p>
      </motion.div>

      {/* 2. Structured Two-Column Content Grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-start max-w-6xl mx-auto my-10 sm:my-12 md:my-16"
      >
        {/* Left Column Section: Story & General inquiry */}
        <motion.div
          variants={itemVariants}
          className="lg:col-span-5 space-y-6 sm:space-y-8"
        >
          <div className="space-y-3 sm:space-y-4">
            <h2 className="text-3xl sm:text-[34px] font-extrabold text-[#111827] tracking-tight leading-[1.12]">
              Have questions?
              <br />
              Send Us a Message
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4b5563] leading-relaxed font-semibold">
              Fill out the form below, and we'll get back to you as soon as
              possible. We're committed to providing excellent customer service
              and addressing any inquiries you may have.
            </p>
          </div>

          {/* Soft light mint green card for General inquiry info */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6 rounded-[20px] border border-[#CCE2D7] bg-[#E4F0EA]"
          >
            <h3 className="text-base sm:text-lg font-bold text-[#111827]">
              General inquiry
            </h3>

            <div className="space-y-5">
              <div className="flex items-center gap-3 text-sm font-semibold text-[#374151] break-all sm:break-normal">
                <div className="rounded-full flex items-center justify-center text-[#0f3024] shadow-xs">
                  <Mail className="w-4 h-4 stroke-[2]" />
                </div>
                <span>support@braens.com</span>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-[#374151]">
                <div className="rounded-full flex items-center justify-center text-[#0f3024] shadow-xs">
                  <Phone className="w-4 h-4 stroke-[2]" />
                </div>
                <span>+9190-8687-3345</span>
              </div>

              <div className="flex items-center gap-3 text-sm font-semibold text-[#374151]">
                <div className="rounded-full flex items-center justify-center text-[#0f3024] shadow-xs">
                  <MapPin className="w-4 h-4 stroke-[2]" />
                </div>
                <span>Atlanta, Georgia</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column Section: Contact Form Container Block */}
        <motion.div variants={itemVariants} className="lg:col-span-7">
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="p-5 sm:p-6 md:p-8 lg:p-10 shadow-xs rounded-[20px] border border-[#EBECEF] bg-[#E2EED9]"
          >
            {isSubmitted ? (
              <div className="text-center py-8 sm:py-10 md:py-12 space-y-5 sm:space-y-6">
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#0f3024] text-[#ccf347] rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs text-neutral-500 font-semibold max-w-sm mx-auto leading-relaxed">
                    Thank you, {submittedName || "Jane"}. We've received your
                    message and will respond to {submittedEmail || "your email"}{" "}
                    as soon as possible.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl hover:bg-neutral-800 transition tracking-wide cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    disabled={isLoading}
                    placeholder="Jane Smith"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    disabled={isLoading}
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider"
                  >
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    disabled={isLoading}
                    placeholder="+1 (555) - 253 - 456"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150 disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    disabled={isLoading}
                    rows={4}
                    placeholder="Write your message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150 resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    id="contact-send-btn"
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3.5 bg-[#0f3024] hover:bg-[#091f17] text-white font-bold text-sm rounded-xl tracking-wide shadow-md active:scale-98 transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-[#0f3024]"
                  >
                    {isLoading ? (
                      <>
                        <svg
                          className="animate-spin h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Send a message</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* 3. "Have Questions? */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        className="w-full pt-12 sm:pt-16 md:pt-24 bg-[#F5F9FA]"
      >
        <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10 pb-8 sm:pb-10">
          {/* Header Block matching the image layout */}
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-[#2F343A] text-3xl sm:text-[34px] md:text-[40px] font-medium leading-[130%]">
              Have Questions?
              <br />
              We’ve Got Answers!
            </h2>
            <p className="text-xs sm:text-sm text-[#4b5563] font-medium max-w-xl mx-auto leading-relaxed">
              Everything you need to know before starting. Common question for
              your clarification
            </p>
          </motion.div>

          {/* Stack of interactive Accordions */}
          <motion.div
            variants={staggerContainer}
            className="space-y-3 sm:space-y-4"
          >
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -2 }}
                  className={`transition-all duration-200 rounded-[20px] bg-white border cursor-pointer select-none overflow-hidden ${
                    isOpen
                      ? "border-[#f48545] shadow-xs"
                      : "border-[#e5e7eb] hover:bg-[#fcfdfd] hover:border-neutral-300"
                  }`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  {/* Accordion Trigger row */}
                  <div className="p-5 sm:p-6 flex items-center justify-between gap-6">
                    <h3 className="text-[14.5px] sm:text-[16px] font-bold text-[#111827] tracking-tight leading-snug">
                      {faq.question}
                    </h3>

                    {/* Plus/Minus Custom styled circle button matching the visual */}
                    <div className="flex-shrink-0">
                      {isOpen ? (
                        <div className="w-6 h-6 rounded-full border border-[#f48545] flex items-center justify-center text-[#f48545] font-semibold text-lg leading-none pt-[1px]">
                          −
                        </div>
                      ) : (
                        <div className="w-6 h-6 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-500 font-semibold text-lg leading-none pb-[2px]">
                          +
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Subtext Answer (Animate content height smoothly) */}
                  <div
                    className={`px-5 sm:px-6 pb-6 text-xs sm:text-[13.5px] text-[#6b7280] font-semibold leading-relaxed transition-all duration-200 ${
                      isOpen ? "block opacity-100" : "hidden opacity-0"
                    }`}
                  >
                    <p className="max-w-3xl">{faq.answer}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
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

// import React, { useState } from "react";
// import { Mail, Phone, MapPin,  CheckCircle2 } from "lucide-react";
// import StartLearningCTA from "@/components/Home/StartLearningCTA";
// import { motion } from "framer-motion";

// export default function ContactPage(): React.JSX.Element {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [isSubmitted, setIsSubmitted] = useState(false);

//   const [openIndex, setOpenIndex] = useState<number | null>(0);

//   const faqs = [
//     {
//       question: "How do I know if a teacher is right for me?",
//       answer: "Browse teacher profiles to see their qualifications, ratings, and reviews from other students. Many teachers offer trial lessons at a discounted rate so you can try before committing.",
//     },
//     {
//       question: "What if I need to cancel or reschedule?",
//       answer: "You can easily cancel or reschedule your lesson up to 24 hours in advance through your student dashboard without any penalty. Cancelations within 24 hours may incur a partial fee depending on the instructor's policy.",
//     },
//     {
//       question: "How do the live sessions work?",
//       answer: "Live sessions are conducted in our high-quality integrated online classroom. You can join with a single click from your browser, share your screen, write on a collaborative whiteboard, and communicate via high-definition audio and video.",
//     },
//     {
//       question: "Are group classes different from private lessons?",
//       answer: "Yes, group classes offer dynamic collaborative atmospheres with 4-8 peers focusing on a structured syllabus, while private lessons provide customized 1-on-1 feedback tailored exclusively to your individual learning pace.",
//     },
//     {
//       question: "Is my payment information secure?",
//       answer: "Absolutely. All transactions are fully encrypted, processed securely through Stripe, and of industry-standard PCI-compliant security. We never store your full credit card credentials on our servers.",
//     },
//   ];

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     // Simulate API Submission
//     setIsSubmitted(true);
//     setTimeout(() => {
//       // Clear form after a delay or keep success state
//     }, 5000);
//   };

//   const handleReset = () => {
//     setFormData({ name: "", email: "", phone: "", message: "" });
//     setIsSubmitted(false);
//   };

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

//   return (
//     <div className="w-full bg-white mx-auto pt-8 sm:pt-10 md:pt-16 mt-[96px] sm:mt-[110px] md:mt-[120px] px-4 sm:px-6 lg:px-8">

//       {/* 1. Header Centered Title Block */}
//       <motion.div
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.35 }}
//         variants={sectionVariants}
//         className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto"
//       >
//         <h1 className="text-[#121417] text-center text-3xl sm:text-4xl md:text-[48px] font-medium leading-[125%] sm:leading-[130%]">
//           Get in Touch
//         </h1>
//         <p className="max-w-xl mx-auto text-[#6D7379] text-center text-sm sm:text-base md:text-[18px] font-normal leading-[145%] tracking-[0.09px]">
//           Use this form to submit questions, suggest helpful resources,
//           report issues, or recommend topics for AFH Hub.
//         </p>
//       </motion.div>

//       {/* 2. Structured Two-Column Content Grid */}
//       <motion.div
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.2 }}
//         variants={staggerContainer}
//         className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-14 items-start max-w-6xl mx-auto my-10 sm:my-12 md:my-16"
//       >

//         {/* Left Column Section: Story & General inquiry */}
//         <motion.div variants={itemVariants} className="lg:col-span-5 space-y-6 sm:space-y-8">
//           <div className="space-y-3 sm:space-y-4">
//             <h2 className="text-3xl sm:text-[34px] font-extrabold text-[#111827] tracking-tight leading-[1.12]">
//               Have questions?<br />Send Us a Message
//             </h2>
//             <p className="text-sm sm:text-[15px] text-[#4b5563] leading-relaxed font-semibold">
//               Fill out the form below, and we'll get back to you as soon as
//               possible. We're committed to providing excellent customer
//               service and addressing any inquiries you may have.
//             </p>
//           </div>

//           {/* Soft light mint green card for General inquiry info */}
//           <motion.div
//             whileHover={{ y: -3 }}
//             transition={{ duration: 0.2 }}
//             className="p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6 rounded-[20px] border border-[#CCE2D7] bg-[#E4F0EA]"
//           >
//             <h3 className="text-base sm:text-lg font-bold text-[#111827]">
//               General inquiry
//             </h3>

//             <div className="space-y-5">
//               <div className="flex items-center gap-3 text-sm font-semibold text-[#374151] break-all sm:break-normal">
//                 <div className=" rounded-full  flex items-center justify-center text-[#0f3024] shadow-xs">
//                   <Mail className="w-4 h-4 stroke-[2]" />
//                 </div>
//                 <span>support@braens.com</span>
//               </div>

//               <div className="flex items-center gap-3 text-sm font-semibold text-[#374151]">
//                 <div className="rounded-full flex items-center justify-center text-[#0f3024] shadow-xs">
//                   <Phone className="w-4 h-4 stroke-[2]" />
//                 </div>
//                 <span>+9190-8687-3345</span>
//               </div>

//               <div className="flex items-center gap-3 text-sm font-semibold text-[#374151]">
//                 <div className="rounded-full  flex items-center justify-center text-[#0f3024] shadow-xs">
//                   <MapPin className="w-4 h-4 stroke-[2]" />
//                 </div>
//                 <span>Atlanta, Georgia</span>
//               </div>
//             </div>
//           </motion.div>
//         </motion.div>

//         {/* Right Column Section: Contact Form Container Block */}
//         <motion.div variants={itemVariants} className="lg:col-span-7">
//           <motion.div
//             whileHover={{ y: -2 }}
//             transition={{ duration: 0.2 }}
//             className="p-5 sm:p-6 md:p-8 lg:p-10 shadow-xs rounded-[20px] border border-[#EBECEF] bg-[#E2EED9]"
//           >
//             {isSubmitted ? (
//               <div className="text-center py-8 sm:py-10 md:py-12 space-y-5 sm:space-y-6">
//                 <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#0f3024] text-[#ccf347] rounded-full flex items-center justify-center mx-auto shadow-md">
//                   <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.5]" />
//                 </div>
//                 <div className="space-y-2">
//                   <h3 className="text-lg sm:text-xl font-bold text-[#111827]">
//                     Message Sent Successfully!
//                   </h3>
//                   <p className="text-xs text-neutral-500 font-semibold max-w-sm mx-auto leading-relaxed">
//                     Thank you, {formData.name || "Jane"}. We've received your message and will respond to {formData.email || "your email"} as soon as possible.
//                   </p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={handleReset}
//                   className="px-6 py-2.5 bg-neutral-900 text-white font-bold text-xs rounded-xl hover:bg-neutral-800 transition tracking-wide cursor-pointer"
//                 >
//                   Send another message
//                 </button>
//               </div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 {/* Name */}
//                 <div className="space-y-2">
//                   <label htmlFor="contact-name" className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider">
//                     Name
//                   </label>
//                   <input
//                     id="contact-name"
//                     type="text"
//                     required
//                     placeholder="Jane Smith"
//                     value={formData.name}
//                     onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                     className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150"
//                   />
//                 </div>

//                 {/* Email */}
//                 <div className="space-y-2">
//                   <label htmlFor="contact-email" className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider">
//                     Email
//                   </label>
//                   <input
//                     id="contact-email"
//                     type="email"
//                     required
//                     placeholder="jane@example.com"
//                     value={formData.email}
//                     onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                     className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150"
//                   />
//                 </div>

//                 {/* Phone Number */}
//                 <div className="space-y-2">
//                   <label htmlFor="contact-phone" className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider">
//                     Phone Number
//                   </label>
//                   <input
//                     id="contact-phone"
//                     type="tel"
//                     placeholder="+1 (555) - 253 - 456"
//                     value={formData.phone}
//                     onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
//                     className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150"
//                   />
//                 </div>

//                 {/* Message */}
//                 <div className="space-y-2">
//                   <label htmlFor="contact-message" className="block text-[11px] sm:text-xs font-bold text-[#374151] uppercase tracking-wider">
//                     Message
//                   </label>
//                   <textarea
//                     id="contact-message"
//                     required
//                     rows={4}
//                     placeholder="Write your message"
//                     value={formData.message}
//                     onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                     className="w-full px-4 sm:px-5 py-3 sm:py-3.5 bg-white rounded-[10px] text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150 resize-none"
//                   />
//                 </div>

//                 {/* Submit Action */}
//                 <div className="pt-2">
//                   <button
//                     id="contact-send-btn"
//                     type="submit"
//                     className="w-full py-3.5 bg-[#0f3024] hover:bg-[#091f17] text-white font-bold text-sm rounded-xl tracking-wide shadow-md active:scale-98 transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
//                   >
//                     <span>Send a message</span>
//                   </button>
//                 </div>
//               </form>
//             )}
//           </motion.div>
//         </motion.div>

//       </motion.div>

//       {/* 3. "Have Questions? */}
//       <motion.div
//         initial="hidden"
//         whileInView="visible"
//         viewport={{ once: true, amount: 0.15 }}
//         variants={sectionVariants}
//         className="w-full pt-12 sm:pt-16 md:pt-24 bg-[#F5F9FA]"
//       >
//             <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10 pb-8 sm:pb-10">

//         {/* Header Block matching the image layout */}
//         <motion.div variants={itemVariants} className="text-center space-y-4">
//           <h2 className="text-[#2F343A] text-3xl sm:text-[34px] md:text-[40px] font-medium leading-[130%]">
//             Have Questions?<br />We’ve Got Answers!
//           </h2>
//           <p className="text-xs sm:text-sm text-[#4b5563] font-medium max-w-xl mx-auto leading-relaxed">
//             Everything you need to know before starting. Common question for your clarification
//           </p>
//         </motion.div>

//         {/* Stack of interactive Accordions */}
//         <motion.div variants={staggerContainer} className="space-y-3 sm:space-y-4">
//           {faqs.map((faq, idx) => {
//             const isOpen = openIndex === idx;
//             return (
//               <motion.div
//                 key={idx}
//                 variants={itemVariants}
//                 whileHover={{ y: -2 }}
//                 className={`transition-all duration-200 rounded-[20px] bg-white border cursor-pointer select-none overflow-hidden ${
//                   isOpen
//                     ? "border-[#f48545] shadow-xs"
//                     : "border-[#e5e7eb] hover:bg-[#fcfdfd] hover:border-neutral-300"
//                 }`}
//                 onClick={() => setOpenIndex(isOpen ? null : idx)}
//               >
//                 {/* Accordion Trigger row */}
//                 <div className="p-5 sm:p-6 flex items-center justify-between gap-6">
//                   <h3 className="text-[14.5px] sm:text-[16px] font-bold text-[#111827] tracking-tight leading-snug">
//                     {faq.question}
//                   </h3>

//                   {/* Plus/Minus Custom styled circle button matching the visual */}
//                   <div className="flex-shrink-0">
//                     {isOpen ? (
//                       <div className="w-6 h-6 rounded-full border border-[#f48545] flex items-center justify-center text-[#f48545] font-semibold text-lg leading-none pt-[1px]">
//                         −
//                       </div>
//                     ) : (
//                       <div className="w-6 h-6 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-500 font-semibold text-lg leading-none pb-[2px]">
//                         +
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* Subtext Answer (Animate content height smoothly) */}
//                 <div
//                   className={`px-5 sm:px-6 pb-6 text-xs sm:text-[13.5px] text-[#6b7280] font-semibold leading-relaxed transition-all duration-200 ${
//                     isOpen ? "block opacity-100" : "hidden opacity-0"
//                   }`}
//                 >
//                   <p className="max-w-3xl">
//                     {faq.answer}
//                   </p>
//                 </div>

//               </motion.div>
//             );
//           })}
//         </motion.div>

//             </div>
//       </motion.div>
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true, amount: 0.5 }}
//         transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
//         className="py-10"
//       >
//             <StartLearningCTA/>
//       </motion.div>

//     </div>
//   );
// }
