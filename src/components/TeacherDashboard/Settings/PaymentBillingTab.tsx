import { useState, useEffect } from "react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  useGetPaymentInfoQuery,
  useCreatePaymentInfoMutation,
  useUpdatePaymentInfoMutation,
} from "@/redux/features/studentDashboard/settings/settingsApi";
import {
  PlusCircle,
  Building2,
  Pencil,
  ShieldCheck,
  Loader2,
  CreditCard,
  Lock,
  Hash,
  User,
  Landmark,
} from "lucide-react";

import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import type { SerializedError } from "@reduxjs/toolkit";

type PaymentForm = {
  legalName: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  routingNumber: string;
};

const FORM_FIELDS: {
  key: keyof PaymentForm;
  label: string;
  placeholder: string;
  icon: React.ReactNode;
  type?: string;
}[] = [
  {
    key: "legalName",
    label: "Legal Name",
    placeholder: "Your full legal name",
    icon: <User size={16} className="text-gray-400" />,
  },
  {
    key: "bankName",
    label: "Bank Name",
    placeholder: "e.g. Chase, Bank of America",
    icon: <Landmark size={16} className="text-gray-400" />,
  },
  {
    key: "bankAccountName",
    label: "Account Name",
    placeholder: "Name on your bank account",
    icon: <Building2 size={16} className="text-gray-400" />,
  },
  {
    key: "bankAccountNumber",
    label: "Account Number",
    placeholder: "Enter account number",
    icon: <CreditCard size={16} className="text-gray-400" />,
    type: "password",
  },
  {
    key: "routingNumber",
    label: "Routing Number",
    placeholder: "9-digit routing number",
    icon: <Hash size={16} className="text-gray-400" />,
  },
];

function getErrorMessage(err: FetchBaseQueryError | SerializedError): string {
  if ("status" in err) {
    const data = err.data as { message?: string } | undefined;
    return data?.message ?? "Request failed. Please try again.";
  }
  if ("message" in err && typeof err.message === "string") {
    return err.message;
  }
  return "Something went wrong.";
}

export default function PaymentBillingTab() {
  const { data, isLoading: isFetching, error } = useGetPaymentInfoQuery();
  const [createPayment, { isLoading: isCreating }] = useCreatePaymentInfoMutation();
  const [updatePayment, { isLoading: isUpdating }] = useUpdatePaymentInfoMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState<PaymentForm>({
    legalName: "",
    bankName: "",
    bankAccountName: "",
    bankAccountNumber: "",
    routingNumber: "",
  });

  const hasPaymentInfo = !error && !!data?.data;
  const paymentInfo = data?.data;
  const isSaving = isCreating || isUpdating;

  useEffect(() => {
    if (paymentInfo && isModalOpen) {
      setForm({
        legalName: paymentInfo.legalName ?? "",
        bankName: paymentInfo.bankName ?? "",
        bankAccountName: paymentInfo.bankAccountName ?? "",
        bankAccountNumber: paymentInfo.bankAccountNumber ?? "",
        routingNumber: paymentInfo.routingNumber ?? "",
      });
    } else if (!isModalOpen && !hasPaymentInfo) {
      setForm({
        legalName: "",
        bankName: "",
        bankAccountName: "",
        bankAccountNumber: "",
        routingNumber: "",
      });
    }
  }, [paymentInfo, isModalOpen, hasPaymentInfo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    const missing = FORM_FIELDS.find(({ key }) => !form[key]);
    if (missing) {
      toast.error(`Please fill in the ${missing.label} field.`);
      return;
    }

    const payload = { paymentMethod: "Bank Transfer", ...form };

    try {
      if (hasPaymentInfo) {
        const res = await updatePayment(payload).unwrap();
        toast.success(res.message ?? "Payment information updated successfully");
      } else {
        const res = await createPayment(payload).unwrap();
        toast.success(res.message ?? "Payment information added successfully");
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      toast.error(getErrorMessage(err as FetchBaseQueryError | SerializedError));
    }
  };

  if (isFetching) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-8 flex justify-center items-center h-48">
        <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-start justify-between mb-1">
          <div>
            <h2 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-1">
              Payment & Billing
            </h2>
            <p className="text-[12px] md:text-[14px] text-gray-400">
              Manage your payout methods and banking information
            </p>
          </div>
          {hasPaymentInfo && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 text-[13px] font-medium text-orange-500 hover:text-orange-600 border border-orange-200 hover:border-orange-300 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-all"
            >
              <Pencil size={13} />
              Edit
            </button>
          )}
        </div>

        <div className="mt-6">
          {!hasPaymentInfo ? (
            /* ── Empty State ── */
            <div className="flex flex-col items-center justify-center py-10 text-center border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/60">
              <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                <Building2 className="w-7 h-7 text-orange-400" />
              </div>
              <h3 className="text-[15px] font-semibold text-gray-800 mb-1">
                No payout method added
              </h3>
              <p className="text-[13px] text-gray-400 mb-5 max-w-xs">
                Add your bank account details to receive payouts for your lessons.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 bg-[#0E3128] hover:bg-[#0a2520] text-white px-5 py-2.5 rounded-xl text-[13px] font-medium transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                Add Payment Method
              </button>
            </div>
          ) : (
            /* ── Payment Info Card ── */
            <div className="rounded-xl border border-gray-100 bg-gray-50/50 overflow-hidden">
              {/* Bank header strip */}
              <div className="flex items-center gap-3 bg-[#0E3128] px-5 py-4">
                <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                  <Landmark className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-[14px]">
                    {paymentInfo?.bankName}
                  </p>
                  <p className="text-white/60 text-[12px]">Bank Transfer</p>
                </div>
              </div>

              {/* Details grid */}
              <div className="px-5 py-4 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                <InfoRow label="Legal Name" value={paymentInfo?.legalName} />
                <InfoRow label="Account Name" value={paymentInfo?.bankAccountName} />
                <InfoRow
                  label="Account Number"
                  value={`•••• •••• ${paymentInfo?.bankAccountNumber?.slice(-4) ?? "••••"}`}
                  mono
                />
                <InfoRow
                  label="Routing Number"
                  value={paymentInfo?.routingNumber}
                  mono
                />
              </div>

              {/* Footer badge */}
              <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-500" />
                <span className="text-[12px] text-green-600 font-medium">
                  Securely stored & encrypted
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Modal ── */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[480px] bg-white p-0 overflow-hidden rounded-2xl">
          {/* Modal Header */}
          <div className="bg-[#0E3128] px-6 py-5">
            <DialogHeader>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-white" />
                </div>
                <DialogTitle className="text-white text-[16px] font-semibold">
                  {hasPaymentInfo ? "Update Payment Method" : "Add Payment Method"}
                </DialogTitle>
              </div>
              <DialogDescription className="text-white/60 text-[13px] pl-11">
                Enter your banking details for payouts
              </DialogDescription>
            </DialogHeader>
          </div>

          {/* Form */}
          <div className="px-6 py-5 space-y-4">
            {FORM_FIELDS.map(({ key, label, placeholder, icon, type }) => (
              <div key={key}>
                <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
                  {label}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2">
                    {icon}
                  </span>
                  <input
                    name={key}
                    type={type ?? "text"}
                    value={form[key]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className="w-full border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-[13px] text-gray-700 placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0E3128]/20 focus:border-[#0E3128]/40 transition-all bg-gray-50/50"
                  />
                </div>
              </div>
            ))}

            {/* Security note */}
            <div className="flex items-center gap-2 bg-green-50 border border-green-100 rounded-lg px-3 py-2">
              <Lock size={13} className="text-green-500 shrink-0" />
              <p className="text-[12px] text-green-600">
                Your banking details are encrypted and stored securely.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 pb-5 flex justify-end gap-3">
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-[13px] font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-5 py-2 text-[13px] font-medium bg-[#0E3128] hover:bg-[#0a2520] text-white rounded-xl disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
            >
              {isSaving && <Loader2 size={13} className="animate-spin" />}
              {isSaving ? "Saving..." : hasPaymentInfo ? "Update" : "Save"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ── Helper Component ── */
function InfoRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value?: string | null;
  mono?: boolean;
}) {
  return (
    <div>
      <p className="text-[11px] text-gray-400 uppercase tracking-wide mb-0.5">
        {label}
      </p>
      <p
        className={`text-[13px] text-gray-800 font-medium ${mono ? "font-mono tracking-wider" : ""}`}
      >
        {value ?? "—"}
      </p>
    </div>
  );
}
