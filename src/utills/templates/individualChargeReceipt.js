// export const generateReceiptPDF = async (sampleData) => {
//   const chargeValues = JSON.parse(sampleData.charge_values);
//   const chargeAmount = sampleData?.charge_type === "Notice Charge" ?
//    chargeValues?.total_amt : chargeValues?.arbitration_fee +
//       chargeValues?.advocate_fee +
//       chargeValues?.paper_publication_fee?.basic_amt +
//       chargeValues?.paper_publication_fee?.gst_amt;

//   // Format the date
//   const formatDate = (dateStr) => {
//     if (!dateStr) return "";
//     return new Date(dateStr).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };
//   try {
//     // Function to load external scripts
//     const loadScript = (src) => {
//       return new Promise((resolve, reject) => {
//         // Check if script already exists
//         if (document.querySelector(`script[src="${src}"]`)) {
//           resolve();
//           return;
//         }

//         const script = document.createElement("script");
//         script.src = src;
//         script.onload = resolve;
//         script.onerror = reject;
//         document.head.appendChild(script);
//       });
//     };

//     // Load required libraries
//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
//     );
//     await loadScript(
//       "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
//     );

//     // Wait a bit for scripts to be fully loaded
//     await new Promise((resolve) => setTimeout(resolve, 200));

//     // Check if libraries are available
//     if (!window.html2canvas || !window.jspdf) {
//       throw new Error("Required libraries failed to load");
//     }

//     // Create a temporary container for the receipt
//     const tempContainer = document.createElement("div");
//     tempContainer.style.position = "absolute";
//     tempContainer.style.left = "-9999px";
//     tempContainer.style.top = "-9999px";
//     tempContainer.style.width = "800px";
//     tempContainer.style.backgroundColor = "white";
//     tempContainer.style.fontFamily = "Arial, sans-serif";

//     // Add it to body temporarily
//     document.body.appendChild(tempContainer);

//     // Create receipt HTML manually for better control
//     tempContainer.innerHTML = `
// <div style="font-family: Arial, sans-serif; background-color: white; padding: 32px; width: 800px; box-sizing: border-box;">
//   <!-- Header -->
//   <div style="text-align: center; margin-bottom: 24px;">
//     <h1 style="font-size: 24px; font-weight: bold; color: #7c3aed; margin: 0;">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</h1>
//     <p style="color: #6b7280; font-size: 16px; margin: 0;">Receipt Report</p>
//   </div>

//   <!-- Receipt Title -->
//   <div style="border-bottom: 2px solid #9ca3af; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
//     <h2 style="font-size: 36px; font-weight: bold; color: #7c3aed; margin: 0;">RECEIPT</h2>
//     <div style="text-align: right;">
//       <div style="margin-bottom: 8px;">
//         <span style="color: #6b7280;">Date: </span>
//         <span style="font-weight: 600;">${formatDate(
//           sampleData.charge_paid_date
//         )}</span>
//       </div>
//       <div>
//         <span style="color: #6b7280;">No. </span>
//         <span style="font-weight: 600;">${sampleData.receipt_no}</span>
//       </div>
//     </div>
//   </div>

//   <!-- Main Content -->
//   <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
//     <div style="display: flex; flex-direction: column; gap: 16px;">
//       <div>
//         <span style="font-weight: 600; color: #374151;">Received From: </span>
//         <span style="font-size: 18px;">${sampleData.full_name}</span>
//       </div>
//       <div>
//         <span style="font-weight: 600; color: #374151;">Amount: </span>
//         <span style="font-size: 18px;">₹ ${chargeAmount}</span>
//       </div>
//       <div>
//         <span style="font-weight: 600; color: #374151;">For Payment of: </span>
//         <span style="font-size: 18px;">${sampleData.charge_type}</span>
//       </div>
//     </div>

//     <div>
//       <div style="border: 2px solid #9ca3af; padding: 16px; margin-bottom: 16px; text-align: right;">
//         <div style="font-weight: 600; color: #374151;">Amount</div>
//         <div style="font-size: 24px; font-weight: bold;">₹ ${chargeAmount.toFixed(
//           2
//         )}</div>
//       </div>
//       <div>
//         <div style="font-weight: 600; color: #374151; margin-bottom: 8px;">Paid by:</div>
//         <div style="margin-bottom: 4px;">
//           ${sampleData.mode_of_payment} ${
//       sampleData.payment_type?.["cheque-trans_no"] || ""
//     }
//         </div>
//       </div>
//     </div>
//   </div>

//   <!-- Footer -->
//   <div style="font-size: 12px; color: #6b7280; text-align: center; padding-top: 16px; border-top: 1px solid #d1d5db;">
//     Receipt Template by Mayavaram Financial Corporation
//   </div>
// </div>
// `;

//     // Wait for content to render
//     await new Promise((resolve) => setTimeout(resolve, 300));

//     // Generate canvas from the temporary container
//     const canvas = await window.html2canvas(tempContainer, {
//       scale: 2,
//       useCORS: true,
//       allowTaint: true,
//       backgroundColor: "#ffffff",
//       width: 800,
//       height: tempContainer.scrollHeight,
//       logging: false,
//       removeContainer: false,
//     });

//     // Remove temporary container
//     document.body.removeChild(tempContainer);

//     const imgData = canvas.toDataURL("image/png");

//     // Calculate dimensions for A4
//     const imgWidth = 210; // A4 width in mm
//     const pageHeight = 295; // A4 height in mm
//     const imgHeight = (canvas.height * imgWidth) / canvas.width;

//     // Create PDF using the correct jsPDF reference
//     const { jsPDF } = window.jspdf;
//     const pdf = new jsPDF("p", "mm", "a4");

//     // Add the image to PDF
//     pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

//     // Generate filename with current date and receipt number
//     const filename = `Receipt_${sampleData.receipt_no}_${
//       new Date().toISOString().split("T")[0]
//     }.pdf`;

//     pdf.save(filename);

//     return { success: true, filename };
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     return { success: false, error: error.message };
//   }
// };

export const generateReceiptPDF = async (sampleData) => {
  const chargeValues = JSON.parse(sampleData.charge_values);
  const chargeAmount = [
    "Notice Charge",
    "Incidental Charges",
    "Property Advocate Charges",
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
