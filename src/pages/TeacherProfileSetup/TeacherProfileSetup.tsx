import { useState, useEffect } from "react";
import brandLogo from "@/assets/brand_logo.png";
import StepOneBasicInfo from "./components/StepOneBasicInfo";
import StepTwoProfileInfo from "./components/StepTwoProfileInfo";
import ApplicationSubmitted from "./components/ApplicationSubmitted";
import AccountApproved from "./components/AccountApproved";
import { useAppSelector } from "@/redux/hooks/redux-hook";
import { useCreateProfileMutation } from "@/redux/features/auth/authApi";
import { toast } from "sonner";

const TeacherProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const user = useAppSelector((state) => state.auth.user);
  const [createProfile, { isLoading: isSubmitting }] = useCreateProfileMutation();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    teachingCategory: "",
    yearOfExperience: 0,
    bio: "",
    pricePerHour: 0,
    country: "",
    city: "",
    languages: [] as string[],
    aboutMe: "",
    teachingSkills: [] as string[],
    photoUrl: "",
    avatarFile: null as File | null,
    introVideoFile: null as File | null,
    education: [] as {
      school: string;
      country: string;
      city: string;
      degree: string;
      passingYear: string;
    }[],
    availabilityDays: [] as string[],
    startTime: "",
    endTime: "",
  });

  // Pre-populate name and email if user object is available
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.fullName || user.name || "",
        email: prev.email || user.email || "",
      }));
    }
  }, [user]);

  const handleFinalSubmit = async () => {
    if (!user?.id) {
      toast.error("User session not found. Please log in first.");
      return;
    }

    const reverseDayMap: Record<string, string> = {
      Monday: "MONDAY",
      Tuesday: "TUESDAY",
      Wednesday: "WEDNESDAY",
      Thursday: "THURSDAY",
      Friday: "FRIDAY",
      Saturday: "SATURDAY",
      Sunday: "SUNDAY",
    };

    const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Dhaka";

    const payloadData = new FormData();
    payloadData.append("userId", user.id);
    if (formData.fullName) payloadData.append("fullName", formData.fullName);
    if (formData.country) payloadData.append("country", formData.country);
    if (formData.city) payloadData.append("city", formData.city);
    if (formData.bio) payloadData.append("bio", formData.bio);
    
    // OMITTING yearOfExperience, pricePerHour, and sessionDuration
    // because the backend's multipart parser does not implicitly convert strings to numbers
    // which triggers the class-validator @IsNumber() error. 
    
    if (formData.languages.length > 0) payloadData.append("languageExpertise", formData.languages.join(", "));
    if (formData.aboutMe) payloadData.append("aboutMe", formData.aboutMe);
    if (formData.teachingCategory) payloadData.append("teachingCategory", formData.teachingCategory);
    
    // Arrays must use bracket notation to be parsed as actual arrays in FormData by the backend validator
    formData.teachingSkills.forEach((skill, index) => {
      payloadData.append(`teachingSkills[${index}]`, skill);
    });

    formData.education.forEach((edu, index) => {
      payloadData.append(`education[${index}][institution]`, edu.school);
      payloadData.append(`education[${index}][country]`, edu.country);
      payloadData.append(`education[${index}][city]`, edu.city);
      payloadData.append(`education[${index}][degree]`, edu.degree);
      // NOTE: Temporarily omitting passingYear because the backend validator strictly expects a number 
      // and does not coerce strings from FormData. Needs @Type(() => Number) on the backend.
      // payloadData.append(`education[${index}][passingYear]`, String(Number(edu.passingYear) || 2020));
    });


    formData.availabilityDays.forEach((day, index) => {
      payloadData.append(`availability[${index}][dayOfWeek]`, reverseDayMap[day] || day.toUpperCase());
      payloadData.append(`availability[${index}][startTime]`, formData.startTime || "12:00 pm");
      payloadData.append(`availability[${index}][endTime]`, formData.endTime || "2:00 pm");
      payloadData.append(`availability[${index}][timezone]`, localTimezone);
    });

    if (formData.avatarFile) {
      payloadData.append("avatarFile", formData.avatarFile);
    }
    
    if (formData.introVideoFile) {
      payloadData.append("videoFile", formData.introVideoFile);
    }

    try {
      const res = await createProfile(payloadData).unwrap();
      
      toast.success(res?.message || "Profile created successfully!");
      setCurrentStep(3);
    } catch (err: any) {
      toast.error(err?.data?.message || err?.error || "Failed to create profile. Please try again.");
      console.error("Profile creation error:", err);
    }
  };

  if (currentStep === 3) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] font-sans pb-16 flex flex-col pt-8 sm:pt-12 px-4 sm:px-6">
        <div className="max-w-[1000px] w-full mx-auto mb-10">
          <img
            src={brandLogo}
            alt="Braens Logo"
            className="w-[100px] sm:w-[120px] h-auto"
          />
        </div>
        <ApplicationSubmitted onNext={() => setCurrentStep(4)} />
      </div>
    );
  }

  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-[#F9FAFB] font-sans pb-16 flex flex-col pt-8 sm:pt-12 px-4 sm:px-6">
        <div className="max-w-[1000px] w-full mx-auto mb-10">
          <img
            src={brandLogo}
            alt="Braens Logo"
            className="w-[100px] sm:w-[120px] h-auto"
          />
        </div>
        <AccountApproved />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans pb-16">
      {/* Header */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 flex justify-between items-start">
        <img
          src={brandLogo}
          alt="Braens Logo"
          className="w-[100px] sm:w-[120px] h-auto"
        />
        <span className="text-[#E68A45] text-[15px] sm:text-[16px] font-medium mt-2">
          Step {currentStep} out of 2
        </span>
      </div>

      {/* Main Content */}
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 mt-8 sm:mt-12">
        <h1 className="text-[28px] sm:text-[32px] font-semibold text-[#111111] mb-2">
          Let’s set up your profile
        </h1>
        <p className="text-[#6B7280] text-[15px] mb-8">
          Please set-up your profile with valid and necessary data.
        </p>

        <div className="bg-white rounded-[16px] p-6 sm:p-10 shadow-[0px_2px_4px_rgba(0,0,0,0.02)] border border-[#F3F4F6]">
          {currentStep === 1 ? (
            <StepOneBasicInfo
              formData={formData}
              setFormData={setFormData}
              onNext={() => setCurrentStep(2)}
            />
          ) : (
            <StepTwoProfileInfo
              formData={formData}
              setFormData={setFormData}
              isSubmitting={isSubmitting}
              onSubmit={handleFinalSubmit}
              onPrev={() => setCurrentStep(1)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherProfileSetup;
