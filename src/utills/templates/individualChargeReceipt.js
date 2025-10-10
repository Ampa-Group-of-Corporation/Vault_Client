
export const generateReceiptPDF = async (sampleData) => {
  const chargeValues = JSON.parse(sampleData?.charge_values || "{}");
  const chargeAmount = [
    "Notice Charge",
    "Incidental Charges"
  ].includes(sampleData?.charge_type)
    ? chargeValues?.total_amt
    : chargeValues?.arbitration_fee +
      chargeValues?.advocate_fee +
      chargeValues?.paper_publication_fee?.basic_amt +
      chargeValues?.paper_publication_fee?.gst_amt;

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  try {
    // Load required libraries
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
    );
    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
    );
    await new Promise((resolve) => setTimeout(resolve, 200));

    if (!window.html2canvas || !window.jspdf) {
      throw new Error("Required libraries failed to load");
    }

    // Create an iframe to load the HTML template
    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.left = "-9999px";
    iframe.style.top = "-9999px";
    iframe.style.width = "800px";
    iframe.style.height = "600px";
    iframe.src = "/individualRecipt-template.html";

    document.body.appendChild(iframe);

    // Wait for iframe to load
    await new Promise((resolve) => {
      iframe.onload = resolve;
    });

    // Get iframe document
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

    // Replace placeholders with actual data
    const replacePlaceholders = (doc) => {
      const placeholders = {
        "{{full_name}}": sampleData.full_name || "",
        "{{charge_amount}}": chargeAmount || 0,
        "{{charge_type}}": sampleData.charge_type || "",
        "{{receipt_no}}": sampleData.receipt_no || "",
        "{{charge_paid_date}}": formatDate(sampleData.charge_paid_date),
        "{{charge_amount_fixed}}": chargeAmount.toFixed(2),
        "{{mode_of_payment}}": sampleData.mode_of_payment || "",
        "{{payment_details}}":
          sampleData.payment_type?.["cheque-trans_no"] || "",
      };

      let htmlContent = doc.body.innerHTML;
      for (const [placeholder, value] of Object.entries(placeholders)) {
        htmlContent = htmlContent.replace(new RegExp(placeholder, "g"), value);
      }
      doc.body.innerHTML = htmlContent;
    };

    replacePlaceholders(iframeDoc);

    // Wait for content to render
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Generate canvas from iframe content
    const canvas = await window.html2canvas(iframeDoc.body, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      width: 800,
      logging: false,
    });

    // Remove iframe
    document.body.removeChild(iframe);

    const imgData = canvas.toDataURL("image/png");

    // Create PDF
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

    const filename = `Receipt_${sampleData.receipt_no}_${
      new Date().toISOString().split("T")[0]
    }.pdf`;
    pdf.save(filename);

    return { success: true, filename };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};
