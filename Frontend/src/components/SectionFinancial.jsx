// export default function SectionFinancial({ formData, setField, inputClass, errors }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
//       <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
//         <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-lg">3</span></div>
//         <div>
//           <h3 className="text-xl font-bold text-gray-800">Financial Summary</h3>
//           <p className="text-xs text-gray-500">Income, expenditure, and fund details</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Total Income (INR) <span className="text-red-500">*</span></label>
//           <div className="relative">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
//             <input name="totalIncome" value={formData.totalIncome} onChange={(e) => setField("totalIncome", e.target.value)} className={`${inputClass("totalIncome")} text-base pl-8`} placeholder="5000000" />
//           </div>
//           {errors.totalIncome && <div className="text-xs text-red-600 mt-2">{errors.totalIncome}</div>}
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Total Expenditure (INR) <span className="text-red-500">*</span></label>
//           <div className="relative">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
//             <input name="totalExpenditure" value={formData.totalExpenditure} onChange={(e) => setField("totalExpenditure", e.target.value)} className={`${inputClass("totalExpenditure")} text-base pl-8`} placeholder="4800000" />
//           </div>
//           {errors.totalExpenditure && <div className="text-xs text-red-600 mt-2">{errors.totalExpenditure}</div>}
//         </div>

//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Surplus / Deficit</label>
//           <input name="surplusDeficit" value={formData.surplusDeficit} onChange={(e) => setField("surplusDeficit", e.target.value)} className={`${inputClass("surplusDeficit")} text-base`} placeholder="Net surplus or deficit amount with explanation" />
//         </div>

//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Sources of Funds</label>
//           <textarea name="sourcesOfFunds" value={formData.sourcesOfFunds} onChange={(e) => setField("sourcesOfFunds", e.target.value)} className="border border-gray-200 p-3 rounded-lg w-full h-28 resize-none" placeholder="Detail the primary funding sources: grants, donations, government funding, membership fees, program income, etc." />
//         </div>

//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Areas of Expenditure</label>
//           <textarea name="areasOfExpenditure" value={formData.areasOfExpenditure} onChange={(e) => setField("areasOfExpenditure", e.target.value)} className="border border-gray-200 p-3 rounded-lg w-full h-28 resize-none" placeholder="Break down major expense categories: program costs, administrative expenses, salaries, capital expenditure, operational costs, etc." />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Beneficiaries</label>
//           <input name="numberOfBeneficiaries" value={formData.numberOfBeneficiaries} onChange={(e) => setField("numberOfBeneficiaries", e.target.value)} className={`${inputClass("numberOfBeneficiaries")} text-base`} placeholder="Approximate count" />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Primary Bank Details</label>
//           <input name="bankDetails" value={formData.bankDetails || ""} onChange={(e) => setField("bankDetails", e.target.value)} className={`${inputClass("bankDetails")} text-base`} placeholder="Bank name, Account no., IFSC code" />
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { memo } from "react";

function SectionFinancial({ formData, setField, inputClass, errors }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">3</span>
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Financial Summary</h3>
          <p className="text-xs text-gray-500">Income, expenditure, and fund details</p>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Total Income */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Total Income (INR) <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>

            <input
              name="totalIncome"
              value={formData.totalIncome}
              onChange={(e) => setField("totalIncome", e.target.value)}
              className={`${inputClass("totalIncome")} text-base pl-8`}
              placeholder="5000000"
            />
          </div>

          {errors.totalIncome && (
            <div className="text-xs text-red-600 mt-2">{errors.totalIncome}</div>
          )}
        </div>

        {/* Total Expenditure */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Total Expenditure (INR) <span className="text-red-500">*</span>
          </label>

          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>

            <input
              name="totalExpenditure"
              value={formData.totalExpenditure}
              onChange={(e) => setField("totalExpenditure", e.target.value)}
              className={`${inputClass("totalExpenditure")} text-base pl-8`}
              placeholder="4800000"
            />
          </div>

          {errors.totalExpenditure && (
            <div className="text-xs text-red-600 mt-2">{errors.totalExpenditure}</div>
          )}
        </div>

        {/* Surplus / Deficit */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Surplus / Deficit
          </label>
          <input
            name="surplusDeficit"
            value={formData.surplusDeficit}
            onChange={(e) => setField("surplusDeficit", e.target.value)}
            className={`${inputClass("surplusDeficit")} text-base`}
            placeholder="Net surplus or deficit amount with explanation"
          />
        </div>

        {/* Sources of Funds */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Sources of Funds
          </label>
          <textarea
            name="sourcesOfFunds"
            value={formData.sourcesOfFunds}
            onChange={(e) => setField("sourcesOfFunds", e.target.value)}
            className="border border-gray-200 p-3 rounded-lg w-full h-28 resize-none"
            placeholder="Detail primary funding sources: grants, donations, govt funding, program income, etc."
          />
        </div>

        {/* Areas of Expenditure */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Areas of Expenditure
          </label>
          <textarea
            name="areasOfExpenditure"
            value={formData.areasOfExpenditure}
            onChange={(e) => setField("areasOfExpenditure", e.target.value)}
            className="border border-gray-200 p-3 rounded-lg w-full h-28 resize-none"
            placeholder="Major expenses: program costs, salaries, admin, capital, operations, etc."
          />
        </div>

        {/* Beneficiaries */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Number of Beneficiaries
          </label>
          <input
            name="numberOfBeneficiaries"
            value={formData.numberOfBeneficiaries}
            onChange={(e) => setField("numberOfBeneficiaries", e.target.value)}
            className={`${inputClass("numberOfBeneficiaries")} text-base`}
            placeholder="Approximate count"
          />
        </div>

        {/* Bank Details */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Primary Bank Details
          </label>
          <input
            name="bankDetails"
            value={formData.bankDetails || ""}
            onChange={(e) => setField("bankDetails", e.target.value)}
            className={`${inputClass("bankDetails")} text-base`}
            placeholder="Bank name, Account no., IFSC code"
          />
        </div>

      </div>
    </div>
  );
}

export default memo(SectionFinancial);
