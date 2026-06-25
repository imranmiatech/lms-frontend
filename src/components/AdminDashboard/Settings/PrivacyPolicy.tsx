import React, { useState, useEffect } from "react";
import { Edit2 } from "lucide-react";
import Swal from "sweetalert2";
import {
  useGetLegalContentQuery,
  useCreateLegalContentMutation,
  useUpdateLegalContentMutation,
} from "@/redux/features/admin/adminPrivecyTermsPlartform/adminPrivecyTermsPlartformApi";

const PrivacyPolicy: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    privacyPolicy: "Type Privacy Policy",
    termsAndConditions: "Type Platform Terms & Conditions",
  });

  const { data: legalContentResponse, isLoading } = useGetLegalContentQuery();
  const [createLegalContent, { isLoading: isCreating }] = useCreateLegalContentMutation();
  const [updateLegalContent, { isLoading: isUpdating }] = useUpdateLegalContentMutation();

  useEffect(() => {
    if (legalContentResponse?.data) {
      setFormData({
        privacyPolicy: legalContentResponse.data.privacyPolicy || "Type Privacy Policy",
        termsAndConditions: legalContentResponse.data.termsAndConditions || "Type Platform Terms & Conditions",
      });
    }
  }, [legalContentResponse]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      const hasExistingData = !!legalContentResponse?.data;
      let res;
      if (hasExistingData) {
        res = await updateLegalContent(formData).unwrap();
      } else {
        res = await createLegalContent(formData).unwrap();
      }

      if (res?.success) {
        setIsEditing(false);
        Swal.fire({
          title: "Updated!",
          text: "Privacy Policy and Terms & Conditions have been updated successfully.",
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
        text: err?.data?.message || "Failed to update legal content.",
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
      {/* Privacy Policy Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-6">
        {/* Header Row */}
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-gray-900 font-sans">
            Privacy Policy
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

        {/* Textareas */}
        <div className="space-y-5">
          {/* Privacy Policy Textarea */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              Privacy Policy
            </label>
            <textarea
              name="privacyPolicy"
              value={formData.privacyPolicy}
              disabled={!isEditing}
              onChange={handleChange}
              rows={5}
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed resize-y"
            />
          </div>

          {/* Terms & Conditions Textarea */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              Terms & Conditions
            </label>
            <textarea
              name="termsAndConditions"
              value={formData.termsAndConditions}
              disabled={!isEditing}
              onChange={handleChange}
              rows={5}
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed resize-y"
            />
          </div>
        </div>
      </div>

      {/* Update Button */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleUpdate}
          disabled={!isEditing || isCreating || isUpdating}
          className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm flex items-center gap-2"
        >
          {(isCreating || isUpdating) && (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          )}
          Update
        </button>
      </div>
    </div>
  );
};

export default PrivacyPolicy;



// import React, { useState } from "react";
// import { Edit2 } from "lucide-react";
// import Swal from "sweetalert2";

// const PrivacyPolicy: React.FC = () => {
//   const [isEditing, setIsEditing] = useState(false);
//   const [formData, setFormData] = useState({
//     privacyPolicy: "Type Privacy Policy",
//     termsConditions: "Type Platform Terms & Conditions",
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleUpdate = () => {
//     setIsEditing(false);
//     Swal.fire({
//       title: "Updated!",
//       text: "Privacy Policy and Terms & Conditions have been updated successfully.",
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
      
//       {/* Privacy Policy Card */}
//       <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-6">
        
//         {/* Header Row */}
//         <div className="flex items-center justify-between">
//           <h2 className="text-[17px] font-bold text-gray-900 font-sans">
//             Privacy Policy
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

//         {/* Textareas */}
//         <div className="space-y-5">
          
//           {/* Privacy Policy Textarea */}
//           <div className="space-y-2">
//             <label className="text-[13px] font-semibold text-gray-600 font-sans">
//               Privacy Policy
//             </label>
//             <textarea
//               name="privacyPolicy"
//               value={formData.privacyPolicy}
//               disabled={!isEditing}
//               onChange={handleChange}
//               rows={5}
//               className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed resize-y"
//             />
//           </div>

//           {/* Terms & Conditions Textarea */}
//           <div className="space-y-2">
//             <label className="text-[13px] font-semibold text-gray-600 font-sans">
//               Terms & Conditions
//             </label>
//             <textarea
//               name="termsConditions"
//               value={formData.termsConditions}
//               disabled={!isEditing}
//               onChange={handleChange}
//               rows={5}
//               className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed resize-y"
//             />
//           </div>

//         </div>

//       </div>

//       {/* Update Button (matching the mockup exactly) */}
//       <div className="flex justify-end pt-2">
//         <button
//           onClick={handleUpdate}
//           disabled={!isEditing}
//           className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm"
//         >
//           Update
//         </button>
//       </div>

//     </div>
//   );
// };

// export default PrivacyPolicy;
