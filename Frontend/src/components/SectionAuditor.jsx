// export default function SectionAuditor({ formData, setField, attachments, handleFile, inputClass }) {
//   const onFile = (e) => handleFile(e.target.name, e.target.files?.[0] ?? null);

//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
//       <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
//         <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-lg">5</span></div>
//         <div>
//           <h3 className="text-xl font-bold text-gray-800">Auditor Remarks & Attachments</h3>
//           <p className="text-xs text-gray-500">Audit findings and supporting documents</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Auditor Name / Firm</label>
//           <input name="auditorName" value={formData.auditorName} onChange={(e) => setField("auditorName", e.target.value)} className={`${inputClass("auditorName")} text-base`} placeholder="Chartered Accountant firm name" />
//         </div>

//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Auditor Remarks / Qualifications</label>
//           <textarea name="auditorRemarks" value={formData.auditorRemarks} onChange={(e) => setField("auditorRemarks", e.target.value)} className="border border-gray-200 p-3 rounded-lg w-full h-32 resize-none" placeholder="Key audit observations, qualifications, recommendations, compliance issues, or certifications..." />
//         </div>

//         <div className="lg:col-span-2">
//           <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">
//             <h4 className="text-sm font-bold text-gray-800 mb-4">Document Attachments</h4>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div className="bg-white rounded-lg p-4 border border-gray-200">
//                 <label className="block text-xs font-semibold text-gray-700 mb-2">Audited Statements</label>
//                 <input type="file" name="auditedStatements" accept=".pdf" onChange={onFile} className="text-xs w-full" />
//                 {attachments.auditedStatements && <div className="mt-2 text-xs text-green-600">{attachments.auditedStatements.name}</div>}
//               </div>

//               <div className="bg-white rounded-lg p-4 border border-gray-200">
//                 <label className="block text-xs font-semibold text-gray-700 mb-2">sing photo upload</label>
//                 <input type="file" name="utilizationCertificates" accept=".pdf,.jpg,.png" onChange={onFile} className="text-xs w-full" />
//                 {attachments.utilizationCertificates && <div className="mt-2 text-xs text-green-600">{attachments.utilizationCertificates.name}</div>}
//               </div>

//               <div className="bg-white rounded-lg p-4 border border-gray-200">
//                 <label className="block text-xs font-semibold text-gray-700 mb-2">seal photo upload</label>
//                 <input type="file" name="other" accept=".pdf,.jpg,.png" onChange={onFile} className="text-xs w-full" />
//                 {attachments.other && <div className="mt-2 text-xs text-green-600">{attachments.other.name}</div>}
//               </div>

//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { memo, useCallback } from "react";

function SectionAuditor({ formData, setField, attachments, handleFile, inputClass }) {

  // 🔥 Memoized file handler — prevents re-renders
  const onFile = useCallback(
    (e) => handleFile(e.target.name, e.target.files?.[0] || null),
    [handleFile]
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">5</span>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800">Auditor Remarks & Attachments</h3>
          <p className="text-xs text-gray-500">Audit findings and supporting documents</p>
        </div>
      </div>

      {/* Form Body */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Auditor Name */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Auditor Name / Firm
          </label>
          <input
            name="auditorName"
            value={formData.auditorName}
            onChange={(e) => setField("auditorName", e.target.value)}
            className={`${inputClass("auditorName")} text-base`}
            placeholder="Chartered Accountant / Firm Name"
          />
        </div>

        {/* Auditor Remarks */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Auditor Remarks / Qualifications
          </label>
          <textarea
            name="auditorRemarks"
            value={formData.auditorRemarks}
            onChange={(e) => setField("auditorRemarks", e.target.value)}
            className="border border-gray-200 p-3 rounded-lg w-full h-32 resize-none"
            placeholder="Key audit observations, recommendations, or compliance issues..."
          />
        </div>

        {/* Attachments Box */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100">

            <h4 className="text-sm font-bold text-gray-800 mb-4">Document Attachments</h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              {/* Audited Statements */}
              <AttachmentBox
                label="Audited Statements"
                name="auditedStatements"
                accept=".pdf"
                file={attachments.auditedStatements}
                onFile={onFile}
              />

              {/* Signature Photo */}
              <AttachmentBox
                label="Signature Photo"
                name="utilizationCertificates"
                accept=".pdf,.jpg,.png"
                file={attachments.utilizationCertificates}
                onFile={onFile}
              />

              {/* Seal Photo */}
              <AttachmentBox
                label="Seal Photo"
                name="other"
                accept=".pdf,.jpg,.png"
                file={attachments.other}
                onFile={onFile}
              />

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// 🔥 Small optimized attachment component
const AttachmentBox = memo(function AttachmentBox({ label, name, accept, file, onFile }) {
  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <label className="block text-xs font-semibold text-gray-700 mb-2">{label}</label>
      
      <input
        type="file"
        name={name}
        accept={accept}
        onChange={onFile}
        className="text-xs w-full"
      />

      {file && (
        <div className="mt-2 text-xs text-green-600 truncate">
          {file.name}
        </div>
      )}
    </div>
  );
});

// ⚡ Memoize Entire Section
export default memo(SectionAuditor);
