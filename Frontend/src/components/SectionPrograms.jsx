// export default function SectionPrograms({ programs, setPrograms }) {
//   const addProgram = () => setPrograms((p) => [...p, { id: Date.now(), name: "", income: "", expenditure: "", beneficiaries: "" }]);
//   const removeProgram = (id) => setPrograms((p) => p.filter((x) => x.id !== id));
//   const updateProgram = (id, key, value) => setPrograms((p) => p.map((r) => (r.id === id ? { ...r, [key]: value } : r)));

//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
//       <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
//         <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-lg">4</span></div>
//         <div className="flex-1">
//           <h3 className="text-xl font-bold text-gray-800">Program-wise Breakdown</h3>
//           <p className="text-xs text-gray-500">Detailed financial distribution across programs</p>
//         </div>
//         <button type="button" onClick={addProgram} className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg">Add Program</button>
//       </div>

//       <div className="space-y-4">
//         {programs.map((pr, idx) => (
//           <div key={pr.id} className="bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-200 p-5 rounded-xl">
//             <div className="flex items-center justify-between mb-4">
//               <span className="text-sm font-bold text-gray-700">Program #{idx + 1}</span>
//               {programs.length > 1 && (
//                 <button type="button" onClick={() => removeProgram(pr.id)} className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs">Remove</button>
//               )}
//             </div>

//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
//               <div className="sm:col-span-2">
//                 <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Program Name</label>
//                 <input value={pr.name} onChange={(e) => updateProgram(pr.id, "name", e.target.value)} className="border border-gray-200 p-2.5 rounded-lg w-full text-sm" placeholder="e.g., Education Initiative" />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Income (₹)</label>
//                 <input value={pr.income} onChange={(e) => updateProgram(pr.id, "income", e.target.value)} className="border border-gray-200 p-2.5 rounded-lg w-full text-sm" placeholder="Amount" />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Expenditure (₹)</label>
//                 <input value={pr.expenditure} onChange={(e) => updateProgram(pr.id, "expenditure", e.target.value)} className="border border-gray-200 p-2.5 rounded-lg w-full text-sm" placeholder="Amount" />
//               </div>
//               <div>
//                 <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Beneficiaries</label>
//                 <input value={pr.beneficiaries} onChange={(e) => updateProgram(pr.id, "beneficiaries", e.target.value)} className="border border-gray-200 p-2.5 rounded-lg w-full text-sm" placeholder="Count" />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { memo, useCallback } from "react";

function SectionPrograms({ programs, setPrograms }) {

  // 🔥 Memoized functions (no re-renders)
  const addProgram = useCallback(() => {
    setPrograms((prev) => [
      ...prev,
      { id: Date.now(), name: "", income: "", expenditure: "", beneficiaries: "" }
    ]);
  }, [setPrograms]);

  const removeProgram = useCallback(
    (id) => setPrograms((prev) => prev.filter((x) => x.id !== id)),
    [setPrograms]
  );

  const updateProgram = useCallback(
    (id, key, value) =>
      setPrograms((prev) =>
        prev.map((p) => (p.id === id ? { ...p, [key]: value } : p))
      ),
    [setPrograms]
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">4</span>
        </div>

        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800">Program-wise Breakdown</h3>
          <p className="text-xs text-gray-500">Detailed financial distribution across programs</p>
        </div>

        <button
          type="button"
          onClick={addProgram}
          className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg"
        >
          Add Program
        </button>
      </div>

      {/* Programs List */}
      <div className="space-y-4">
        {programs.map((pr, idx) => (
          <ProgramCard
            key={pr.id}
            pr={pr}
            index={idx}
            total={programs.length}
            onRemove={removeProgram}
            onUpdate={updateProgram}
          />
        ))}
      </div>

    </div>
  );
}

// 🔥 Program Card component (isolated re-render)
const ProgramCard = memo(({ pr, index, total, onRemove, onUpdate }) => {
  return (
    <div className="bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-200 p-5 rounded-xl">

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-bold text-gray-700">Program #{index + 1}</span>

        {total > 1 && (
          <button
            type="button"
            onClick={() => onRemove(pr.id)}
            className="px-3 py-1.5 bg-red-50 text-red-600 rounded-lg text-xs"
          >
            Remove
          </button>
        )}
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {/* Name */}
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
            Program Name
          </label>

          <input
            value={pr.name}
            onChange={(e) => onUpdate(pr.id, "name", e.target.value)}
            className="border border-gray-200 p-2.5 rounded-lg w-full text-sm"
            placeholder="e.g., Education Initiative"
          />
        </div>

        {/* Income */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
            Income (₹)
          </label>

          <input
            value={pr.income}
            onChange={(e) => onUpdate(pr.id, "income", e.target.value)}
            className="border border-gray-200 p-2.5 rounded-lg w-full text-sm"
            placeholder="Amount"
          />
        </div>

        {/* Expenditure */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
            Expenditure (₹)
          </label>

          <input
            value={pr.expenditure}
            onChange={(e) => onUpdate(pr.id, "expenditure", e.target.value)}
            className="border border-gray-200 p-2.5 rounded-lg w-full text-sm"
            placeholder="Amount"
          />
        </div>

        {/* Beneficiaries */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">
            Beneficiaries
          </label>

          <input
            value={pr.beneficiaries}
            onChange={(e) => onUpdate(pr.id, "beneficiaries", e.target.value)}
            className="border border-gray-200 p-2.5 rounded-lg w-full text-sm"
            placeholder="Count"
          />
        </div>

      </div>
    </div>
  );
});

export default memo(SectionPrograms);
