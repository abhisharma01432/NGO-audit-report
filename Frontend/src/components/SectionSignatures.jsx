// export default function SectionSignatures({ formData, setField, inputClass }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
//       <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
//         <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-lg">6</span></div>
//         <div>
//           <h3 className="text-xl font-bold text-gray-800">Certification & Signatures</h3>
//           <p className="text-xs text-gray-500">Declaration and authorized signatories</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">President / Chairperson Name</label>
//           <input name="presidentSignatureName" value={formData.presidentSignatureName} onChange={(e) => setField("presidentSignatureName", e.target.value)} className={`${inputClass("presidentSignatureName")} text-base`} placeholder="Name for signature authorization" />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Auditor Signature Name</label>
//           <input name="auditorSignatureName" value={formData.auditorSignatureName} onChange={(e) => setField("auditorSignatureName", e.target.value)} className={`${inputClass("auditorSignatureName")} text-base`} placeholder="Auditor name for signature" />
//         </div>

//         <div className="lg:col-span-2 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-5 border border-amber-200">
//           <label className="inline-flex items-start gap-3 cursor-pointer group">
//             <input type="checkbox" name="declaration" checked={formData.declaration} onChange={(e) => setField("declaration", e.target.checked)} className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-200 w-5 h-5" />
//             <div className="flex-1">
//               <span className="text-sm font-semibold text-gray-800 block mb-1">Certification Declaration</span>
//               <span className="text-xs text-gray-600 leading-relaxed">I hereby certify that the information provided in this report is true, complete, and accurate to the best of my knowledge. All financial statements have been duly audited and comply with applicable regulations and standards.</span>
//             </div>
//           </label>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { memo } from "react";

function SectionSignatures({ formData, setField, inputClass }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">6</span>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800">Certification & Signatures</h3>
          <p className="text-xs text-gray-500">Declaration and authorized signatories</p>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* President Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            President / Chairperson Name
          </label>

          <input
            name="presidentSignatureName"
            value={formData.presidentSignatureName}
            onChange={(e) => setField("presidentSignatureName", e.target.value)}
            className={`${inputClass("presidentSignatureName")} text-base`}
            placeholder="Name for signature authorization"
          />
        </div>

        {/* Auditor Signature Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Auditor Signature Name
          </label>

          <input
            name="auditorSignatureName"
            value={formData.auditorSignatureName}
            onChange={(e) => setField("auditorSignatureName", e.target.value)}
            className={`${inputClass("auditorSignatureName")} text-base`}
            placeholder="Auditor name for signature"
          />
        </div>

        {/* Declaration Checkbox */}
        <div className="lg:col-span-2 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-5 border border-amber-200">
          <label className="inline-flex items-start gap-3 cursor-pointer group">

            <input
              type="checkbox"
              name="declaration"
              checked={formData.declaration}
              onChange={(e) => setField("declaration", e.target.checked)}
              className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-200 w-5 h-5"
            />

            <div className="flex-1">
              <span className="text-sm font-semibold text-gray-800 block mb-1">
                Certification Declaration
              </span>

              <span className="text-xs text-gray-600 leading-relaxed">
                I hereby certify that the information provided in this report is true, complete,
                and accurate to the best of my knowledge. All financial statements have been
                duly audited and comply with applicable regulations and standards.
              </span>
            </div>

          </label>
        </div>

      </div>
    </div>
  );
}

export default memo(SectionSignatures);
