import React, { useState, useEffect } from "react";
import { Edit2, Loader2 } from "lucide-react";
import Swal from "sweetalert2";
import {
  useGetPaymentInfoQuery,
  useCreatePaymentInfoMutation,
  useUpdatePaymentInfoMutation,
} from "@/redux/features/admin/adminSetting/adminSettingApi";

const BillingInformation: React.FC = () => {
  const { data: paymentResponse, isLoading: isPaymentLoading } = useGetPaymentInfoQuery();
  const [createPaymentInfo, { isLoading: isCreating }] = useCreatePaymentInfoMutation();
  const [updatePaymentInfo, { isLoading: isUpdating }] = useUpdatePaymentInfoMutation();

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    paymentMethod: "",
    legalName: "",
    bankName: "",
    bankingNumber: "", // maps to bankAccountNumber
    routingNumber: "",
  });

  const hasExistingPaymentInfo = !!paymentResponse?.data;

  // Populate state from API
  useEffect(() => {
    if (paymentResponse?.data) {
      const payment = paymentResponse.data;
      setFormData({
        paymentMethod: payment.paymentMethod || "",
        legalName: payment.legalName || "",
        bankName: payment.bankName || "",
        bankingNumber: payment.bankAccountNumber || "",
        routingNumber: payment.routingNumber || "",
      });
    }
  }, [paymentResponse]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const payload = {
      paymentMethod: formData.paymentMethod,
      legalName: formData.legalName,
      bankName: formData.bankName,
      bankAccountName: formData.legalName, // Map to legalName
      bankAccountNumber: formData.bankingNumber,
      routingNumber: formData.routingNumber,
    };

    try {
      if (hasExistingPaymentInfo) {
        await updatePaymentInfo(payload).unwrap();
      } else {
        await createPaymentInfo(payload).unwrap();
      }

      setIsEditing(false);
      Swal.fire({
        title: "Billing Saved!",
        text: "Your billing information has been updated successfully.",
        icon: "success",
        confirmButtonColor: "#052318",
        customClass: {
          popup: "rounded-2xl font-sans",
          title: "font-sans text-xl font-bold text-gray-900",
          htmlContainer: "font-sans text-sm text-gray-500",
          confirmButton: "rounded-lg font-semibold text-sm px-4 py-2",
        },
      });
    } catch (err: any) {
      Swal.fire({
        title: "Error!",
        text: err?.data?.message || "Failed to save billing information.",
        icon: "error",
        confirmButtonColor: "#D92D20",
      });
    }
  };

  if (isPaymentLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3 bg-white border border-gray-100 rounded-2xl shadow-[0px_1px_3px_rgba(0,0,0,0.05)]">
        <Loader2 className="w-8 h-8 text-[#052318] animate-spin" />
        <p className="text-sm text-gray-500 font-sans font-medium">
          Loading billing information...
        </p>
      </div>
    );
  }

  const isSaving = isCreating || isUpdating;

  return (
    <div className="space-y-6">
      {/* Billing Information Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-[0px_1px_3px_0px_rgba(16,24,40,0.05)] space-y-6">
        {/* Header Row */}
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-gray-900 font-sans">
            Billing Information {hasExistingPaymentInfo ? "(default)" : "(not set)"}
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
          {/* Payment Method */}
          <div className="space-y-2">
            <label className="text-[13px] font-semibold text-gray-600 font-sans">
              Payment method
            </label>
            <input
              type={isEditing ? "text" : "password"}
              name="paymentMethod"
              value={formData.paymentMethod}
              disabled={!isEditing}
              onChange={handleChange}
              placeholder="e.g. Bank Transfer, Stripe"
              className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
            />
          </div>

          {/* Legal Name & Bank Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Legal Name */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                Legal Name
              </label>
              <input
                type="text"
                name="legalName"
                value={formData.legalName}
                disabled={!isEditing}
                onChange={handleChange}
                placeholder="Full legal name"
                className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
              />
            </div>

            {/* Bank Name */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                Bank Name
              </label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                disabled={!isEditing}
                onChange={handleChange}
                placeholder="Bank Name"
                className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
              />
            </div>
          </div>

          {/* Banking Number & Routing Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Banking Number */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                Banking Number
              </label>
              <input
                type="text"
                name="bankingNumber"
                value={
                  isEditing
                    ? formData.bankingNumber
                    : formData.bankingNumber
                    ? `**** **** **** ${formData.bankingNumber.slice(-4)}`
                    : ""
                }
                disabled={!isEditing}
                onChange={handleChange}
                placeholder="Account number"
                className="w-full bg-[#EAECEF]/65 border border-transparent rounded-xl px-4 py-3 text-[14px] text-gray-700 font-sans placeholder-gray-400 focus:outline-none focus:border-[#124E66] focus:bg-white transition-all disabled:cursor-not-allowed"
              />
            </div>

            {/* Routing Number */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-gray-600 font-sans">
                Routing Number
              </label>
              <input
                type="text"
                name="routingNumber"
                value={
                  isEditing
                    ? formData.routingNumber
                    : formData.routingNumber
                    ? `**** **** ${formData.routingNumber.slice(-4)}`
                    : ""
                }
                disabled={!isEditing}
                onChange={handleChange}
                placeholder="Routing number"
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
          disabled={!isEditing || isSaving}
          className="bg-[#052318] text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-[#093524] transition-all cursor-pointer font-sans disabled:opacity-50 disabled:cursor-not-allowed select-none shadow-sm flex items-center gap-2"
        >
          {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
          Save changes
        </button>
      </div>
    </div>
  );
};

export default BillingInformation;