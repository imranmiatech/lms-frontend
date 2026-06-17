import { useState } from "react";
import { CloudDownload } from "lucide-react";
// import Pagination from "./Pagination";
import { downloadDummyPDF } from "@/utils/dummyDownload";
import Pagination from "@/pages/student/Payments/components/Pagination";

export default function PaymentHistoryTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Generate 25 dummy items for testing pagination
  const allTableData = Array.from({ length: 25 }, (_, i) => ({
    invoice: `INV-2023-${1245 + i}`,
    method: { type: "visa", card: `**** **** **** ${4025 + (i % 10)}` },
    teacher: [
      "Black, Marvin",
      "Flores, Juanita",
      "Miles, Esther",
      "Henry, Arthur",
      "Cooper, Kristin",
      "Nguyen, Shane",
    ][i % 6],
    amount: `$${25 + (i % 5) * 5}.00`,
    date: `December ${15 - (i % 10)}, 2024`,
  }));

  const totalPages = Math.ceil(allTableData.length / itemsPerPage);
  const currentTableData = allTableData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm w-full overflow-hidden">
        {/* Table Header Section */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
          <h2 className="text-[16px] sm:text-[18px] font-semibold text-[#374151]">
            Payment History
          </h2>
          <button
            onClick={() =>
              downloadDummyPDF(
                "All_Invoices_Summary.pdf",
                "Braens Live Learning - Invoices Summary",
                `Downloaded on ${new Date().toLocaleDateString()}`,
                {
                  "Total Transactions": `${allTableData.length}`,
                  "Total Amount Paid": `$${allTableData.reduce((acc, row) => acc + parseFloat(row.amount.replace("$", "")), 0).toFixed(2)}`,
                  Status: "All Transactions Successful",
                },
              )
            }
            className="px-3 py-1.5 sm:px-4 sm:py-2 border border-gray-300 rounded-lg text-[13px] sm:text-[14px] text-[#374151] font-medium hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Download All
          </button>
        </div>

        {/* Table Content (Scrollable on mobile) */}
        <div className="w-full overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Table Headers */}
            <div className="grid grid-cols-6 gap-4 px-6 py-4 bg-white border-b border-gray-100">
              <div className="text-[13px] font-medium text-[#6B7280]">
                Invoice
              </div>
              <div className="text-[13px] font-medium text-[#6B7280]">
                Payment Method
              </div>
              <div className="text-[13px] font-medium text-[#6B7280]">
                Teacher
              </div>
              <div className="text-[13px] font-medium text-[#6B7280]">
                Amount
              </div>
              <div className="text-[13px] font-medium text-[#6B7280]">Date</div>
              <div className="text-[13px] font-medium text-[#6B7280] text-right"></div>
            </div>

            {/* Table Rows */}
            <div className="flex flex-col">
              {currentTableData.map((row, index) => (
                <div
                  key={index}
                  className="grid grid-cols-6 gap-4 px-6 py-5 items-center border-b border-gray-100 hover:bg-gray-50 transition-colors bg-white"
                >
                  <div className="text-[14px] font-medium text-[#111827]">
                    {row.invoice}
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-8 h-5 bg-[#E2E8F0] rounded flex items-center justify-center text-[10px] font-bold text-[#1E3A8A]">
                      VISA
                    </div>
                    <span className="text-[14px] text-[#4B5563] tracking-wider">
                      {row.method.card}
                    </span>
                  </div>

                  <div>
                    <span className="text-[14px] font-medium text-[#0E3128] underline decoration-[#0E3128] underline-offset-2 cursor-pointer hover:opacity-80">
                      {row.teacher}
                    </span>
                  </div>

                  <div className="text-[14px] font-semibold text-[#374151]">
                    {row.amount}
                  </div>

                  <div className="text-[14px] text-[#6B7280]">{row.date}</div>

                  <div className="flex items-center justify-end">
                    <button
                      onClick={() =>
                        downloadDummyPDF(
                          `${row.invoice}.pdf`,
                          "Braens Live Learning - Invoice",
                          `Invoice ID: ${row.invoice}`,
                          {
                            Teacher: row.teacher,
                            "Amount Paid": row.amount,
                            "Payment Date": row.date,
                            Method: `${row.method.type.toUpperCase()} (${row.method.card})`,
                            Status: "Paid",
                          },
                        )
                      }
                      className="text-[#F97316] hover:bg-[#FFF7ED] p-2 rounded-lg transition-colors cursor-pointer"
                      title="Download Invoice"
                    >
                      <CloudDownload size={20} strokeWidth={2} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pagination Footer */}
      <div className="mt-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          totalItems={allTableData.length}
          itemsPerPage={itemsPerPage}
        />
      </div>
    </>
  );
}

