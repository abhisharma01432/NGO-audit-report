// export default function SectionGovernance({ formData, setField, inputClass, errors }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
//       <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
//         <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-lg">2</span></div>
//         <div>
//           <h3 className="text-xl font-bold text-gray-800">Report Details & Governance</h3>
//           <p className="text-xs text-gray-500">Period information and leadership</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Financial Year <span className="text-red-500">*</span></label>
//           <input name="financialYear" value={formData.financialYear} onChange={(e) => setField("financialYear", e.target.value)} className={`${inputClass("financialYear")} text-base`} placeholder="e.g. 2024-2025" />
//           {errors.financialYear && <div className="text-xs text-red-600 mt-2">{errors.financialYear}</div>}
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Report Date</label>
//           <input type="date" name="dateOfReport" value={formData.dateOfReport} onChange={(e) => setField("dateOfReport", e.target.value)} className={`${inputClass("dateOfReport")} text-base`} />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Board Chairperson / President</label>
//           <input name="boardChairName" value={formData.boardChairName} onChange={(e) => setField("boardChairName", e.target.value)} className={`${inputClass("boardChairName")} text-base`} placeholder="Full name" />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Secretary / CEO</label>
//           <input name="secretaryName" value={formData.secretaryName} onChange={(e) => setField("secretaryName", e.target.value)} className={`${inputClass("secretaryName")} text-base`} placeholder="Full name" />
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { memo } from "react";

function SectionGovernance({ formData, setField, inputClass, errors }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">2</span>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800">Report Details & Governance</h3>
          <p className="text-xs text-gray-500">Period information and leadership</p>
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Financial Year */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Financial Year <span className="text-red-500">*</span>
          </label>

          <input
            name="financialYear"
            value={formData.financialYear}
            onChange={(e) => setField("financialYear", e.target.value)}
            className={`${inputClass("financialYear")} text-base`}
            placeholder="e.g. 2024-2025"
          />

          {errors?.financialYear && (
            <div className="text-xs text-red-600 mt-2">{errors.financialYear}</div>
          )}
        </div>

        {/* Report Date */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Report Date
          </label>

          <input
            type="date"
            name="dateOfReport"
            value={formData.dateOfReport}
            onChange={(e) => setField("dateOfReport", e.target.value)}
            className={`${inputClass("dateOfReport")} text-base`}
          />
        </div>

        {/* Board Chairperson */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Board Chairperson / President
          </label>

          <input
            name="boardChairName"
            value={formData.boardChairName}
            onChange={(e) => setField("boardChairName", e.target.value)}
            className={`${inputClass("boardChairName")} text-base`}
            placeholder="Full name"
          />
        </div>

        {/* Secretary */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Secretary / CEO
          </label>

          <input
            name="secretaryName"
            value={formData.secretaryName}
            onChange={(e) => setField("secretaryName", e.target.value)}
            className={`${inputClass("secretaryName")} text-base`}
            placeholder="Full name"
          />
        </div>

      </div>
    </div>
  );
}

export default memo(SectionGovernance);
