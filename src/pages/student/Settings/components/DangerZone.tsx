import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useDeleteMyAccountMutation } from "@/redux/features/auth/authApi";
import { AlertCircle } from "lucide-react";

export default function DangerZone() {
  const [deleteAccount, { isLoading }] = useDeleteMyAccountMutation();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      await deleteAccount().unwrap();
      toast.success("Account deleted successfully");
      Cookies.remove("token");
      setIsOpen(false);
      navigate("/login");
    } catch (error: any) {
      toast.error(error?.data?.message || error?.error || "Failed to delete account");
      setIsOpen(false);
    }
  };

  return (
    <div className="bg-white rounded-[20px] border border-gray-100 p-6 sm:p-8">
      <h2 className="text-[20px] sm:text-[22px] font-semibold text-[#E14B5A] mb-3">
        Danger Zone
      </h2>
      <p className="text-[13px] sm:text-[14px] text-[#4B5563] mb-6">
        Irreversible actions that affect your account
      </p>

      <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogTrigger asChild>
          <button className="px-5 sm:px-6 py-2.5 sm:py-3 bg-[#E14B5A] hover:bg-[#c94150] text-white text-[14px] sm:text-[15px] font-medium rounded-lg transition-colors">
            Delete Account
          </button>
        </AlertDialogTrigger>
        <AlertDialogContent className="w-[95%] sm:max-w-[425px] rounded-2xl bg-white border border-gray-100 shadow-xl">
          <AlertDialogHeader>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mb-4">
              <AlertCircle className="h-6 w-6 text-red-600" />
            </div>
            <AlertDialogTitle className="text-center text-xl font-semibold text-gray-900">
              Are you sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-[15px] text-gray-500 mt-2">
              This action cannot be undone. This will permanently delete your account
              and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6 flex sm:flex-row flex-col gap-3 sm:justify-center w-full">
            <AlertDialogCancel className="mt-0 sm:mt-0 flex-1 rounded-lg border-gray-200">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
              disabled={isLoading}
              className="bg-[#E14B5A] hover:bg-[#c94150] text-white rounded-lg flex-1 disabled:opacity-50"
            >
              {isLoading ? "Deleting..." : "Delete Account"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
