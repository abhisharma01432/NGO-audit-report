// export default function SectionIdentity({ formData, setField, inputClass, errors }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">
//       <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
//         <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center"><span className="text-white font-bold text-lg">1</span></div>
//         <div>
//           <h3 className="text-xl font-bold text-gray-800">Organization Identity</h3>
//           <p className="text-xs text-gray-500">Basic information and contact details</p>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">NGO Name <span className="text-red-500">*</span></label>
//           <input name="ngoName" value={formData.ngoName} onChange={(e) => setField("ngoName", e.target.value)} className={`${inputClass("ngoName")} text-base`} placeholder="Enter full registered name of organization" />
//           {errors.ngoName && <div className="text-xs text-red-600 mt-2">{errors.ngoName}</div>}
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Registration Number <span className="text-red-500">*</span></label>
//           <input name="registrationNumber" value={formData.registrationNumber} onChange={(e) => setField("registrationNumber", e.target.value)} className={`${inputClass("registrationNumber")} text-base`} placeholder="Trust/Society/Section 8 Reg. No." />
//           {errors.registrationNumber && <div className="text-xs text-red-600 mt-2">{errors.registrationNumber}</div>}
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">PAN Number</label>
//           <input name="panNumber" value={formData.panNumber} onChange={(e) => setField("panNumber", e.target.value)} className={`${inputClass("panNumber")} text-base uppercase`} placeholder="AAAAA0000A" maxLength={10} />
//         </div>

//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Tax Exemptions</label>
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             <div className="relative">
//               <div className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 bg-white px-1">12A</div>
//               <input name="taxExemption12A" value={formData.taxExemption12A} onChange={(e) => setField("taxExemption12A", e.target.value)} className="border border-gray-200 p-3 pl-12 rounded-lg w-full" placeholder="Registration Number" />
//             </div>
//             <div className="relative">
//               <div className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 bg-white px-1">80G</div>
//               <input name="taxExemption80G" value={formData.taxExemption80G} onChange={(e) => setField("taxExemption80G", e.target.value)} className="border border-gray-200 p-3 pl-12 rounded-lg w-full" placeholder="Registration Number" />
//             </div>
//           </div>
//         </div>

//         <div className="lg:col-span-2">
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Registered Address</label>
//           <input name="address" value={formData.address} onChange={(e) => setField("address", e.target.value)} className={`${inputClass("address")} text-base`} placeholder="Complete registered office address with pin code" />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Contact Person</label>
//           <input name="contactPerson" value={formData.contactPerson} onChange={(e) => setField("contactPerson", e.target.value)} className={`${inputClass("contactPerson")} text-base`} placeholder="Name and designation" />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
//           <input type="email" name="contactEmail" value={formData.contactEmail} onChange={(e) => setField("contactEmail", e.target.value)} className="border border-gray-200 p-3 rounded-lg w-full" placeholder="contact@organization.org" />
//         </div>

//         <div>
//           <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
//           <input type="tel" name="contactPhone" value={formData.contactPhone} onChange={(e) => setField("contactPhone", e.target.value)} className="border border-gray-200 p-3 rounded-lg w-full" placeholder="+91 98765 43210" />
//         </div>
//       </div>
//     </div>
//   );
// }

// /* NOTE: default export kept at bottom for compatibility */
// // export default ReportForm;
import React, { memo } from "react";

function SectionIdentity({ formData, setField, inputClass, errors }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 mb-6 border border-gray-100">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">1</span>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800">Organization Identity</h3>
          <p className="text-xs text-gray-500">Basic information and contact details</p>
        </div>
      </div>

      {/* Fields */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* NGO Name */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            NGO Name <span className="text-red-500">*</span>
          </label>

          <input
            name="ngoName"
            value={formData.ngoName}
            onChange={(e) => setField("ngoName", e.target.value)}
            className={`${inputClass("ngoName")} text-base`}
            placeholder="Enter full registered name of organization"
          />

          {errors?.ngoName && (
            <div className="text-xs text-red-600 mt-2">{errors.ngoName}</div>
          )}
        </div>

        {/* Registration Number */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Registration Number <span className="text-red-500">*</span>
          </label>

          <input
            name="registrationNumber"
            value={formData.registrationNumber}
            onChange={(e) => setField("registrationNumber", e.target.value)}
            className={`${inputClass("registrationNumber")} text-base`}
            placeholder="Trust/Society/Section 8 Reg. No."
          />

          {errors?.registrationNumber && (
            <div className="text-xs text-red-600 mt-2">{errors.registrationNumber}</div>
          )}
        </div>

        {/* PAN Number */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            PAN Number
          </label>

          <input
            name="panNumber"
            value={formData.panNumber}
            onChange={(e) => setField("panNumber", e.target.value)}
            className={`${inputClass("panNumber")} text-base uppercase`}
            placeholder="AAAAA0000A"
            maxLength={10}
          />
        </div>

        {/* Tax Exemption Numbers */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tax Exemptions
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* 12A */}
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 bg-white px-1">
                12A
              </div>
              <input
                name="taxExemption12A"
                value={formData.taxExemption12A}
                onChange={(e) => setField("taxExemption12A", e.target.value)}
                className="border border-gray-200 p-3 pl-12 rounded-lg w-full"
                placeholder="Registration Number"
              />
            </div>

            {/* 80G */}
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 bg-white px-1">
                80G
              </div>
              <input
                name="taxExemption80G"
                value={formData.taxExemption80G}
                onChange={(e) => setField("taxExemption80G", e.target.value)}
                className="border border-gray-200 p-3 pl-12 rounded-lg w-full"
                placeholder="Registration Number"
              />
            </div>

          </div>
        </div>

        {/* Registered Address */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Registered Address
          </label>

          <input
            name="address"
            value={formData.address}
            onChange={(e) => setField("address", e.target.value)}
            className={`${inputClass("address")} text-base`}
            placeholder="Complete registered office address with pin code"
          />
        </div>

        {/* Contact Person */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Contact Person
          </label>

          <input
            name="contactPerson"
            value={formData.contactPerson}
            onChange={(e) => setField("contactPerson", e.target.value)}
            className={`${inputClass("contactPerson")} text-base`}
            placeholder="Name and designation"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            name="contactEmail"
            value={formData.contactEmail}
            onChange={(e) => setField("contactEmail", e.target.value)}
            className="border border-gray-200 p-3 rounded-lg w-full"
            placeholder="contact@organization.org"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Phone Number
          </label>

          <input
            type="tel"
            name="contactPhone"
            value={formData.contactPhone}
            onChange={(e) => setField("contactPhone", e.target.value)}
            className="border border-gray-200 p-3 rounded-lg w-full"
            placeholder="+91 98765 43210"
          />
        </div>

      </div>
    </div>
  );
}

export default memo(SectionIdentity);
