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
import { PlusCircle, Building2, Edit2, ShieldCheck, Loader2 } from "lucide-react";

export default function PaymentBillingTab() {
  const { data, isLoading: isFetching, error } = useGetPaymentInfoQuery();
  const [createPayment, { isLoading: isCreating }] = useCreatePaymentInfoMutation();
  const [updatePayment, { isLoading: isUpdating }] = useUpdatePaymentInfoMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [form, setForm] = useState({
    legalName: "",
    bankName: "",
    bankAccountName: "",
    bankAccountNumber: "",
    routingNumber: "",
  });

  const hasPaymentInfo = !error && !!data?.data;
  const paymentInfo = data?.data;

  // Sync form with data when modal opens for updating
  useEffect(() => {
    if (paymentInfo && isModalOpen) {
      setForm({
        legalName: paymentInfo.legalName || "",
        bankName: paymentInfo.bankName || "",
        bankAccountName: paymentInfo.bankAccountName || "",
        bankAccountNumber: paymentInfo.bankAccountNumber || "",
        routingNumber: paymentInfo.routingNumber || "",
      });
    } else if (!isModalOpen) {
      // Clear form on close if adding
      if (!hasPaymentInfo) {
        setForm({
          legalName: "",
          bankName: "",
          bankAccountName: "",
          bankAccountNumber: "",
          routingNumber: "",
        });
      }
    }
  }, [paymentInfo, isModalOpen, hasPaymentInfo]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    if (!form.legalName || !form.bankName || !form.bankAccountName || !form.bankAccountNumber || !form.routingNumber) {
      toast.error("Please fill all the fields.");
      return;
    }

    const payload = {
      paymentMethod: "Bank Transfer",
      ...form,
    };

    try {
      if (hasPaymentInfo) {
        const res = await updatePayment(payload).unwrap();
        toast.success(res.message || "Payment information updated successfully");
      } else {
        const res = await createPayment(payload).unwrap();
        toast.success(res.message || "Payment information created successfully");
      }
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to save payment information");
    }
  };

  if (isFetching) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 p-8 flex justify-center items-center h-48">
        <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <h2 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-1">
          Payment & Billing
        </h2>
        <p className="text-[12px] md:text-[14px] text-gray-400 mb-6">
          Manage your payout methods and banking information
        </p>

        {!hasPaymentInfo ? (
          <div className="flex flex-col items-center justify-center py-10 md:py-14 text-center border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/50">
            <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mb-4">
              <Building2 className="w-7 h-7 text-orange-500" />
            </div>
            <h3 className="text-[15px] md:text-[16px] font-bold text-gray-900 mb-2">
              No payment method added
            </h3>
            <p className="text-[13px] text-gray-500 max-w-sm mb-6">
              Add a bank account to receive your payouts securely and directly to your bank.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-[#0E3128] hover:bg-black text-white px-5 py-2.5 rounded-xl text-[13px] font-medium transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              Add Payment Method
            </button>
          </div>
        ) : (
          <div className="border border-gray-200 rounded-xl p-5 md:p-6 bg-white shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-1.5 text-[12px] md:text-[13px] font-medium text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <Edit2 className="w-3.5 h-3.5" />
                Update
              </button>
            </div>
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 shrink-0">
                <Building2 className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h3 className="text-[15px] md:text-[16px] font-bold text-gray-900 mb-1">
                  Bank Transfer
                </h3>
                <p className="text-[13px] text-gray-500">
                  {paymentInfo?.bankName}
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-6 pt-4 border-t border-gray-100">
              <div>
                <p className="text-[11px] md:text-[12px] font-medium text-gray-400 mb-0.5">
                  Account Name
                </p>
                <p className="text-[13px] md:text-[14px] font-semibold text-gray-800">
                  {paymentInfo?.bankAccountName}
                </p>
              </div>
              <div>
                <p className="text-[11px] md:text-[12px] font-medium text-gray-400 mb-0.5">
                  Account Number
                </p>
                <p className="text-[13px] md:text-[14px] font-semibold text-gray-800">
                  •••• {paymentInfo?.bankAccountNumber?.slice(-4) || "****"}
                </p>
              </div>
              <div>
                <p className="text-[11px] md:text-[12px] font-medium text-gray-400 mb-0.5">
                  Legal Name
                </p>
                <p className="text-[13px] md:text-[14px] font-semibold text-gray-800">
                  {paymentInfo?.legalName}
                </p>
              </div>
              <div>
                <p className="text-[11px] md:text-[12px] font-medium text-gray-400 mb-0.5">
                  Routing Number
                </p>
                <p className="text-[13px] md:text-[14px] font-semibold text-gray-800">
                  {paymentInfo?.routingNumber}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-1.5 text-[11px] text-green-600 bg-green-50 w-fit px-2.5 py-1 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5" />
              Your banking details are securely stored.
            </div>
          </div>
        )}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px] p-6 rounded-2xl gap-0 bg-white">
          <DialogHeader className="mb-4 text-left">
            <DialogTitle className="text-[18px] md:text-[20px] font-bold text-gray-900">
              {hasPaymentInfo ? "Update Payment Method" : "Add Payment Method"}
            </DialogTitle>
            <DialogDescription className="text-[13px] md:text-[14px] text-gray-500">
              Please enter your valid bank details to receive payouts.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] md:text-[13px] font-medium text-gray-700">
                  Legal Name
                </label>
                <input
                  name="legalName"
                  value={form.legalName}
                  onChange={handleChange}
                  placeholder="e.g. Istiak Turjo"
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-[13px] outline-none focus:border-gray-400 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] md:text-[13px] font-medium text-gray-700">
                  Bank Name
                </label>
                <input
                  name="bankName"
                  value={form.bankName}
                  onChange={handleChange}
                  placeholder="e.g. Bank of America"
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-[13px] outline-none focus:border-gray-400 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] md:text-[13px] font-medium text-gray-700">
                Bank Account Name
              </label>
              <input
                name="bankAccountName"
                value={form.bankAccountName}
                onChange={handleChange}
                placeholder="e.g. Md Istiak Turjo"
                className="border border-gray-200 rounded-lg px-3 py-2.5 text-[13px] outline-none focus:border-gray-400 transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] md:text-[13px] font-medium text-gray-700">
                  Account Number
                </label>
                <input
                  name="bankAccountNumber"
                  value={form.bankAccountNumber}
                  onChange={handleChange}
                  placeholder="Enter account number"
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-[13px] outline-none focus:border-gray-400 transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] md:text-[13px] font-medium text-gray-700">
                  Routing Number
                </label>
                <input
                  name="routingNumber"
                  value={form.routingNumber}
                  onChange={handleChange}
                  placeholder="Enter routing number"
                  className="border border-gray-200 rounded-lg px-3 py-2.5 text-[13px] outline-none focus:border-gray-400 transition-colors"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-[13px] font-medium text-gray-600 hover:text-gray-800 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isCreating || isUpdating}
              className="bg-[#0E3128] hover:bg-black text-white px-5 py-2 rounded-lg text-[13px] font-medium transition-colors disabled:opacity-50 cursor-pointer"
            >
              {isCreating || isUpdating ? "Saving..." : hasPaymentInfo ? "Update Details" : "Save Details"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
