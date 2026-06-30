import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { useGetMyProfileQuery, useUpdateMyProfileMutation } from "@/redux/features/auth/authApi";
import { UserCircle } from "lucide-react";

export default function ProfileInformation() {
  const { data: profileData, isLoading: isFetching } = useGetMyProfileQuery();
  const [updateProfile, { isLoading: isUpdating }] = useUpdateMyProfileMutation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (profileData?.user) {
      setName(profileData.user.fullName || "");
      setEmail(profileData.user.email || "");
    }
  }, [profileData]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      if (name) formData.append("fullName", name);
      if (avatarFile) formData.append("avatarFile", avatarFile);

      await updateProfile(formData).unwrap();
      toast.success("Profile updated successfully.");
      
      // Clean up preview URL
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      setAvatarFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.error || "Failed to update profile.");
    }
  };

  if (isFetching) {
    return (
      <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
        <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111827] mb-6 sm:mb-8">
          Profile Information
        </h2>
        <div className="text-gray-500">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#111827] mb-6 sm:mb-8">
        Profile Information
      </h2>

      {/* Photo Upload Section */}
      <div className="flex items-center gap-5 sm:gap-6 mb-8">
        <div className="w-[80px] h-[80px] rounded-xl bg-gray-100 shrink-0 flex items-center justify-center text-gray-400">
          {previewUrl || profileData?.avatarUrl ? (
            <img
              src={previewUrl || profileData?.avatarUrl || undefined}
              alt="Profile"
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <UserCircle size={40} strokeWidth={1.5} />
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label className="px-4 py-2 bg-[#8C98A4] hover:bg-[#7b8692] text-white text-[13px] sm:text-[14px] font-medium rounded-lg w-fit transition-colors cursor-pointer">
            Change Photo
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileChange}
              ref={fileInputRef}
            />
          </label>
          <p className="text-[12px] sm:text-[13px] text-gray-400">
            JPG, PNG or GIF. Max size 2MB.
          </p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-8">
        <div className="flex flex-col gap-2">
          <label className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
            Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#111827] focus:outline-none focus:border-gray-300 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-[14px] sm:text-[15px] font-medium text-[#374151]">
            Email
          </label>
          <input
            type="email"
            value={email}
            disabled
            className="w-full px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg text-[14px] sm:text-[15px] text-[#6B7280] bg-gray-50 focus:outline-none focus:border-gray-300 transition-colors cursor-not-allowed"
          />
        </div>
      </div>

      <button 
        onClick={handleSave}
        disabled={isUpdating}
        className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#0E3128] hover:bg-[#0a241d] text-white text-[14px] sm:text-[15px] font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isUpdating ? "Saving..." : "Save changes"}
      </button>
    </div>
  );
}
