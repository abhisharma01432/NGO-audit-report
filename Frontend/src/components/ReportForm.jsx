// import React, { useCallback, useState } from "react";
// import SectionIdentity from "./SectionIdentity.jsx"
// import SectionGovernance from "./SectionGovernance.jsx";
// import SectionFinancial from "./SectionFinancial.jsx";
// import SectionPrograms from "./SectionPrograms.jsx";
// import SectionAuditor from "./SectionAuditor.jsx";
// import SectionSignatures from "./SectionSignatures.jsx";
// import SubmitSection from "./SubmitSection.jsx";

// export default function ReportForm({ loading, pdfBlob, onGenerateReport, onHendleDownload }) {

//   // --- form state ---
//   const [formData, setFormData] = useState({
//     ngoName: "",
//     registrationNumber: "", 
//     panNumber: "",
//     taxExemption12A: "",
//     taxExemption80G: "",
//     address: "",
//     contactPerson: "",
//     contactEmail: "",
//     contactPhone: "",
//     financialYear: "",
//     dateOfReport: "",
//     totalIncome: "",
//     totalExpenditure: "",
//     surplusDeficit: "",
//     sourcesOfFunds: "",
//     areasOfExpenditure: "",
//     numberOfBeneficiaries: "",
//     auditorName: "",
//     auditorRemarks: "",
//     boardChairName: "",
//     secretaryName: "",
//     presidentSignatureName: "",
//     auditorSignatureName: "",
//     bankDetails: "",
//     declaration: false,
//   });

//   const [programs, setPrograms] = useState([
//     { id: 1, name: "", income: "", expenditure: "", beneficiaries: "" },
//   ]);

//   const [attachments, setAttachments] = useState({
//     auditedStatements: null,
//     utilizationCertificates: null, // signature
//     other: null, // seal
//   });

//   const [errors, setErrors] = useState({});
//   const [status, setStatus] = useState({ loading: false, message: "", progress: 0 });
//   const [reportReady, setReportReady] = useState(false);

//   const setField = (name, value) => {
//     setFormData((prev) => ({ ...prev, [name]: value }));
//     setErrors((e) => ({ ...e, [name]: undefined }));
//   };

//   const handleFile = useCallback((name, file) => {
//   setAttachments((prev) => ({ ...prev, [name]: file })); //
// }, []);

//   const validate = () => {
//     const err = {};
//     if (!formData.ngoName?.trim()) err.ngoName = "NGO name is required";
//     if (!formData.registrationNumber?.trim()) err.registrationNumber = "Registration number is required";
//     if (!formData.financialYear?.trim()) err.financialYear = "Financial year is required";
//     if (!formData.totalIncome?.toString().trim()) err.totalIncome = "Total income required";
//     if (!formData.totalExpenditure?.toString().trim()) err.totalExpenditure = "Total expenditure required";
//     if (formData.totalIncome && isNaN(Number(formData.totalIncome))) err.totalIncome = "Enter valid number";
//     if (formData.totalExpenditure && isNaN(Number(formData.totalExpenditure))) err.totalExpenditure = "Enter valid number";
//     return err;
//   };

//   const handleGenerate = async () => {
//     const v = validate();
//     if (Object.keys(v).length) {
//       setErrors(v);
//       setStatus({ ...status, message: "Fix required fields" });
//       return;
//     }

//     try {
//       setStatus({ loading: true, message: "Submitting...", progress: 10 });

//       // ⭐⭐⭐ IMPORTANT CHANGE — attachments also passed ⭐⭐⭐
//       await onGenerateReport({ ...formData, programs }, attachments);

//       setReportReady(true);
//       setStatus({ loading: false, message: "Report generated", progress: 100 });
//     } catch (err) {
//       console.error(err);
//       setStatus({ loading: false, message: err?.message || "Network/server error", progress: 0 });
//     }
//   };

//   const inputClass = (name) =>
//     `border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-200 focus:border-blue-400 ${
//       errors[name] ? "border-red-400 bg-red-50" : "border-gray-200"
//     }`;

//   return (
//     <form className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
//       <div className="max-w-6xl mx-auto">

//         {/* Header */}
//         <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
//           <div className="flex items-start justify-between flex-wrap gap-4">

//             <div className="flex-1">
//               <div className="flex items-center gap-3 mb-2">
//                 <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
//                   <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
//                   </svg>
//                 </div>
//                 <div>
//                   <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">NGO Audit Report</h1>
//                   <p className="text-sm text-gray-500 mt-1">Annual Financial & Compliance Documentation</p>
//                 </div>
//               </div>

//               <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
//                 Comprehensive reporting form for auditors, donors, and regulatory compliance.
//               </p>
//             </div>

//             <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
//               <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Status</div>
//               <div className="text-sm font-bold text-gray-800">
//                 {status.loading ? "⏳ Processing..." : status.message || "✓ Ready to submit"}
//               </div>

//               {status.progress > 0 && (
//                 <div className="mt-3 h-2 bg-white rounded-full overflow-hidden shadow-inner">
//                   <div
//                     className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 rounded-full"
//                     style={{ width: `${status.progress}%` }}
//                   />
//                 </div>
//               )}
//             </div>

//           </div>
//         </div>

//         {/* Sections */}
//         <SectionIdentity formData={formData} setField={setField} inputClass={inputClass} errors={errors} />
//         <SectionGovernance formData={formData} setField={setField} inputClass={inputClass} errors={errors} />
//         <SectionFinancial formData={formData} setField={setField} inputClass={inputClass} errors={errors} />
//         <SectionPrograms programs={programs} setPrograms={setPrograms} />

//         <SectionAuditor
//           formData={formData}
//           setField={setField}
//           attachments={attachments}
//           handleFile={handleFile}
//           inputClass={inputClass}
//         />

//         <SectionSignatures formData={formData} setField={setField} inputClass={inputClass} />

//         <SubmitSection
//           reportReady={reportReady}
//           loading={loading}
//           pdfBlob={pdfBlob}
//           onHendleDownload={onHendleDownload}
//           handleGenerate={handleGenerate}
//           status={status}
//         />

//         {/* Footer */}
//         <div className="mt-6 text-center text-sm text-gray-500">
//           <p>
//             All information is processed securely. Fields marked with{" "}
//             <span className="text-red-500">*</span> are mandatory.
//           </p>
//         </div>

//       </div>
//     </form>
//   );
// }
import React, { useState, useCallback } from "react";
import SectionIdentity from "./SectionIdentity.jsx";
import SectionGovernance from "./SectionGovernance.jsx";
import SectionFinancial from "./SectionFinancial.jsx";
import SectionPrograms from "./SectionPrograms.jsx";
import SectionAuditor from "./SectionAuditor.jsx";
import SectionSignatures from "./SectionSignatures.jsx";
import SubmitSection from "./SubmitSection.jsx";

export default function ReportForm({ loading, pdfBlob, onGenerateReport, onHendleDownload }) {

  // --- form state ---
  const [formData, setFormData] = useState({
    ngoName: "",
    registrationNumber: "", 
    panNumber: "",
    taxExemption12A: "",
    taxExemption80G: "",
    address: "",
    contactPerson: "",
    contactEmail: "",
    contactPhone: "",
    financialYear: "",
    dateOfReport: "",
    totalIncome: "",
    totalExpenditure: "",
    surplusDeficit: "",
    sourcesOfFunds: "",
    areasOfExpenditure: "",
    numberOfBeneficiaries: "",
    auditorName: "",
    auditorRemarks: "",
    boardChairName: "",
    secretaryName: "",
    presidentSignatureName: "",
    auditorSignatureName: "",
    bankDetails: "",
    declaration: false,
  });

  // Program list
  const [programs, setPrograms] = useState([
    { id: 1, name: "", income: "", expenditure: "", beneficiaries: "" },
  ]);

  // Attachments
  const [attachments, setAttachments] = useState({
    auditedStatements: null,
    utilizationCertificates: null,
    other: null,
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ loading: false, message: "", progress: 0 });
  const [reportReady, setReportReady] = useState(false);

  // -------------------------
  // 🔥 OPTIMIZED FUNCTIONS
  // -------------------------

  const setField = useCallback((name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  }, []);

  const handleFile = useCallback((name, file) => {
    setAttachments((prev) => ({ ...prev, [name]: file }));
  }, []);

  const inputClass = useCallback(
    (name) =>
      `border p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-200 focus:border-blue-400 ${
        errors[name] ? "border-red-400 bg-red-50" : "border-gray-200"
      }`,
    [errors]
  );

  // -------------------------
  // 🔥 OPTIMIZED VALIDATION
  // -------------------------

  const rules = {
    ngoName: "NGO name is required",
    registrationNumber: "Registration number is required",
    financialYear: "Financial year is required",
    totalIncome: "Total income required",
    totalExpenditure: "Total expenditure required",
  };

  const validate = () => {
    const err = {};

    Object.keys(rules).forEach((key) => {
      if (!formData[key]?.toString().trim()) {
        err[key] = rules[key];
      }
    });

    ["totalIncome", "totalExpenditure"].forEach((key) => {
      if (formData[key] && isNaN(Number(formData[key]))) {
        err[key] = "Enter valid number";
      }
    });

    return err;
  };

  // -------------------------
  // 🔥 GENERATE REPORT
  // -------------------------

  const handleGenerate = async () => {
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      setStatus({ ...status, message: "Fix required fields" });
      return;
    }

    try {
      setStatus({ loading: true, message: "Submitting...", progress: 10 });

      await onGenerateReport({ ...formData, programs }, attachments);

      setReportReady(true);
      setStatus({ loading: false, message: "Report generated", progress: 100 });
    } catch (err) {
      console.error(err);
      setStatus({ loading: false, message: err?.message || "Network/server error", progress: 0 });
    }
  };

  // -------------------------
  // UI
  // -------------------------

  return (
    <form className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
          <div className="flex items-start justify-between flex-wrap gap-4">

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">NGO Audit Report</h1>
                  <p className="text-sm text-gray-500 mt-1">Annual Financial & Compliance Documentation</p>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">
                Comprehensive reporting form for auditors, donors, and regulatory compliance.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Status</div>
              <div className="text-sm font-bold text-gray-800">
                {status.loading ? "⏳ Processing..." : status.message || "✓ Ready to submit"}
              </div>

              {status.progress > 0 && (
                <div className="mt-3 h-2 bg-white rounded-full overflow-hidden shadow-inner">
                  <div
                    className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 rounded-full"
                    style={{ width: `${status.progress}%` }}
                  />
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Form Sections */}
        <SectionIdentity formData={formData} setField={setField} inputClass={inputClass} errors={errors} />
        <SectionGovernance formData={formData} setField={setField} inputClass={inputClass} errors={errors} />
        <SectionFinancial formData={formData} setField={setField} inputClass={inputClass} errors={errors} />
        <SectionPrograms programs={programs} setPrograms={setPrograms} />

        <SectionAuditor
          formData={formData}
          setField={setField}
          attachments={attachments}
          handleFile={handleFile}
          inputClass={inputClass}
        />

        <SectionSignatures formData={formData} setField={setField} inputClass={inputClass} />

        <SubmitSection
          reportReady={reportReady}
          loading={loading}
          pdfBlob={pdfBlob}
          onHendleDownload={onHendleDownload}
          handleGenerate={handleGenerate}
          status={status}
        />



        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            Fields marked with <span className="text-red-500">*</span> are mandatory.
          </p>
        </div>

      </div>
    </form>
  );
}