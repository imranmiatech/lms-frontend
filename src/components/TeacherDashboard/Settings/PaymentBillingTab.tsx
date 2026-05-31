import { useState } from "react";

export default function PaymentBillingTab() {
  const [paymentMethod] = useState("Bank account");
  const [legalName, setLegalName] = useState("Istiak Turjo");
  const [bankName, setBankName] = useState("Bank of America");
  const [accountNumber, setAccountNumber] = useState("***********5946");
  const [routingNumber, setRoutingNumber] = useState("***********2569");

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6">
      <h2 className="text-[18px] font-bold text-gray-900 mb-6">
        Billing & Information
      </h2>

      <div className="space-y-5">
        <div>
          <label className="block text-[14px] font-medium text-gray-500 mb-1.5">
            Payment method
          </label>
          <div className="border-b border-gray-200 py-3">
            <p className="text-[14px] text-gray-700">{paymentMethod}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[14px] font-medium text-gray-500 mb-1.5">
              Legal Name
            </label>
            <input
              type="text"
              value={legalName}
              onChange={(e) => setLegalName(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-gray-500 mb-1.5">
              Bank Name
            </label>
            <input
              type="text"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-[14px] font-medium text-gray-500 mb-1.5">
              Banking/ Account number
            </label>
            <input
              type="text"
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-gray-500 mb-1.5">
              Routing Number
            </label>
            <input
              type="text"
              value={routingNumber}
              onChange={(e) => setRoutingNumber(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-[14px] text-gray-700 outline-none focus:border-gray-400 transition-colors"
            />
          </div>
        </div>

        <div className="pt-2">
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-7 py-3 rounded-xl text-[14px] font-semibold transition-colors">
            Save bank account
          </button>
        </div>
      </div>
    </div>
  );
}
