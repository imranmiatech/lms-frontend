import StartLearningCTA from "@/components/Home/StartLearningCTA";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import CTASection from "@/components/Home/Hero/CTASection";

interface StatItem {
  displayValue: string;
  label: string;
}

const DEFAULT_STATS: StatItem[] = [
  { displayValue: "0", label: "Active Students" },
  { displayValue: "0", label: "Expert Teachers" },
  { displayValue: "0", label: "Countries" },
  { displayValue: "0", label: "Lessons Completed" },
];

export default function AboutPage(): React.JSX.Element {
  const [stats, setStats] = useState<StatItem[]>(DEFAULT_STATS);

  useEffect(() => {
    fetch("https://api.braens.eu/platform/meta")
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && data?.data) {
          const items = data.data.items;
          if (Array.isArray(items) && items.length > 0) {
            setStats(items);
          } else {
            // Fallback: extract from object keys
            const extracted = Object.values(data.data).filter(
              (val: any) => val && typeof val === "object" && val.displayValue && val.label
            ) as StatItem[];
            if (extracted.length > 0) setStats(extracted);
          }
        }
      })
      .catch((err) => console.error("Failed to fetch platform meta:", err));
  }, []);

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const statsContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const statCardVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div className="w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-24 space-y-10 sm:space-y-12 md:space-y-16 bg-[#F5F9FA]">
      {/* Title Block Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={sectionVariants}
        className="text-center space-y-4 sm:space-y-5 max-w-3xl mx-auto mt-[88px] sm:mt-[100px] md:mt-[112px]"
      >
        <h1 className="text-[#121417] text-[48px] font-medium leading-[130%] tracking-tight leading-tight">
          Connecting Learners with Expert Teachers Worldwide
        </h1>
        <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed max-w-2xl mx-auto font-medium">
          We're on a mission to make quality education accessible to everyone,
          everywhere and through the power of live, interactive learning.
        </p>
      </motion.div>

      {/* Stats Bento/Grid blocks */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={statsContainerVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 max-w-6xl mx-auto"
      >
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            variants={statCardVariants}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="bg-[#F5F5F2] border border-[#E2E5E9] rounded-[20px] p-6 sm:p-7 lg:p-8 space-y-4 sm:space-y-5 shadow-xs flex flex-col items-center justify-center text-center"
          >
            <div className="text-3xl sm:text-[38px] font-black text-[#0f4d3a] tracking-tight leading-none">
              {stat.displayValue}
            </div>
            <div className="text-sm sm:text-[14.5px] font-semibold text-[#4b5563] tracking-tight">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={sectionVariants}
        className="max-w-6xl mx-auto pt-10 sm:pt-12 md:pt-16"
      >
        <div className="flex flex-col md:flex-row md:items-start lg:items-end gap-6 md:gap-10 lg:gap-20 xl:gap-[281px]">
          <h2 className="w-full md:w-auto text-3xl sm:text-4xl md:text-[48px] font-extrabold text-[#111827] tracking-tight leading-tight md:whitespace-nowrap">
            Our Value
          </h2>

          <p className="w-full md:max-w-2xl text-sm sm:text-base text-[#4b5563] leading-relaxed font-medium whitespace-pre-line">
            {`Braens stands for Impact, quality, connection etc etc to the people who use our platform. We want to create an environment where both students and teachers feel respected, supported, and valued.

We believe everyone deserves a chance to teach and learn. Not every teacher needs to be world-class or famous to make an impact. Sometimes the most valuable lessons come from people who are simply one step ahead and willing to share their knowledge honestly.

By welcoming different experience levels and price ranges, we make learning more approachable and inclusive for everyone.`}
          </p>
        </div>
      </motion.div>

      {/* Our Story & Values Asymmetric Bento Block */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={statsContainerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 max-w-6xl mx-auto pb-12 sm:pb-16"
      >
        {/* Left Column */}
        <motion.div variants={statCardVariants} className="space-y-8">
          {/* Green Card */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="bg-[#E4F0EA] border border-[#E4F0EA] rounded-[16px] p-6 sm:p-8 md:p-10 min-h-[220px] flex flex-col justify-center space-y-4"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
              Our Story
            </h3>
            <p className="text-sm sm:text-[14.5px] text-[#374151] leading-relaxed font-semibold">
              Braens started with a simple idea: creating something meaningful.
              What began as a personal dream to build something of my own slowly
              grew into a platform with a bigger purpose — making learning more
              accessible, personal, and inspiring for everyone. We believe that
              everyone has something valuable to share. Whether you are an
              experienced professional or simply someone with useful skills and
              real-life experience, there is always someone who can learn from
              you. Braens exists to create opportunities for both teachers and
              students to grow together. Our goal is to build a platform, where
              people feel supported, heard, and motivated to develop themselves.
            </p>
          </motion.div>
        </motion.div>

        {/* Right Column */}
        <motion.div
          variants={statCardVariants}
          className="space-y-8 flex flex-col justify-between md:pt-3"
        >
          {/* Blue Card */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.2 }}
            className="bg-[#E9F0FC] border border-[#E9F0FC] rounded-[24px] p-6 sm:p-8 md:p-10 min-h-[220px] flex flex-col justify-center space-y-4 mt-0 md:mt-10 lg:mt-[90px]"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
              Where Braens makes an impact?
            </h3>
            <p className="text-sm sm:text-[14.5px] text-[#374151] leading-relaxed font-semibold">
              At Braens, we believe live interaction creates a deeper impact
              than traditional online learning. Real conversations, direct
              feedback, and personal guidance make learning more engaging,
              effective, and motivating. That is why we focus on making live
              learning both accessible and affordable. Through Braens, students
              can connect directly with teachers from different backgrounds and
              skill levels in a way that feels personal and human. We aim to
              create a platform where communication, ,growing together,
              connection, and genuine interaction are at the center of the
              learning experience.
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <CTASection />
      </motion.div>
    </div>
  );
}
