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
  Edit2,
  ShieldCheck,
  Loader2,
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
  const [createPayment, { isLoading: isCreating }] =
    useCreatePaymentInfoMutation();
  const [updatePayment, { isLoading: isUpdating }] =
    useUpdatePaymentInfoMutation();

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
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async () => {
    if (
      !form.legalName ||
      !form.bankName ||
      !form.bankAccountName ||
      !form.bankAccountNumber ||
      !form.routingNumber
    ) {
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
        toast.success(
          res.message ?? "Payment information updated successfully",
        );
      } else {
        const res = await createPayment(payload).unwrap();
        toast.success(
          res.message ?? "Payment information created successfully",
        );
      }

      setIsModalOpen(false);
    } catch (err: unknown) {
      toast.error(
        getErrorMessage(err as FetchBaseQueryError | SerializedError),
      );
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
          <div className="flex flex-col items-center justify-center py-10 text-center border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/50">
            <div className="w-14 h-14 bg-orange-50 rounded-full flex items-center justify-center mb-4">
              <Building2 className="w-7 h-7 text-orange-500" />
            </div>

            <h3 className="text-[15px] font-bold text-gray-900 mb-2">
              No payment method added
            </h3>

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-[#0E3128] text-white px-5 py-2.5 rounded-xl"
            >
              <PlusCircle className="w-4 h-4" />
              Add Payment Method
            </button>
          </div>
        ) : (
          <div className="border rounded-xl p-6">
            <button
              onClick={() => setIsModalOpen(true)}
              className="absolute right-4 top-4 text-orange-600"
            >
              <Edit2 />
              Update
            </button>

            <h3 className="font-bold mb-2">Bank Transfer</h3>

            <p>{paymentInfo?.bankName}</p>

            <div className="mt-4 text-sm text-gray-600">
              <p>Account: {paymentInfo?.bankAccountName}</p>
              <p>
                Number: ••••{" "}
                {paymentInfo?.bankAccountNumber?.slice(-4) ?? "****"}
              </p>
              <p>Routing: {paymentInfo?.routingNumber}</p>
            </div>

            <div className="flex items-center gap-2 text-green-600 mt-4">
              <ShieldCheck className="w-4 h-4" />
              Securely stored
            </div>
          </div>
        )}
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {hasPaymentInfo ? "Update Payment Method" : "Add Payment Method"}
            </DialogTitle>
            <DialogDescription>
              Enter your banking information
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {Object.entries(form).map(([key, value]) => (
              <input
                key={key}
                name={key}
                value={value}
                onChange={handleChange}
                placeholder={key}
                className="w-full border rounded-lg p-2"
              />
            ))}
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button onClick={() => setIsModalOpen(false)}>Cancel</button>

            <button
              onClick={handleSave}
              disabled={isCreating || isUpdating}
              className="bg-black text-white px-4 py-2 rounded-lg"
            >
              {isCreating || isUpdating ? "Saving..." : "Save"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
