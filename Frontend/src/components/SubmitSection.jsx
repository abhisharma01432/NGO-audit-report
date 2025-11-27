// export default function SubmitSection({ reportReady, loading, pdfBlob, onHendleDownload, handleGenerate, status }) {
//   return (
//     <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 border border-blue-700 mb-8">
//       <div className="flex items-center justify-between flex-wrap gap-4">
//         <div className="text-white">
//           <h3 className="text-lg font-bold mb-1">Ready to Generate Report?</h3>
//           <p className="text-sm text-blue-100">Review all information before submission</p>
//         </div>

//         <div className="flex items-center gap-4">
//           {status?.message && <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white text-sm font-medium">{status.message}</div>}

//           {reportReady ? (
//             <>
//               {loading && <p className="text-white">Generating report, please wait...</p>}
//               {pdfBlob && (
//                 <div>
//                   <button onClick={onHendleDownload} className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-xl font-bold">Download Report</button>
//                 </div>
//               )}
//             </>
//           ) : (
//             <button type="button" onClick={handleGenerate} disabled={status?.loading} className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-xl font-bold">
//               {status?.loading ? (
//                 <span>Processing...</span>
//               ) : (
//                 <span>Generate Report</span>
//               )}
//             </button>
//           )}
//         </div>
//       </div> 
//     </div>
//   );
// }
import React, { memo } from "react";

function SubmitSection({ reportReady, loading, pdfBlob, onHendleDownload, handleGenerate, status }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 border border-blue-700 mb-8">
      
      <div className="flex items-center justify-between flex-wrap gap-4">

        {/* Left Text */}
        <div className="text-white">
          <h3 className="text-lg font-bold mb-1">Ready to Generate Report?</h3>
          <p className="text-sm text-blue-100">Review all information before submission</p>
        </div>

        {/* Right Buttons */}
        <div className="flex items-center gap-4">

          {/* Status Message */}
          {status?.message && (
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 text-white text-sm font-medium">
              {status.message}
            </div>
          )}

          {/* Download / Generate Button Area */}
          {reportReady ? (
            <>
              {loading && <p className="text-white">Generating report, please wait...</p>}

              {pdfBlob && (
                <button
                  onClick={onHendleDownload}
                  className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-xl font-bold"
                >
                  Download Report
                </button>
              )}
            </>
          ) : (
            <button
              type="button"
              onClick={handleGenerate}
              disabled={status?.loading}
              className="bg-white hover:bg-gray-50 text-blue-600 px-8 py-4 rounded-xl font-bold disabled:opacity-60"
            >
              {status?.loading ? "Processing..." : "Generate Report"}
            </button>
          )}
          
        </div>

      </div>
    </div>
  );
}

export default memo(SubmitSection);
