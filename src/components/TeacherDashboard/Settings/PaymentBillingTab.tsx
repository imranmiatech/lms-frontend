import { useState } from "react";

export default function PaymentBillingTab() {
  const [paymentMethod] = useState("Bank account");
  const [legalName, setLegalName] = useState("Istiak Turjo");
  const [bankName, setBankName] = useState("Bank of America");
  const [accountNumber, setAccountNumber] = useState("***********5946");
  const [routingNumber, setRoutingNumber] = useState("***********2569");

  // Pop up message state
  const [showPopup, setShowPopup] = useState(false);

  const handleSave = () => {
    setShowPopup(true);
    // 3 second por pop up ta chole jabe
    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 relative">
      {/* Pop up Message */}
      {showPopup && (
        <div className="absolute top-4 right-6 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg text-sm font-medium animate-bounce">
          ✅ Account saved successfully!
        </div>
      )}

      <h2 className="text-[16px] md:text-[18px] font-bold text-gray-900 mb-6">
        Billing & Information
      </h2>

      <div className="space-y-5">
        <div>
          <label className="block text-[12px] md:text-[14px] font-medium text-gray-500 mb-1.5">
            Payment method
          </label>
          <div className="border-b border-gray-200 py-3">
            <p className="text-[13px] md:text-[14px] text-gray-700">
              {paymentMethod}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            ["Legal Name", legalName, setLegalName],
            ["Bank Name", bankName, setBankName],
          ].map(([label, val, setter]) => (
            <div key={label as string}>
              <label className="block text-[12px] md:text-[14px] font-medium text-gray-500 mb-1.5">
                {label as string}
              </label>
              <input
                type="text"
                value={val as string}
                onChange={(e) =>
                  (setter as React.Dispatch<React.SetStateAction<string>>)(
                    e.target.value,
                  )
                }
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            ["Banking/ Account number", accountNumber, setAccountNumber],
            ["Routing Number", routingNumber, setRoutingNumber],
          ].map(([label, val, setter]) => (
            <div key={label as string}>
              <label className="block text-[12px] md:text-[14px] font-medium text-gray-500 mb-1.5">
                {label as string}
              </label>
              <input
                type="text"
                value={val as string}
                onChange={(e) =>
                  (setter as React.Dispatch<React.SetStateAction<string>>)(
                    e.target.value,
                  )
                }
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[13px] md:text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
              />
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button
            onClick={handleSave}
            className="bg-gray-800 hover:bg-gray-700 text-white
  px-3 py-1.5 text-[11px]
  sm:px-4 sm:py-2 sm:text-[12px]
  md:px-5 md:py-2.5 md:text-[13px]
  rounded-xl font-semibold transition-colors cursor-pointer"
          >
            Save bank account
          </button>
        </div>
      </div>
    </div>
  );
}
