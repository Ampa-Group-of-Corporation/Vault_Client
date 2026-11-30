export const generateFutureClosedGroupSummaryPDF = async (reportData, options = {}) => {
  try {


    const { showMonthTotals = false, dateName = "", title = "" } = options;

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

    // Load required libraries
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

    const { jsPDF } = window.jspdf;
    const pdf = new jsPDF("p", "mm", "a4");

    // Flatten all groups from all months
    const allGroups = [];
    reportData?.months?.forEach((monthData) => {
      (monthData.groups || []).forEach((group) => {
        allGroups.push({
          ...group,
          month: monthData.month
        });
      });
    });

    // Calculate grand totals from ALL groups
    const grandTotalChitValue = allGroups.reduce((sum, g) => sum + (g.chitValue || 0), 0);
    const grandTotalMembers = allGroups.reduce((sum, g) => sum + (g.members || 0), 0);

    const GROUPS_PER_PAGE = 18;
    const totalPages = Math.ceil(allGroups.length / GROUPS_PER_PAGE);

    // Generate each page
    for (let pageNum = 0; pageNum < totalPages; pageNum++) {
      const iframe = document.createElement("iframe");
      iframe.style.position = "absolute";
      iframe.style.left = "-9999px";
      iframe.style.top = "-9999px";
      iframe.style.width = "800px";
      iframe.style.height = "1200px";
      iframe.src = "/group-summary.html";
      document.body.appendChild(iframe);

      await new Promise((resolve) => {
        iframe.onload = resolve;
      });

      const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

      const isFirstPage = pageNum === 0;
      const isLastPage = pageNum === totalPages - 1;

      // Get groups for this page - 18 groups per page consistently
      const startIdx = pageNum * GROUPS_PER_PAGE;
      const endIdx = startIdx + GROUPS_PER_PAGE;
      const pageGroups = allGroups.slice(startIdx, endIdx);

      // Hide header on pages after first
      if (!isFirstPage) {
        const headerSection = iframeDoc.querySelector('.header');
        if (headerSection) {
          headerSection.style.display = "none";
        }

        const infoSection = iframeDoc.querySelector('.info-section');
        if (infoSection) {
          infoSection.style.display = "none";
        }
      }

      // Fill basic info
      const simpleReplacements = {
        "{{fromDate}}": reportData?.fromDate || "",
        "{{title}}": title || "Group Summary",
        "{{toDate}}": reportData?.toDate || "",
        "{{branch}}": reportData?.branch || "",
        "{{grandTotalChitValue}}": isLastPage
          ? grandTotalChitValue.toLocaleString("en-IN")
          : "",
        "{{grandTotalMembers}}": isLastPage
          ? grandTotalMembers.toString()
          : "",
      };

      let html = iframeDoc.body.innerHTML;
      for (const [placeholder, value] of Object.entries(simpleReplacements)) {
        const escaped = placeholder.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        html = html.replace(new RegExp(escaped, "g"), String(value));
      }
      iframeDoc.body.innerHTML = html;

      // Generate table with groups for this page
      const monthsContainer = iframeDoc.getElementById("months-container");
      if (monthsContainer) {
        monthsContainer.innerHTML = "";

        // Group by month for display
        const groupedByMonth = {};
        pageGroups.forEach((group) => {
          if (!groupedByMonth[group.month]) {
            groupedByMonth[group.month] = [];
          }
          groupedByMonth[group.month].push(group);
        });

        Object.entries(groupedByMonth).forEach(([month, groups]) => {
          // Create month section
          const monthSection = iframeDoc.createElement("div");
          monthSection.className = "month-section";

          // Month title
          const monthTitle = iframeDoc.createElement("div");
          monthTitle.className = "month-title";
          monthTitle.textContent = `Months: ${month}`;
          monthSection.appendChild(monthTitle);
          // Create table
          const table = iframeDoc.createElement("table");

          // Table header
          const thead = iframeDoc.createElement("thead");
          thead.innerHTML = `
            <tr>
              <th> ${dateName}</th>
              <th>Group No.</th>
              <th>Chit Value</th>
              <th>No. Of Members</th>
            </tr>
          `;
          table.appendChild(thead);

          // Table body
          const tbody = iframeDoc.createElement("tbody");

          // Add group rows
          groups.forEach((group) => {
            const row = iframeDoc.createElement("tr");
            row.innerHTML = `
              <td>${group.closingDate || ""}</td>
              <td class="text-left">
                ${group.groupNo || ""}
                <br>
                <span class="group-details">${group.details || ""}</span>
              </td>
              <td class="text-right">${(group.chitValue || 0).toLocaleString(
                "en-IN"
              )}</td>
              <td>${group.members || 0}</td>
            `;
            tbody.appendChild(row);
          });

          // Only add month total row if showMonthTotals is true
          if (showMonthTotals) {
            // Calculate totals for this month section on this page
            const monthTotal = groups.reduce(
              (sum, g) => sum + (g.chitValue || 0),
              0
            );
            const monthMembersTotal = groups.reduce(
              (sum, g) => sum + (g.members || 0),
              0
            );

            // Add total row for this month section
            const totalRow = iframeDoc.createElement("tr");
            totalRow.className = "total-row";
            totalRow.innerHTML = `
              <td colspan="2" class="text-right">Total</td>
              <td class="text-right">${monthTotal.toLocaleString("en-IN")}</td>
              <td>${monthMembersTotal}</td>
            `;
            tbody.appendChild(totalRow);
          }

          table.appendChild(tbody);
          monthSection.appendChild(table);
          monthsContainer.appendChild(monthSection);
        });
      }

      // Hide grand total on all pages except last
      // Find all elements with grand-total-row class and hide them
      const grandTotalRows = iframeDoc.querySelectorAll('.grand-total-row');
      grandTotalRows.forEach(row => {
        if (!isLastPage) {
          const parentTable = row.closest('table');
          if (parentTable) {
            parentTable.style.display = "none";
          }
        }
      });
      
      // Also hide any grand total section/container
      const grandTotalSection = iframeDoc.querySelector('.grand-total-section');
      if (grandTotalSection && !isLastPage) {
        grandTotalSection.style.display = "none";
      }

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

    const filename = `Future_Closed_Group_Summary_${
      reportData?.branch || "Report"
    }.pdf`;
    pdf.save(filename);

    return { success: true, filename, pages: totalPages };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};

// for low quality and faster

// const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4", compress: true });

// const tempCanvas = await window.html2canvas(iframeDoc.body, {
//   scale: 2,
//   useCORS: true,
//   backgroundColor: "#ffffff",
// });

// // Downsample smartly
// const downCanvas = document.createElement("canvas");
// const ctx = downCanvas.getContext("2d");
// downCanvas.width = tempCanvas.width * 0.75;
// downCanvas.height = tempCanvas.height * 0.75;
// ctx.imageSmoothingEnabled = true;
// ctx.imageSmoothingQuality = "high";
// ctx.drawImage(tempCanvas, 0, 0, downCanvas.width, downCanvas.height);

// // Encode as moderately compressed JPEG
// const imgData = downCanvas.toDataURL("image/jpeg", 0.7);

// // Add image with internal compression
// pdf.addImage(imgData, "JPEG", 0, 0, 210, (downCanvas.height * 210) / downCanvas.width, undefined, "FAST");
