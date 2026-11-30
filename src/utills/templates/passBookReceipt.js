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
        script.src = src.trim();
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    };

    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    await new Promise((resolve) => setTimeout(resolve, 200));

    if (!window.html2canvas || !window.jspdf) {
      throw new Error("Required libraries failed to load");
    }

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");
    
    const transactions = passbookData?.transactions || [];
    const ROWS_PER_PAGE = 20;
    const totalPages = Math.ceil(transactions.length / ROWS_PER_PAGE);

    // Calculate totals from all transactions
    let totalSubscription = 0;
    let totalDividend = 0;
    let totalReceived = 0;

    transactions.forEach((txn) => {
      totalSubscription += parseFloat(txn.subscription || 0);
      totalDividend += parseFloat(txn.dividend || 0);
      totalReceived += parseFloat(txn.received || 0);
    });

    // Calculate closing balance: (subscription + dividend) - received
    const closingBalance = (totalSubscription + totalDividend) - totalReceived;

    // Generate each page
    for (let pageNum = 0; pageNum < totalPages; pageNum++) {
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
      
      // Get transactions for this page
      const startIdx = pageNum * ROWS_PER_PAGE;
      const endIdx = startIdx + ROWS_PER_PAGE;
      const pageTransactions = transactions.slice(startIdx, endIdx);
      
      const isFirstPage = pageNum === 0;
      const isLastPage = pageNum === totalPages - 1;

      // Hide header (logo + company info + passbook title + subscriber details) on pages after first
      if (!isFirstPage) {
        // Hide the logo and company info section
        const headerSection = iframeDoc.querySelector('div[style*="justify-content: space-evenly"]');
        if (headerSection) {
          headerSection.style.display = "none";
        }
        
        // Hide the subscriber info section (Ticket No, Name, Branch, Chit Id)
        const subscriberInfoSection = iframeDoc.querySelector('div[style*="grid-template-columns: 1fr 1fr"]')?.parentElement;
        if (subscriberInfoSection) {
          subscriberInfoSection.style.display = "none";
        }
      }

      // Generate rows
      const tbody = iframeDoc.getElementById("transaction-rows");
      if (tbody) {
        tbody.innerHTML = "";
        pageTransactions.forEach((txn) => {
          const row = iframeDoc.createElement("tr");
          row.innerHTML = `
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; box-sizing: border-box; font-size:12px; padding:0.5rem">
              ${txn.date || ""}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; box-sizing: border-box;font-size:12px; padding:0.5rem; min-width:100px; word-break:break-word;">
              ${txn.installment || ""}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; padding-left: 5px; box-sizing: border-box;font-size:12px; padding:0.5rem">
              ${txn.particulars || ""}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; box-sizing: border-box;font-size:12px; padding:0.5rem">
              ${txn.receiptNo || ""}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:12px; padding:0.5rem">
              ${txn.subscription || 0}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:12px; padding:0.5rem">
              ${txn.dividend || 0}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:12px; padding:0.5rem">
              ${txn.received || 0}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; font-weight: bold; box-sizing: border-box;font-size:12px; padding:0.5rem">
              ${txn.total || 0}
            </td>
          `;
          tbody.appendChild(row);
        });

        // Add totals row on last page
        if (isLastPage) {
          const totalsRow = iframeDoc.createElement("tr");
          totalsRow.innerHTML = `
            <td colspan="4" style="padding: 4px 3px; border: 0.5px solid #000; text-align: center; vertical-align: middle; line-height: 1.3; box-sizing: border-box; font-size:14px; padding:0.5rem; font-weight: bold; background-color: #f0f0f0;">
              TOTAL
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:14px; padding:0.5rem; font-weight: bold; background-color: #f0f0f0;">
              ${totalSubscription.toFixed(2)}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:14px; padding:0.5rem; font-weight: bold; background-color: #f0f0f0;">
              ${totalDividend.toFixed(2)}
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: left; vertical-align: middle; line-height: 1.3; padding-right: 5px; box-sizing: border-box;font-size:14px; padding:0.5rem; font-weight: bold; background-color: #f0f0f0;">
              Closing Bal
            </td>
            <td style="padding: 4px 3px; border: 0.5px solid #000; text-align: right; vertical-align: middle; line-height: 1.3; padding-right: 5px; font-weight: bold; box-sizing: border-box;font-size:14px; padding:0.5rem; background-color: #f0f0f0;">
              ${(totalSubscription + totalDividend + totalReceived).toFixed(2)}
            </td>
          `;
          tbody.appendChild(totalsRow);
        }
      }

      // Hide footer on all pages except last
      if (!isLastPage) {
        const footerSection = iframeDoc.querySelector('div[style*="border-top: 2px solid #000"]');
        if (footerSection) {
          footerSection.style.display = "none";
        }
      }

      // Replace placeholders
      const simpleReplacements = {
        "{{ticketNo}}": passbookData?.subscriberInfo?.ticketNo || "",
        "{{name}}": passbookData?.subscriberInfo?.name || "",
        "{{branch}}": passbookData?.subscriberInfo?.branch || "",
        "{{chitId}}": passbookData?.subscriberInfo?.chitId || "",
        "{{total}}": isLastPage ? totalSubscription.toFixed(2) : "",
        "{{excessAmount}}": isLastPage ? totalDividend.toFixed(2) : "",
        "{{closingBalance}}": isLastPage ? closingBalance.toFixed(2) : "",
      };

      let html = iframeDoc.body.innerHTML;
      for (const [placeholder, value] of Object.entries(simpleReplacements)) {
        const escaped = placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        html = html.replace(new RegExp(escaped, 'g'), String(value));
      }
      iframeDoc.body.innerHTML = html;

      await new Promise((resolve) => setTimeout(resolve, 300));

      // Generate canvas
      const canvas = await window.html2canvas(iframeDoc.body, {
        scale: 2.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        width: 800,
        logging: false,
      });

      document.body.removeChild(iframe);

      // Add to PDF
      const imgData = canvas.toDataURL("image/png");
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      if (pageNum > 0) {
        pdf.addPage();
      }
      
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
    }

    const filename = `Receipt_${passbookData?.subscriberInfo?.name || 'Passbook'}.pdf`;
    pdf.save(filename);

    return { success: true, filename, pages: totalPages };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};