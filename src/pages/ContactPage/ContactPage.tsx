import React, { useState } from "react";
import { Mail, Phone, MapPin,  CheckCircle2 } from "lucide-react";
import StartLearningCTA from "@/components/Home/StartLearningCTA";

export default function ContactPage(): React.JSX.Element {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How do I know if a teacher is right for me?",
      answer: "Browse teacher profiles to see their qualifications, ratings, and reviews from other students. Many teachers offer trial lessons at a discounted rate so you can try before committing.",
    },
    {
      question: "What if I need to cancel or reschedule?",
      answer: "You can easily cancel or reschedule your lesson up to 24 hours in advance through your student dashboard without any penalty. Cancelations within 24 hours may incur a partial fee depending on the instructor's policy.",
    },
    {
      question: "How do the live sessions work?",
      answer: "Live sessions are conducted in our high-quality integrated online classroom. You can join with a single click from your browser, share your screen, write on a collaborative whiteboard, and communicate via high-definition audio and video.",
    },
    {
      question: "Are group classes different from private lessons?",
      answer: "Yes, group classes offer dynamic collaborative atmospheres with 4-8 peers focusing on a structured syllabus, while private lessons provide customized 1-on-1 feedback tailored exclusively to your individual learning pace.",
    },
    {
      question: "Is my payment information secure?",
      answer: "Absolutely. All transactions are fully encrypted, processed securely through Stripe, and of industry-standard PCI-compliant security. We never store your full credit card credentials on our servers.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API Submission
    setIsSubmitted(true);
    setTimeout(() => {
      // Clear form after a delay or keep success state
    }, 5000);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitted(false);
  };

  return (
    <div className="w-full bg-white mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12 sm:space-y-16 mt-[120px]">
      
      {/* 1. Header Centered Title Block */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-[46px] font-extrabold text-[#111827] tracking-tight leading-none">
          Get in Touch
        </h1>
        <p className="text-xs sm:text-sm text-[#6b7280] leading-relaxed max-w-xl mx-auto font-medium">
          Use this form to submit questions, suggest helpful resources,
          report issues, or recommend topics for AFH Hub.
        </p>
      </div>

      {/* 2. Structured Two-Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start max-w-6xl mx-auto">
        
        {/* Left Column Section: Story & General inquiry */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-[34px] font-extrabold text-[#111827] tracking-tight leading-[1.12]">
              Have questions?<br />Send Us a Message
            </h2>
            <p className="text-sm text-[#4b5563] leading-relaxed font-semibold">
              Fill out the form below, and we'll get back to you as soon as
              possible. We're committed to providing excellent customer
              service and addressing any inquiries you may have.
            </p>
          </div>

          {/* Soft light mint green card for General inquiry info */}
          <div className="bg-[#e4ece6]/65 border border-[#d2dfd5]/65 rounded-[24px] p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold text-[#111827]">
              General inquiry
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3.5 text-sm font-semibold text-[#374151]">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#0f3024] shadow-xs">
                  <Mail className="w-4 h-4 stroke-[2]" />
                </div>
                <span>support@braens.com</span>
              </div>

              <div className="flex items-center gap-3.5 text-sm font-semibold text-[#374151]">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#0f3024] shadow-xs">
                  <Phone className="w-4 h-4 stroke-[2]" />
                </div>
                <span>+9190-8687-3345</span>
              </div>

              <div className="flex items-center gap-3.5 text-sm font-semibold text-[#374151]">
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#0f3024] shadow-xs">
                  <MapPin className="w-4 h-4 stroke-[2]" />
                </div>
                <span>Atlanta, Georgia</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Section: Contact Form Container Block */}
        <div className="lg:col-span-7">
          <div className="bg-[#e5ede7]/70 border border-[#d6e2d9]/80 rounded-[32px] p-6 sm:p-8 md:p-10 shadow-xs">
            {isSubmitted ? (
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-[#0f3024] text-[#ccf347] rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#111827]">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs text-neutral-500 font-semibold max-w-sm mx-auto leading-relaxed">
                    Thank you, {formData.name || "Jane"}. We've received your message and will respond to {formData.email || "your email"} as soon as possible.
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
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#374151] uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Jane Smith"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-neutral-150 rounded-xl text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-xs font-bold text-[#374151] uppercase tracking-wider">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-neutral-150 rounded-xl text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label htmlFor="contact-phone" className="block text-xs font-bold text-[#374151] uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    placeholder="+1 (555) - 253 - 456"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-neutral-150 rounded-xl text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-xs font-bold text-[#374151] uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Write your message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-neutral-150 rounded-xl text-sm font-semibold placeholder-neutral-400 text-neutral-800 focus:outline-none focus:border-emerald-700/50 focus:ring-1 focus:ring-emerald-700/50 transition duration-150 resize-none"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    id="contact-send-btn"
                    type="submit"
                    className="w-full py-3.5 bg-[#0f3024] hover:bg-[#091f17] text-white font-bold text-sm rounded-xl tracking-wide shadow-md active:scale-98 transition duration-150 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Send a message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* 3. "Have Questions? We've Got Answers!" Accordion FAQ Section */}
      <div className="max-w-4xl mx-auto pt-16 sm:pt-24 pb-8 space-y-10">
        
        {/* Header Block matching the image layout */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-[42px] font-extrabold text-[#111827] tracking-tight leading-[1.1]">
            Have Questions?<br />We’ve Got Answers!
          </h2>
          <p className="text-xs sm:text-sm text-[#4b5563] font-medium max-w-xl mx-auto leading-relaxed">
            Everything you need to know before starting. Common question for your clarification
          </p>
        </div>

        {/* Stack of interactive Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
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
                  <p className="max-w-3xl">
                    {faq.answer}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      <StartLearningCTA/>

    </div>
  );
}
