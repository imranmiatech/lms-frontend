import React, { useState, useEffect } from "react";
import { Edit2 } from "lucide-react";
import Swal from "sweetalert2";
import {
  useGetPlatformSettingsQuery,
  useCreatePlatformSettingsMutation,
  useUpdatePlatformSettingsMutation,
} from "@/redux/features/admin/adminPrivecyTermsPlartform/adminPrivecyTermsPlartformApi";

const PlatformSettings: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    platformName: "Braens",
    contactEmail: "ia.turjo18@gmail.com",
    location: "Atlanta, CA, USA",
  });

  const { data: settingsResponse, isLoading } = useGetPlatformSettingsQuery();
  const [createPlatformSettings, { isLoading: isCreating }] = useCreatePlatformSettingsMutation();
  const [updatePlatformSettings, { isLoading: isUpdating }] = useUpdatePlatformSettingsMutation();

  useEffect(() => {
    if (settingsResponse?.data) {
      setFormData({
        platformName: settingsResponse.data.platformName || "Braens",
        contactEmail: settingsResponse.data.contactEmail || "ia.turjo18@gmail.com",
        location: settingsResponse.data.location || "Atlanta, CA, USA",
      });
    }
  }, [settingsResponse]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const hasExistingData = !!settingsResponse?.data;
      let res;
      if (hasExistingData) {
        res = await updatePlatformSettings(formData).unwrap();
      } else {
        res = await createPlatformSettings(formData).unwrap();
      }

      if (res?.success) {
        setIsEditing(false);
        Swal.fire({
          title: "Settings Saved!",
          text: "Platform configurations have been updated successfully.",
          icon: "success",
          confirmButtonColor: "#052318",
          customClass: {
            popup: "rounded-2xl font-sans",
            title: "font-sans text-xl font-bold text-gray-900",
            htmlContainer: "font-sans text-sm text-gray-500",
            confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
          },
        });
      }
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err?.data?.message || "Failed to save platform configurations.",
        icon: "error",
        confirmButtonColor: "#EF4444",
        customClass: {
          popup: "rounded-2xl font-sans",
          title: "font-sans text-xl font-bold text-red-600",
          htmlContainer: "font-sans text-sm text-gray-500",
          confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
        },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#052318]"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Platform Settings Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-6">
        {/* Header Row */}
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-gray-900 font-sans">
            Platform Settings
          </h2>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              isEditing
                ? "bg-orange-50 border-orange-200 text-[#E27E36]"
                : "border-gray-200 text-[#E27E36] hover:bg-gray-50"
            }`}
            title={isEditing ? "Disable Editing" : "Enable Editing"}
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>

        {/* Input Fields */}
        <div className="space-y-5">
          {/* Platform, Site Name */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              Platform, Site Name
            </label>
            <input
              type="text"
              name="platformName"
              value={formData.platformName}
              disabled={!isEditing}
              onChange={handleChange}
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
            />
          </div>

          {/* Contact Email & Location Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Email */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                Contact Email
              </label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                disabled={!isEditing}
                onChange={handleChange}
                className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
              />
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                disabled={!isEditing}
                onChange={handleChange}
                className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleSave}
          disabled={!isEditing || isCreating || isUpdating}
          className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm flex items-center gap-2"
        >
          {(isCreating || isUpdating) && (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          )}
          Save changes
        </button>
      </div>
    </div>
  );
};

export default PlatformSettings;



// import React, { useState } from "react";
// import { Edit2 } from "lucide-react";
// import Swal from "sweetalert2";

// const PlatformSettings: React.FC = () => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({
//     siteName: "Braens",
//     contactEmail: "ia.turjo18@gmial.com", // Matches screenshot exactly
//     location: "Atalanta, CA, USA", // Matches spelling in screenshot exactly
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSave = () => {
//     setIsEditing(false);
//     Swal.fire({
//       title: "Settings Saved!",
//       text: "Platform configurations have been updated successfully.",
//       icon: "success",
//       confirmButtonColor: "#052318",
//       customClass: {
//         popup: "rounded-2xl font-sans",
//         title: "font-sans text-xl font-bold text-gray-900",
//         htmlContainer: "font-sans text-sm text-gray-500",
//         confirmButton: "rounded-lg font-semibold text-sm px-4 py-2"
//       }
//     });
//   };

//   return (
//     <div className="space-y-6">
      
//       {/* Platform Settings Card */}
//       <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-6">
        
//         {/* Header Row */}
//         <div className="flex items-center justify-between">
//           <h2 className="text-[17px] font-bold text-gray-900 font-sans">
//             Platform Settings
//           </h2>
//           <button
//             onClick={() => setIsEditing(!isEditing)}
//             className={`p-2 rounded-lg border transition-all cursor-pointer ${
//               isEditing
//                 ? "bg-orange-50 border-orange-200 text-[#E27E36]"
//                 : "border-gray-200 text-[#E27E36] hover:bg-gray-50"
//             }`}
//             title={isEditing ? "Disable Editing" : "Enable Editing"}
//           >
//             <Edit2 className="w-4 h-4" />
//           </button>
//         </div>

//         {/* Input Fields */}
//         <div className="space-y-5">
          
//           {/* Site Name */}
//           {/* <div className="space-y-2">
//             <label className="text-[13px] font-semibold text-gray-600 font-sans">
//               Platform, Site Name
//             </label>
//             <input
//               type="text"
//               name="siteName"
//               value={formData.siteName}
//               disabled={!isEditing}
//               onChange={handleChange}
//               className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
//             />
//           </div> */}

//           {/* Contact Email & Location Row */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
//             {/* Contact Email */}
//             <div className="space-y-2">
//               <label className="text-[13px] font-semibold text-gray-600 font-sans">
//                 Contact Email
//               </label>
//               <input
//                 type="email"
//                 name="contactEmail"
//                 value={formData.contactEmail}
//                 disabled={!isEditing}
//                 onChange={handleChange}
//                 className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
//               />
//             </div>

//             {/* Location */}
//             <div className="space-y-2">
//               <label className="text-[13px] font-semibold text-gray-600 font-sans">
//                 Location
//               </label>
//               <input
//                 type="text"
//                 name="location"
//                 value={formData.location}
//                 disabled={!isEditing}
//                 onChange={handleChange}
//                 className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* Save Button */}
//       <div className="flex justify-end pt-2">
//         <button
//           onClick={handleSave}
//           disabled={!isEditing}
//           className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm"
//         >
//           Save changes
//         </button>
//       </div>

//     </div>
//   );
// };

// export default PlatformSettings;
