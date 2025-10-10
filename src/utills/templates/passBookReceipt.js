

export const passbookReceiptPDF = async (passbookData) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  try {
    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src.trim()}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement("script");
        script.src = src.trim(); // Fix: remove trailing spaces!
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    // ✅ Fix: Remove extra spaces in URLs
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    await new Promise((resolve) => setTimeout(resolve, 200));

    if (!window.html2canvas || !window.jspdf) {
      throw new Error("Required libraries failed to load");
    }

    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.left = "-9999px";
    iframe.style.top = "-9999px";
    iframe.style.width = "800px";
    iframe.style.height = "600px";
    iframe.src = "/passBook-template.html";
    document.body.appendChild(iframe);

    await new Promise((resolve) => {
      iframe.onload = resolve;
    });

    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

    // ✅ Generate rows as DOM elements (not string replace)
    const tbody = iframeDoc.getElementById("transaction-rows");
    if (tbody) {
      tbody.innerHTML = ""; // Clear placeholder
      (passbookData?.transactions || []).forEach((txn) => {
        const row = iframeDoc.createElement("tr");
        row.innerHTML = `
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; box-sizing: border-box; font-size:12px;">
            ${txn.date || ""}
          </td>
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; box-sizing: border-box;font-size:12px;">
            ${txn.installment || ""}
          </td>
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: left; vertical-align: middle; line-height: 1.3; padding-left: 5px; box-sizing: border-box;font-size:12px;">
            ${txn.particulars || ""}
          </td>
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; box-sizing: border-box;font-size:12px;">
            ${txn.receiptNo || ""}
          </td>
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:12px;">
            ${txn.subscription || 0}
          </td>
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:12px;">
            ${txn.dividend || 0}
          </td>
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:12px;">
            ${txn.received || 0}
          </td>
          <td style="padding: 4px 3px; border: 1px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; font-weight: bold; box-sizing: border-box;font-size:12px;">
            ${txn.total || 0}
          </td>
        `;
        tbody.appendChild(row);
      });
    }

    // ✅ Replace simple placeholders
    const simpleReplacements = {
      "{{ticketNo}}": passbookData?.subscriberInfo?.ticketNo || "",
      "{{name}}": passbookData?.subscriberInfo?.name || "",
      "{{branch}}": passbookData?.subscriberInfo?.branch || "",
      "{{chitId}}": passbookData?.subscriberInfo?.chitId || "",
      "{{total}}": passbookData?.footer?.total || "0",
      "{{excessAmount}}": passbookData?.footer?.excessAmount || "",
      "{{closingBalance}}": passbookData?.footer?.closingBalance || "",
    };

    let html = iframeDoc.body.innerHTML;
    for (const [placeholder, value] of Object.entries(simpleReplacements)) {
      // Escape special regex chars
      const escaped = placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      html = html.replace(new RegExp(escaped, 'g'), String(value));
    }
    iframeDoc.body.innerHTML = html;

    await new Promise((resolve) => setTimeout(resolve, 300));

    const canvas = await window.html2canvas(iframeDoc.body, {
      scale: 2.5,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      width: 800,
      logging: false,
    });

    document.body.removeChild(iframe);

    const imgData = canvas.toDataURL("image/png");
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

    const filename = `Receipt_${passbookData?.subscriberInfo?.name || 'Passbook'}.pdf`;
    pdf.save(filename);

    return { success: true, filename };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};