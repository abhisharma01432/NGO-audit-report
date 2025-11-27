import { useState } from "react";
import ReportForm from "./components/ReportForm.jsx";
import "./App.css";

function App() {
  const [pdfBlob, setPdfBlob] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async (formData, attachments) => {
    try {
      setLoading(true);

      // --- FormData create ---
      const fd = new FormData();
      fd.append("data", JSON.stringify(formData));

      // --- Attach Seal Image ---
      if (attachments?.other) {
        fd.append("sealImage", attachments.other);
      }

      // --- Attach Signature Image ---
      if (attachments?.utilizationCertificates) {
        fd.append("signImage", attachments.utilizationCertificates);
      }

      const res = await fetch("http://localhost:5000/api/report/generate", {
        method: "POST",
        body: fd,  // <- Header automatic set hoga
      });

      if (!res.ok) throw new Error("Failed to generate report");

      const blob = await res.blob();
      setPdfBlob(blob);
      setLoading(false);

    } catch (err) {
      console.error("Error generating report:", err);
      alert("Failed to generate report");
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!pdfBlob) return;
    const url = window.URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "NGO_Audit_Report.pdf";
    link.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <>
      <ReportForm 
        pdfBlob={pdfBlob} 
        loading={loading}
        onGenerateReport={handleGenerateReport}
        onHendleDownload={handleDownload} 
      />
    </>
  );
}

export default App;
