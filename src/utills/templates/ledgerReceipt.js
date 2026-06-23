// export const imageToBase64 = (imagePath) => {
//   return new Promise((resolve, reject) => {
//     const img = new Image();
//     img.crossOrigin = "Anonymous";
//     img.onload = () => {
//       const canvas = document.createElement("canvas");
//       canvas.width = img.width;
//       canvas.height = img.height;
//       const ctx = canvas.getContext("2d");
//       ctx.drawImage(img, 0, 0);
//       try {
//         const base64 = canvas.toDataURL("image/png");
//         resolve(base64);
//       } catch (error) {
//         reject(error);
//       }
//     };
//     img.onerror = () => reject(new Error(`Failed to load image: ${imagePath}`));
//     img.src = imagePath;
//   });
// };

// const generateHTMLContent = (chitData) => {
//   return `
// <!DOCTYPE html>
// <html xmlns="http://www.w3.org/1999/xhtml" lang="" xml:lang="">
//   <head>
//     <title>Chit Fund Statement</title>
//     <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
//     <style type="text/css">
//       body { margin: 0; padding: 0; background-color: white; font-family: Helvetica, Arial, sans-serif; }
//       .chit-page { width: 1836px; height: 892px; position: relative; margin: 0; background-repeat: no-repeat; background-size: 1836px 892px; page-break-after: always; }
//       p { margin: 0; padding: 0; }
//       .ft10 { font-size: 16px; font-family: Helvetica; color: #000000; }
//       .ft9 { font-size: 14px; font-family: Helvetica; color: #000000; }
//       .ft11 { font-size: 14px; font-family: Helvetica; color: #000000; font-weight: bold; }
//       .ft12 { font-size: 16px; line-height: 17px; font-family: Helvetica; color: #000000; }
//       .ft20 { font-size: 16px; font-family: Helvetica; color: #000000; }
//       .ft21 { font-size: 14px; font-family: Helvetica; color: #000000; font-weight: bold; }
//       .ft22 { font-size: 16px; font-family: Helvetica; color: #000000; }
//       .ft30 { font-size: 16px; font-family: Helvetica; color: #000000; font-weight: bold;}
//       .ft31 { font-size: 16px; font-family: Helvetica; color: #000000; }
//     </style>
//   </head>
//   <body>
//     <div id="chit-document"></div>
//     <script>
//       const validTransactions = ${JSON.stringify(chitData?.Entry_section || [])};
//       const singleTransactions = validTransactions[0] || {};
//       const allTransactions = validTransactions.slice(1);
//       const chitInfo = ${JSON.stringify(chitData || {})};
//       const groupInfo = ${JSON.stringify(chitData.Main_section.group || {})};
//       const applicationInfo = ${JSON.stringify(chitData.Main_section.application || {})};
//       const auctionList = ${JSON.stringify(chitData?.Main_section?.auction || [])};
//       const paymentInfo = ${JSON.stringify(chitData.Main_section.payment || {})};
//       const rocDetailsInfo = ${JSON.stringify(chitData.Main_section.roc || {})};

//       const auctionInfo = auctionList.find(a => a.lot_no == applicationInfo.lot_no) || {};
//       // ── Helpers ───────────────────────────────────────────────────
//       const formatLabel = (str) => {
//         if (!str || str === "-" || str === "--") return "--";
//         return str.split("_")
//           .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
//           .join(" ");
//       };

//       const capFirst = (str) => {
//         if (!str || str === "-" || str === "--") return "--";
//         return str.charAt(0).toUpperCase() + str.slice(1);
//       };

//       const safeParse = (val) => {
//         try { return val ? JSON.parse(val) : null; }
//         catch { return null; }
//       };

//       // ── formatDate ────────────────────────────────────────────────
//       const formatDate = (dateStr) => {
//         if (!dateStr || typeof dateStr !== "string") return "-";
//         const [datePart = ""] = dateStr.trim().split(/[ T]/);
//         const [year, month, day] = datePart.split("-");
//         if (!year || !month || !day) return "-";
//         return day.padStart(2, "0") + "-" + month.padStart(2, "0") + "-" + year;
//       };

//       // ── Surety Display ────────────────────────────────────────────
//       const getSuretyDisplay = () => {
//         const a         = applicationInfo;
//         const p         = paymentInfo;
//         const appType   = a.surety_type;
//         const finalType = p.final_surety_type;

//         // ── Proposed Surety (applicationInfo) ─────────────────────
//         const getAppDisplay = () => {
//           if (appType === "property_security") {
//             return [
//               formatLabel(a.property_type),
//               formatLabel(capFirst(a.property_value)),
//               capFirst(a.surety_comment),
//             ].filter(v => v && v !== "--").join(" , ");
//           }
//           if (appType === "undertaking") return [
//           a.undertaking_months ,
//           capFirst(a.surety_comment),
//           ].filter(v => v && v !== "--").join(" , ");
//           if (appType === "personal_surety") {
//           let arr = [];
//           if (a.personal_surety_type === "employee_surety") {
//             arr.push(
//               formatLabel(a.employee_type),
//               a.annual_salary,
//               a.no_of_guarantee,
//             );
//           } else if (a.personal_surety_type === "business_surety") {
//             arr.push(
//               a.annual_salary,
//               a.no_of_guarantee,
//             );
//           }
//           arr.push(
//             formatLabel(a.personal_surety_type),
//             capFirst(a.surety_address),
//             capFirst(a.surety_comment)
//           );
//           return arr.filter(v => v && v !== "--").join(" , ");
//           }
//           if (appType === "others") return
//           [
//           formatLabel(a.other_surety_type),
//           capFirst(a.surety_comment),
//           ].filter(v => v && v !== "--").join(" , ");
//           if (["chit_undertaking","full_settlement","continuous_property","final_settlement"].includes(appType)) {
//             return [
//               a.surety_chit_id,
//               a.surety_lot_no,
//               a.surety_future_due,
//               capFirst(a.surety_address),
//               capFirst(a.surety_comment),
//             ].filter(v => v && v !== "--").join(" , ");
//           }
//           return "--";
//         };

//         // ── Final Surety (paymentInfo) ─────────────────────────────
//         const getFinalDisplay = () => {
//           if (!finalType) return null;
//           if (finalType === "property_security") {
//             const data = safeParse(p.property_security_value);
//             if (!data) return null;
//             const propValueType = data?.property_value?.type          || null;
//             const propData      = data?.property_value?.property_data || {};
//             const charges       = Array.isArray(data?.property_charges) ? data.property_charges : [];

//             const docHolder = propData.document_holder
//               ? capFirst(propData.document_holder) : null;
//             const regNo   = propData.registration_no || null;
//             const regDate = propData.registration_date
//               ? formatDate(propData.registration_date) : null;

//             const chargesStr = charges.length > 0
//               ? charges.map(c => {
//                   const parts = [];
//                   if (c.pledged_chit_id) parts.push(c.pledged_chit_id);
//                   if (c.pledged_name)    parts.push(c.pledged_name);
//                   if (c.pledged_future_due != null) parts.push("Due: " + c.pledged_future_due);
//                   return parts.join(" - ");
//                 }).filter(Boolean).join(",")
//               : null;

//             return [
//               formatLabel(data.property_type),
//               formatLabel(propValueType),
//               docHolder,
//               regNo,
//               regDate ? regDate : null,
//               chargesStr,
//               data.final_surety_comment ? capFirst(data.final_surety_comment) : null,
//             ].filter(v => v && v !== "--" && v !== "-").join(" , ");
//           }

//             if (finalType === "undertaking") {
//               const data = safeParse(p.undertaking_values);
//               return [
//                 data?.months,
//                 data?.final_surety_comment
//                   ? capFirst(data.final_surety_comment)
//                   : null,
//               ]
//                 .filter(v => v && v !== "--")
//                 .join(" , ") || "--";
//             }

//           if (finalType === "personal_surety") {
//             const data = safeParse(p.personal_surety_value);
//             if (!data) return null;

//             const noOfGuarantee = Number(data.no_of_guarantee) || 0;
//             const guarantees    = Array.isArray(data.guarantee_values) ? data.guarantee_values : [];

//             const displayCount = Math.min(noOfGuarantee, 5);
//             const displayList  = guarantees.slice(0, displayCount);
//             const guaranteeStr = displayList
//             .map((g, i) => {
//               const parts = [
//                 g.name ? capFirst(g.name) : null,
//                 g.address ? capFirst(g.address) : null,
//               ]
//                 .filter(Boolean)
//                 .join(" , ");

//               return (i + 1) + ". " + parts;
//             })
//             .map((text, i) => {
//               if (i === 3) return "<br>" + text;
//               return text;
//             })
//             .join(" , ");

//             const employeeType = data.employee_type
//             ? data.employee_type.split("_")[0] // take first part
//             : "";
//             const suretyType = p.personal_surety_type
//             ? p.personal_surety_type.split("_")[0] // take first part
//             : "";

//             return [
//               capFirst(suretyType) + " (" + capFirst(employeeType) + ")",
//               guaranteeStr || null,
//               data.final_surety_comment ? capFirst(data.final_surety_comment) : null,
//             ].filter(v => v && v !== "-" && v !== "--").join(" , ");
//           }
//           if (finalType === "others") {
//             const type = p.other_surety_type;

//             // 🔹 GOLD GUARANTEE
//               if (type === "gold_guarantee") {
//                 const data = safeParse(p.gold_guarantee_value);
//                 if (!data) return null;

//                 // 🔸 Item details (optional)
//                 const items = Array.isArray(data.item_details)
//                   ? data.item_details
//                   : [];

//                 const itemStr = items.length > 0
//                   ? items
//                       .map(function (it, i) {
//                         return (
//                           (i + 1) +
//                           ". " +
//                           [it.item_name, it.item_weight ? "Wt: " + it.item_weight : null]
//                             .filter(Boolean)
//                             .join(" - ")
//                         );
//                       })
//                       .join("<br>")
//                   : null;

//                 return [
//                   formatLabel(type), // Gold Guarantee
//                   data.total_weight ? "Weight: " + data.total_weight : null,
//                   data.no_of_item != null ? "Items: " + data.no_of_item : null,
//                   data.valuation_amt != null ? "Value: " + data.valuation_amt : null,
//                   data.locker_location,
//                   itemStr, // ✅ multiple items line by line
//                   data.final_surety_comment
//                     ? capFirst(data.final_surety_comment)
//                     : null,
//                 ]
//                   .filter(Boolean)
//                   .join(" , ");
//               }

//             // 🔹 SIP GUARANTEE
//             if (type === "sip_guarantee") {
//               const data = safeParse(p.sip_guarantee_value);
//               if (!data) return null;

//               return [
//                 formatLabel(type), // SIP Guarantee
//                 data.bank_name,
//                 data.issued_date ? formatDate(data.issued_date) : null,
//                 data.valid_date ? formatDate(data.valid_date) : null,
//                 data.prize_amount != null ? "Prize: " + data.prize_amount : null,
//                 data.no_of_split_guarantee != null
//                   ? "Split: " + data.no_of_split_guarantee
//                   : null,
//                 data.final_surety_comment
//                   ? capFirst(data.final_surety_comment)
//                   : null,
//               ]
//                 .filter(Boolean)
//                 .join(" , ");
//             }

//             if (type === "lic_policy") {
//               const data = safeParse(p.lic_policy_value);
//               if (!data) return null;

//               const policies = Array.isArray(data.policy_details)
//                 ? data.policy_details
//                 : [];

//               const policyStr = policies
//                 .map(function (pol, i) {
//                   const parts = [
//                     pol.policy_holder_name,
//                     pol.policy_no ? "Policy No: " + pol.policy_no : null,
//                     pol.policy_registration_no
//                       ? "Reg No: " + pol.policy_registration_no
//                       : null,
//                     pol.registration_date
//                       ? formatDate(pol.registration_date)
//                       : null,
//                     pol.surrender_value
//                       ? "Value: " + pol.surrender_value
//                       : null,
//                   ]
//                     .filter(Boolean)
//                     .join(" - ");

//                   return (i + 1) + ". " + parts;
//                 })
//                 .join("<br>");

//               return [
//                 formatLabel(type),
//                 policyStr,
//                 data.final_surety_comment
//                   ? capFirst(data.final_surety_comment)
//                   : null,
//               ]
//                 .filter(Boolean)
//                 .join(" , ");
//             }
//             if (type === "bank_guarantee") {
//               const data = safeParse(p.bank_guarantee_value);
//               if (!data) return null;

//               return [
//                 formatLabel(type),
//                 data.bank_name,
//                 data.bank_guarantee_no,
//                 data.bank_guarantee_amt != null
//                   ? "Amt: " + data.bank_guarantee_amt
//                   : null,
//                 data.issue_date ? formatDate(data.issue_date) : null,
//                 data.valid_date ? formatDate(data.valid_date) : null,
//                 data.final_surety_comment
//                   ? capFirst(data.final_surety_comment)
//                   : null,
//               ]
//                 .filter(Boolean)
//                 .join(" , ");
//             }

//             // 🔹 fallback (other types future use)
//             return formatLabel(type);
//           }

//           if (["chit_undertaking","full_settlement","continuous_property","final_settlement"].includes(finalType)) {
//             const keyMap = {
//               chit_undertaking   : "chit_undertaking_value",
//               full_settlement    : "full_settlement_value",
//               continuous_property: "continuous_property_value",
//               final_settlement   : "final_settlement_value",
//             };

//             const data = safeParse(p[keyMap[finalType]]);
//             if (!data) return null;

//             if (finalType === "continuous_property") {
//                 const data = safeParse(p.continuous_property_value);
//                 if (!data) return null;

//                 const charges = Array.isArray(data.charges_datas)
//                   ? data.charges_datas
//                   : [];

//                 const chargesStr = charges
//                   .map((c, i) => {
//                     const parts = [
//                       c.chit_id,
//                       c.full_name,
//                       c.termination_date ? formatDate(c.termination_date) : null,
//                       c.future_dues != null ? "Due: " + c.future_dues : null,
//                       c.document_type ? formatLabel(c.document_type) : null,
//                     ]
//                       .filter(Boolean)
//                       .join(" - ");

//                     return (i + 1) + ". " + parts;
//                   })
//                   .join("<br>"); // ✅ multiple lines

//                 return [
//                   chargesStr,
//                   data.final_surety_comment
//                     ? capFirst(data.final_surety_comment)
//                     : null,
//                 ]
//                   .filter(v => v && v !== "--")
//                   .join(" , ");
//               }

//              if (finalType === "chit_undertaking") {

//                 let resultArr = [];

//                 // 🔹 NON PRIZED CHIT
//                 if (data.non_prized_chit) {
//                   const npc = data.non_prized_chit;

//                   const npcStr = [
//                     npc.chit_id,
//                     npc.full_name,
//                     npc.termination_date ? formatDate(npc.termination_date) : null,
//                     npc.chit_credit?.credit_values?.Total
//                       ? "Total: " + npc.chit_credit.credit_values.Total
//                       : null
//                   ]
//                     .filter(Boolean)
//                     .join(" - ");

//                   resultArr.push(npcStr);
//                 }

//                 // 🔹 PRIZED CHIT (charges_value)
//                 if (
//                   data.prized_chit &&
//                   Array.isArray(data.prized_chit.charges_value)
//                 ) {
//                   const chargesStr = data.prized_chit.charges_value
//                     .map(function (c, i) {
//                       const parts = [
//                         c.chit_id,
//                         c.full_name,
//                         c.termination_date ? formatDate(c.termination_date) : null,
//                         c.future_dues != null ? "Due: " + c.future_dues : null,
//                       ]
//                         .filter(Boolean)
//                         .join(" - ");

//                       return (i + 1) + ". " + parts;
//                     })
//                     .join("<br>");

//                   resultArr.push(chargesStr);
//                 }

//                 return [
//                   resultArr.join("<br>"), // ✅ line by line
//                   data.final_surety_comment
//                     ? capFirst(data.final_surety_comment)
//                     : null,
//                 ]
//                   .filter(Boolean)
//                   .join(" , ");
//               }
//             if (finalType === "final_settlement") {
//               const data = safeParse(p.final_settlement_value);
//               if (!data) return null;

//               const mainStr = [
//                 data.chit_id,
//                 data.lot_no,
//                 data.full_name,
//                 data.termination_date ? formatDate(data.termination_date) : null,
//                 data.remaining_duration != null
//                   ? "Remaining: " + data.remaining_duration
//                   : null,
//                 data.future_dues != null ? "Due: " + data.future_dues : null,
//               ]
//                 .filter(Boolean)
//                 .join(" - ");

//               // 🔹 OTHER SETTLEMENT (optional)
//               let otherStr = null;

//               if (data.other_settlement) {
//                 otherStr = [
//                   data.other_chit_id,
//                   data.other_full_name,
//                   data.other_settlement_amt != null
//                     ? "Settle: " + data.other_settlement_amt
//                     : null,
//                 ]
//                   .filter(Boolean)
//                   .join(" - ");
//               }

//               return [
//                 mainStr,
//                 otherStr ? "<br>" + otherStr : null, // ✅ next line
//                 data.final_surety_comment
//                   ? capFirst(data.final_surety_comment)
//                   : null,
//               ]
//                 .filter(Boolean)
//                 .join(" , ");
//             }

//            if (Array.isArray(data.diminution_values) && data.diminution_values.length > 0) {
//             const dimStr = data.diminution_values
//               .map(function (d, i) {
//                 const parts = [
//                   d.chit_id,
//                   d.full_name,
//                   d.future_dues != null ? "Due: " + d.future_dues : null,
//                   d.settlement_amt ? "Settle: " + d.settlement_amt : null,
//                 ]
//                   .filter(Boolean)
//                   .join(" , ");

//                 return (i + 1) + ". " + parts;
//               })
//               .join("<br>");

//             return [
//               dimStr,
//               data.final_surety_comment
//                 ? capFirst(data.final_surety_comment)
//                 : null,
//             ]
//               .filter(v => v && v !== "--")
//               .join(" , ");
//           }

//           // ✅ ELSE normal data
//           return [
//             data.surety_chit_id || data.chit_id,
//             data.surety_lot_no || data.lot_no,
//             data.surety_future_due || data.future_dues,
//             capFirst(data.final_surety_comment),
//           ]
//             .filter(v => v && v !== "--")
//             .join(" , ");
//           }

//           return null;
//         };

//         const hasValidPayment =
//           p &&
//           typeof p === "object" &&
//           Object.keys(p).length > 0 &&
//           p.final_surety_type;

//         if (hasValidPayment) {
//           const finalDisplay = getFinalDisplay();
//           return finalDisplay || "--";
//         }

//         return getAppDisplay() || "--";
//       };

//       const truncateText = (text, limit = 120) => {
//           if (!text) return "";
//           return text.length > limit ? text.substring(0, limit) + "..." : text;
//       };

//       const suretyDisplay = getSuretyDisplay();

//       const formateCommence     = formatDate(groupInfo.commencement_date);
//       const formateTerminate    = formatDate(groupInfo.termination_date);
//       const formateAuction      = formatDate(auctionInfo.auction_date);
//       const formatePayment      = formatDate(paymentInfo.cheque_issued_date);
//       const formateSingle       = formatDate(singleTransactions.date);
//       const formatePso          = formatDate(rocDetailsInfo.pso_date);
//       const formateRegistration = formatDate(rocDetailsInfo.registration_date);

//       const isPaymentCompleted = paymentInfo.payment_final_approval === true &&
//                                  !!paymentInfo.cheque_issued_date;

//       const voucherDisplay     = isPaymentCompleted ? (paymentInfo.trans_id || '-') : '-';
//       const paymentDateDisplay = isPaymentCompleted ? formatePayment : '-';

//       let grandDueTotal      = 0;
//       let grandDividendTotal = 0;

//       const singleDue      = Number(singleTransactions.ins_due)     || 0;
//       const singleDividend = Number(singleTransactions.ins_dividend) || 0;
//       grandDueTotal      = singleDue;
//       grandDividendTotal = singleDividend;

//       const visibleAll = validTransactions.filter(t =>
//         t.date !== null && t.date !== undefined && t.date !== ""
//       );

//       const visibleFiltered = visibleAll.filter(t => {
//         const isPrize = typeof t.amount_type === "string" &&
//                         t.amount_type.toUpperCase().includes("PRIZE");
//         if (isPrize && !isPaymentCompleted) return false;
//         return true;
//       });
//       const lastVisible    = visibleFiltered[visibleFiltered.length - 1];
//       const closingBalance = Number(lastVisible?.total) || 0;

//       function createPage1() {
//         const page = document.createElement("div");
//         page.className = "chit-page";
//         page.style.backgroundImage = "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732215/rwcvoqn9o77rjqyo8mfl.png)";

//         const html = \`
//         <img src="https://res.cloudinary.com/dga5mslky/image/upload/v1774688992/logo_vp24bq.png"
//     style="position:absolute; top:35px; left:565px; width:108px; height:75px; object-fit:contain; z-index:10; background:white;" />
//     <p style="position:absolute;top:90px;left:760px;white-space:nowrap" class="ft10">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
//     <p style="position:absolute;top:50px;left:752px;white-space:nowrap" class="ft11">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</p>
//     <p style="position:absolute;top:125px;left:302px;white-space:nowrap" class="ft11">LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984/PUDUCHERY CHIT FUNDS RULES 1986</p>
//     <p style="position:absolute;top:159px;left:82px;white-space:nowrap" class="ft11">BRANCH</p>
//     <p style="position:absolute;top:185px;left:82px;white-space:nowrap" class="ft11">DATE OF</p>
//     <p style="position:absolute;top:206px;left:49px;white-space:nowrap" class="ft11">COMMENCEMENT</p>
//     <p style="position:absolute;top:185px;left:242px;white-space:nowrap" class="ft11">DATE OF</p>
//     <p style="position:absolute;top:206px;left:222px;white-space:nowrap" class="ft11">TERMINATION</p>
//     <p style="position:absolute;top:185px;left:360px;white-space:nowrap" class="ft11">SUBSCRIPTION</p>
//     <p style="position:absolute;top:206px;left:405px;white-space:nowrap" class="ft11">RS.</p>
//     <p style="position:absolute;top:197px;left:624px;white-space:nowrap" class="ft11">GROUP NO</p>
//     <p style="position:absolute;top:185px;left:860px;white-space:nowrap" class="ft11">DURATION</p>
//     <p style="position:absolute;top:206px;left:858px;white-space:nowrap" class="ft11">( MONTHS )</p>
//     <p style="position:absolute;top:185px;left:975px;white-space:nowrap" class="ft11">DATE OF</p>
//     <p style="position:absolute;top:206px;left:974px;white-space:nowrap" class="ft11">AUCTION</p>
//     <p style="position:absolute;top:234px;left:970px;white-space:nowrap" class="ft10">\${formateAuction}</p>
//     <p style="position:absolute;top:185px;left:1092px;white-space:nowrap" class="ft11">NO OF</p>
//     <p style="position:absolute;top:206px;left:1082px;white-space:nowrap" class="ft11">AUCTION</p>
//     <p style="position:absolute;top:234px;left:1110px;white-space:nowrap" class="ft10">\${auctionInfo.auction_no || '-'}/\${groupInfo.duration || '-'}</p>
//     <p style="position:absolute;top:197px;left:1205px;white-space:nowrap" class="ft11">PRIZE AMOUNT RS.</p>
//     <p style="position:absolute;top:234px;left:1250px;white-space:nowrap" class="ft10">\${auctionInfo.prize_amount || '-'}</p>
//     <p style="position:absolute;top:197px;left:1440px;white-space:nowrap" class="ft11">VOUCHER NO.</p>
//     <p style="position:absolute;top:234px;left:1430px;white-space:nowrap" class="ft10">\${voucherDisplay}</p>
//     <p style="position:absolute;top:197px;left:1632px;white-space:nowrap" class="ft11">DATE OF PAYMENT</p>
//     <p style="position:absolute;top:234px;left:1672px;white-space:nowrap" class="ft10">\${paymentDateDisplay}</p>
//     <p style="position:absolute;top:159px;left:215px;white-space:nowrap" class="ft10">\${applicationInfo.branch || '--'}</p>
//     <p style="position:absolute;top:309px;left:1244px;white-space:nowrap" class="ft10">\${applicationInfo.lot_no || '-'}</p>
//     <p style="position:absolute;top:234px;left:237px;white-space:nowrap" class="ft10">\${formateTerminate}</p>
//     <p style="position:absolute;top:234px;left:392px;white-space:nowrap" class="ft10">\${groupInfo.monthly_due || '-'}</p>
//     <p style="position:absolute;top:234px;left:604px;white-space:nowrap" class="ft10">\${groupInfo.chit_id || '-'}</p>
//     <p style="position:absolute;top:234px;left:892px;white-space:nowrap" class="ft10">\${groupInfo.duration || '-'}</p>
//     <p style="position:absolute;top:260px;left:113px;white-space:nowrap" class="ft11">OFFICE WHERE THE CHIT AGREEMENT</p>
//     <p style="position:absolute;top:281px;left:150px;white-space:nowrap" class="ft11">OF THE CHIT IS REGISTERED</p>
//     <p style="position:absolute;top:260px;left:494px;white-space:nowrap" class="ft11">REGISTRATION NO. OF THE CHIT AGREEMENT</p>
//     <p style="position:absolute;top:309px;left:508px;white-space:nowrap" class="ft11">AGREEMENT NO</p>
//     <p style="position:absolute;top:309px;left:703px;white-space:nowrap" class="ft11">PSO NO</p>
//     <p style="position:absolute;top:263px;left:966px;white-space:nowrap" class="ft11">SECTION - I</p>
//     <p style="position:absolute;top:285px;left:908px;white-space:nowrap" class="ft11">RECEIPTS AND PAYMENTS</p>
//     <p style="position:absolute;top:307px;left:899px;white-space:nowrap" class="ft11">IN RESPECT OF SUBSCRIBER</p>
//     <p style="position:absolute;top:309px;left:100px;white-space:nowrap" class="ft10">\${rocDetailsInfo.registration_office_name || '---'}</p>
//     <p style="position:absolute;top:347px;left:490px;white-space:nowrap" class="ft10">\${rocDetailsInfo.registration_no || '-'} - \${formateRegistration || '-'}</p>
//     <p style="position:absolute;top:347px;left:682px;white-space:nowrap" class="ft10">\${rocDetailsInfo.pso_no || '-'} - \${formatePso || '-'}</p>
//     <p style="position:absolute;top:234px;left:77px;white-space:nowrap" class="ft10">\${formateCommence}</p>
//     <p style="position:absolute;top:272px;left:1240px;white-space:nowrap" class="ft11">LOT NO</p>
//     <p style="position:absolute;top:272px;left:1405px;white-space:nowrap" class="ft11">NO. OF TICKETS TAKEN</p>
//     <p style="position:absolute;top:272px;left:1637px;white-space:nowrap" class="ft11">CHIT AMOUNT RS.</p>
//     <p style="position:absolute;top:309px;left:1465px;white-space:nowrap" class="ft10">\${applicationInfo.lot_no || '-'}</p>
//     <p style="position:absolute;top:309px;left:1675px;white-space:nowrap" class="ft10">\${groupInfo.amount || '-'}</p>
//     <p style="position:absolute;top:384px;left:86px;white-space:nowrap" class="ft11">NAME OF THE SUBSCRIBER</p>
//     <p style="position:absolute;top:421px;left:130px;white-space:nowrap" class="ft10">\${applicationInfo.salutation.charAt(0).toUpperCase() + applicationInfo.salutation.slice(1).toLowerCase()}. \${applicationInfo.full_name}</p>
//     <p style="position:absolute;top:384px;left:1185px;white-space:nowrap" class="ft11">NAME OF THE SURETY AND ADDRESS</p>
//     <p style="position:absolute;top:384px;left:370px;white-space:nowrap" class="ft11">SUBSCRIBER ADRESS</p>
//     <p style="position:absolute;top:410px;left:358px;white-space:nowrap; width:450px;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;white-space:normal;word-break:break-word;" class="ft10">\${applicationInfo.address || ''}, <br /> \${applicationInfo.city || ''}, \${applicationInfo.state || ''}, \${applicationInfo.pincode || ''}</p>
//     <p style="position:absolute;top:405px;left:850px;white-space:nowrap;width:950px;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;white-space:normal;word-break:break-word;" class="ft9">\${truncateText(suretyDisplay, 440)}</p>
//     <p style="position:absolute;top:472px;left:30px;white-space:nowrap" class="ft11">SECTION - II DEPOSIT AND WITHDRAWAL ACCOUNT OF THE FOREMAN</p>
//     <p style="position:absolute;top:493px;left:30px;white-space:nowrap" class="ft11">NAME OF THE BANK IN WHICH MONEY IS DEPOSITED</p>
//     <p style="position:absolute;top:472px;left:865px;white-space:nowrap" class="ft11">MODE OF</p>
//     <p style="position:absolute;top:493px;left:862px;white-space:nowrap" class="ft11">SECURITY</p>
//     <p style="position:absolute;top:484px;left:1540px;white-space:nowrap" class="ft11">STATUS&nbsp;&nbsp;&nbsp;&nbsp; <span style="font-size: 15px; line-height: 17px; font-weight:400; color:#000;">\${applicationInfo.app_status || '-'}</span></p>
//     <p style="position:absolute;top:475px;left:965px;white-space:nowrap" class="ft12">\${formatLabel(paymentInfo?.final_surety_type || applicationInfo?.surety_type) || '--'}</p>
//     <p style="position:absolute;top:546px;left:50px;white-space:nowrap" class="ft11">DATE</p>
//     <p style="position:absolute;top:600px;left:45px;white-space:nowrap" class="ft11">-</p>
//     <p style="position:absolute;top:522px;left:159px;white-space:nowrap" class="ft11">FOR WHAT PURPOSE</p>
//     <p style="position:absolute;top:544px;left:132px;white-space:nowrap" class="ft11">DEPOSITED OR WITHDRAWN</p>
//     <p style="position:absolute;top:534px;left:384px;white-space:nowrap" class="ft11">AMOUNT</p>
//     <p style="position:absolute;top:555px;left:374px;white-space:nowrap" class="ft11">DEPOSITED</p>
//     <p style="position:absolute;top:546px;left:495px;white-space:nowrap" class="ft11">INTEREST ACCRUING</p>
//     <p style="position:absolute;top:534px;left:666px;white-space:nowrap" class="ft11">BALANCE AFTER EACH TRANSACTION</p>
//     <p style="position:absolute;top:546px;left:979px;white-space:nowrap" class="ft11">AMOUNT WITHDRAWN</p>
//     <p style="position:absolute;top:546px;left:1240px;white-space:nowrap" class="ft11">BALANCE</p>
//     <p style="position:absolute;top:534px;left:1390px;white-space:nowrap" class="ft11">NUMBER IN THE DAY BOOK</p>
//     <p style="position:absolute;top:546px;left:1711px;white-space:nowrap" class="ft11">REMARKS</p>
//     <p style="position:absolute;top:522px;left:1603px;white-space:nowrap" class="ft11">SIGNATURE</p>
//     <p style="position:absolute;top:544px;left:1620px;white-space:nowrap" class="ft11">OF THE</p>
//     <p style="position:absolute;top:566px;left:1609px;white-space:nowrap" class="ft11">FOREMAN</p>
//     <p style="position:absolute;top:702px;left:58px;white-space:nowrap" class="ft21">DATE</p>
//     <p style="position:absolute;top:790px;left:40px;white-space:nowrap" class="ft10">\${formateSingle}</p>
//     <p style="position:absolute;top:665px;left:131px;white-space:nowrap" class="ft21">NUMBER</p>
//     <p style="position:absolute;top:686px;left:153px;white-space:nowrap" class="ft21">OF</p>
//     <p style="position:absolute;top:707px;left:132px;white-space:nowrap" class="ft21">INSTALL</p>
//     <p style="position:absolute;top:728px;left:142px;white-space:nowrap" class="ft21">MENT</p>
//     <p style="position:absolute;top:790px;left:145px;white-space:nowrap" class="ft22">\${(singleTransactions.amount_type || "").toUpperCase() === "SUB" ? singleTransactions.ins_no : singleTransactions.auction_no ?? "-"}</p>
//     <p style="position:absolute;top:670px;left:224px;white-space:nowrap" class="ft21">ON WHAT A/C</p>
//     <p style="position:absolute;top:691px;left:212px;white-space:nowrap" class="ft21">RECEIVED / PAID</p>
//     <p style="position:absolute;top:712px;left:207px;white-space:nowrap" class="ft21">BY THE FOREMAN</p>
//     <p style="position:absolute;top:790px;left:240px;white-space:nowrap" class="ft22">\${singleTransactions.amount_type || "-"}</p>
//     <p style="position:absolute;top:665px;left:372px;white-space:nowrap" class="ft21">AMOUNT OF</p>
//     <p style="position:absolute;top:686px;left:360px;white-space:nowrap" class="ft21">SUBSCRIPTION</p>
//     <p style="position:absolute;top:707px;left:378px;white-space:nowrap" class="ft21">FOR EACH</p>
//     <p style="position:absolute;top:728px;left:364px;white-space:nowrap" class="ft21">INSTALLMENT</p>
//     <p style="position:absolute;top:790px;left:385px;white-space:nowrap" class="ft22">\${singleTransactions.ins_due || "0"}</p>
//     <p style="position:absolute;top:665px;left:491px;white-space:nowrap" class="ft21">DIVIDEND DUE TO THE</p>
//     <p style="position:absolute;top:686px;left:507px;white-space:nowrap" class="ft21">SUBSCRIBER FOR</p>
//     <p style="position:absolute;top:707px;left:498px;white-space:nowrap" class="ft21">EACH INSTALLMENT</p>
//     <p style="position:absolute;top:790px;left:498px;white-space:nowrap" class="ft22">\${singleTransactions.ins_dividend || "0"}</p>
//     <p style="position:absolute;top:686px;left:675px;white-space:nowrap" class="ft21">JOURNAL VOUCHER /</p>
//     <p style="position:absolute;top:707px;left:707px;white-space:nowrap" class="ft21">RECEIPT NO.</p>
//     <p style="position:absolute;top:790px;left:680px;white-space:nowrap" class="ft22">\${singleTransactions.receipt_no || "-"}</p>
//     <p style="position:absolute;top:686px;left:867px;white-space:nowrap" class="ft21">DATE OF</p>
//     <p style="position:absolute;top:707px;left:849px;white-space:nowrap" class="ft21">REALISATION</p>
//     <p style="position:absolute;top:665px;left:997px;white-space:nowrap" class="ft21">AMOUNT PAID BY</p>
//     <p style="position:absolute;top:686px;left:1012px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
//     <p style="position:absolute;top:710px;left:982px;white-space:nowrap" class="ft21">SHARE</p>
//     <p style="position:absolute;top:732px;left:975px;white-space:nowrap" class="ft21">AMOUNT</p>
//     <p style="position:absolute;top:790px;left:970px;white-space:nowrap" class="ft22">\${singleTransactions.ins_due || "-"}</p>
//     <p style="position:absolute;top:725px;left:1079px;white-space:nowrap" class="ft21">INTEREST</p>
//     <p style="position:absolute;top:790px;left:1090px;white-space:nowrap" class="ft22">0</p>
//     <p style="position:absolute;top:665px;left:1191px;white-space:nowrap" class="ft21">AMOUNT</p>
//     <p style="position:absolute;top:686px;left:1186px;white-space:nowrap" class="ft21">RECEIVED</p>
//     <p style="position:absolute;top:710px;left:1190px;white-space:nowrap" class="ft21">BACK BY</p>
//     <p style="position:absolute;top:725px;left:1174px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
//     <p style="position:absolute;top:790px;left:1180px;white-space:nowrap" class="ft22">\${singleTransactions.prize_amount || "0"}</p>
//     <p style="position:absolute;top:705px;left:1306px;white-space:nowrap" class="ft21">TOTAL</p>
//     <p style="position:absolute;top:790px;left:1300px;white-space:nowrap" class="ft22">\${singleTransactions.total ?? '0'}</p>
//     <p style="position:absolute;top:665px;left:1385px;white-space:nowrap" class="ft21">THE GENERAL</p>
//     <p style="position:absolute;top:686px;left:1396px;white-space:nowrap" class="ft21">NUMBER IN</p>
//     <p style="position:absolute;top:707px;left:1398px;white-space:nowrap" class="ft21">DAY BOOK</p>
//     <p style="position:absolute;top:665px;left:1519px;white-space:nowrap" class="ft21">SIGNATURE OF THE</p>
//     <p style="position:absolute;top:725px;left:1498px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
//     <p style="position:absolute;top:725px;left:1609px;white-space:nowrap" class="ft21">FOREMAN</p>
//     <p style="position:absolute;top:705px;left:1711px;white-space:nowrap" class="ft21">REMARKS</p>
//     <p style="position:absolute;top:628px;left:831px;white-space:nowrap" class="ft21">SECTION - I ( CONTINUED ) </p>
//         \`;
//         page.innerHTML = html;
//         return page;
//       }

//       function createDataPage(transactions, pageIndex, lastPageIndex, closingBalance) {
//         const page = document.createElement("div");
//         page.className = "chit-page";
//         page.style.backgroundImage = "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732326/gbhpfnaew18drqqnno4j.png)";

//         const headers = \`
//     <p style="position:absolute;top:87px;left:982px;white-space:nowrap" class="ft21">SHARE</p>
//     <p style="position:absolute;top:108px;left:975px;white-space:nowrap" class="ft21">AMOUNT</p>
//     <p style="position:absolute;top:38px;left:131px;white-space:nowrap" class="ft21">NUMBER</p>
//     <p style="position:absolute;top:61px;left:153px;white-space:nowrap" class="ft21">OF</p>
//     <p style="position:absolute;top:83px;left:132px;white-space:nowrap" class="ft21">INSTALL</p>
//     <p style="position:absolute;top:106px;left:142px;white-space:nowrap" class="ft21">MENT</p>
//     <p style="position:absolute;top:38px;left:1191px;white-space:nowrap" class="ft21">AMOUNT</p>
//     <p style="position:absolute;top:61px;left:1186px;white-space:nowrap" class="ft21">RECEIVED</p>
//     <p style="position:absolute;top:83px;left:1190px;white-space:nowrap" class="ft21">BACK BY</p>
//     <p style="position:absolute;top:106px;left:1174px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
//     <p style="position:absolute;top:99px;left:1498px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
//     <p style="position:absolute;top:38px;left:491px;white-space:nowrap" class="ft21">DIVIDEND DUE TO THE</p>
//     <p style="position:absolute;top:61px;left:507px;white-space:nowrap" class="ft21">SUBSCRIBER FOR</p>
//     <p style="position:absolute;top:83px;left:498px;white-space:nowrap" class="ft21">EACH INSTALLMENT</p>
//     <p style="position:absolute;top:50px;left:867px;white-space:nowrap" class="ft21">DATE OF</p>
//     <p style="position:absolute;top:72px;left:849px;white-space:nowrap" class="ft21">REALISATION</p>
//     <p style="position:absolute;top:38px;left:1385px;white-space:nowrap" class="ft21">THE GENERAL</p>
//     <p style="position:absolute;top:61px;left:1396px;white-space:nowrap" class="ft21">NUMBER IN</p>
//     <p style="position:absolute;top:83px;left:1398px;white-space:nowrap" class="ft21">DAY BOOK</p>
//     <p style="position:absolute;top:75px;left:1306px;white-space:nowrap" class="ft21">TOTAL</p>
//     <p style="position:absolute;top:99px;left:1079px;white-space:nowrap" class="ft21">INTEREST</p>
//     <p style="position:absolute;top:99px;left:1609px;white-space:nowrap" class="ft21">FOREMAN</p>
//     <p style="position:absolute;top:75px;left:58px;white-space:nowrap" class="ft21">DATE</p>
//     <p style="position:absolute;top:37px;left:997px;white-space:nowrap" class="ft21">AMOUNT PAID BY</p>
//     <p style="position:absolute;top:58px;left:1012px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
//     <p style="position:absolute;top:38px;left:372px;white-space:nowrap" class="ft21">AMOUNT OF</p>
//     <p style="position:absolute;top:61px;left:360px;white-space:nowrap" class="ft21">SUBSCRIPTION</p>
//     <p style="position:absolute;top:83px;left:378px;white-space:nowrap" class="ft21">FOR EACH</p>
//     <p style="position:absolute;top:106px;left:364px;white-space:nowrap" class="ft21">INSTALLMENT</p>
//     <p style="position:absolute;top:75px;left:1711px;white-space:nowrap" class="ft21">REMARKS</p>
//     <p style="position:absolute;top:62px;left:675px;white-space:nowrap" class="ft21">JOURNAL VOUCHER /</p>
//     <p style="position:absolute;top:83px;left:707px;white-space:nowrap" class="ft21">RECEIPT NO.</p>
//     <p style="position:absolute;top:49px;left:1519px;white-space:nowrap" class="ft21">SIGNATURE OF THE</p>
//     <p style="position:absolute;top:50px;left:224px;white-space:nowrap" class="ft21">ON WHAT A/C</p>
//     <p style="position:absolute;top:72px;left:212px;white-space:nowrap" class="ft21">RECEIVED / PAID</p>
//     <p style="position:absolute;top:94px;left:207px;white-space:nowrap" class="ft21">BY THE FOREMAN</p>
//         \`;
//         page.innerHTML = headers;

//         const START_TOP   = 161;
//         const ROW_SPACING = 72;
//         let visibleIndex  = 0;

//         transactions.forEach((txn) => {
//           const isPrize = typeof txn.amount_type === "string" &&
//                           txn.amount_type.toUpperCase().includes("PRIZE");
//           if (isPrize && !isPaymentCompleted) return;

//           const top      = START_TOP + visibleIndex * ROW_SPACING;
//           const ftClass  = "ft20";
//           const due      = Number(txn.ins_due)     || 0;
//           const dividend = Number(txn.ins_dividend) || 0;

//           grandDueTotal      += due;
//           grandDividendTotal += dividend;

//           const txnTotal = txn.total ?? '0';
//           const receiptDisplay = Array.isArray(txn.receipt_no)
//             ? txn.receipt_no.join(", ")
//             : (txn.receipt_no || '-');

//           page.innerHTML += \`
//       <p style="position:absolute;top:\${top}px;left:42px;white-space:nowrap"   class="\${ftClass}">\${formatDate(txn.date)}</p>
//       <p style="position:absolute;top:\${top}px;left:145px;white-space:nowrap"  class="\${ftClass}">\${(txn.amount_type || "").toUpperCase() === "SUB" ? txn.ins_no : txn.auction_no ?? "-"}</p>
//       <div style="position:absolute;top:\${top}px;left:221px;white-space:normal;line-height:18px;margin-top:-15px" class="\${ftClass}">\${txn.amount_type || "-"}</div>      <p style="position:absolute;top:\${top}px;left:390px;white-space:nowrap"  class="\${ftClass}">\${txn.ins_due || '0'}</p>
//       <p style="position:absolute;top:\${top}px;left:540px;white-space:nowrap"  class="\${ftClass}">\${txn.ins_dividend || '0'}</p>
//       <p style="position:absolute;top:\${top}px;left:680px;white-space:nowrap"  class="\${ftClass}">\${receiptDisplay}</p>
//       <p style="position:absolute;top:\${top}px;left:980px;white-space:nowrap" class="\${ftClass}">\${txn.ins_due || '0'}</p>
//       <p style="position:absolute;top:\${top}px;left:1200px;white-space:nowrap" class="\${ftClass}">\${txn.prize_amount || '0'}</p>
//       <p style="position:absolute;top:\${top}px;left:1100px;white-space:nowrap" class="\${ftClass}">0</p>
//       <p style="position:absolute;top:\${top}px;left:1317px;white-space:nowrap" class="\${ftClass}">\${txnTotal}</p>
//           \`;
//           visibleIndex++;
//         });

//         if (pageIndex === lastPageIndex) {
//           let footerTop;
//           if (visibleIndex === 0) {
//             footerTop = 200;
//           } else {
//             const lastRowTop = START_TOP + (visibleIndex - 1) * ROW_SPACING;
//             footerTop = lastRowTop + 90;
//           }
//           page.innerHTML += \`
//   <p style="position:absolute;top:\${footerTop - 18}px;left:360px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
//   <p style="position:absolute;top:\${footerTop - 18}px;left:960px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
//   <p style="position:absolute;top:\${footerTop - 18}px;left:1270px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
//   <p style="position:absolute;top:\${footerTop}px;left:417px;white-space:nowrap" class="ft31"><b>\${grandDueTotal}</b></p>
//   <p style="position:absolute;top:\${footerTop}px;left:540px;white-space:nowrap" class="ft31"><b>\${grandDividendTotal}</b></p>
//   <p style="position:absolute;top:\${footerTop}px;left:1000px;white-space:nowrap" class="ft31"><b>\${grandDueTotal}</b></p>
//   <p style="position:absolute;top:\${footerTop}px;left:1085px;white-space:nowrap" class="ft31"><b>CLOSING BALANCE</b></p>
//   <p style="position:absolute;top:\${footerTop}px;left:1316px;white-space:nowrap" class="ft30">\${closingBalance}</p>
//   <p style="position:absolute;top:\${footerTop + 18}px;left:360px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
//   <p style="position:absolute;top:\${footerTop + 18}px;left:960px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
//   <p style="position:absolute;top:\${footerTop + 18}px;left:1270px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
//   <p style="position:absolute;top:\${footerTop + 45}px;left:35px;white-space:nowrap" class="ft31"><b>EXCESS AMOUNT</b></p>
//   <p style="position:absolute;top:\${footerTop + 45}px;left:327px;white-space:nowrap" class="ft30">0</p>
//   <p style="position:absolute;top:\${footerTop + 63}px;left:200px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - - - - - - - - -</p>
//           \`;
//         }
//         return page;
//       }

//       function renderDocument() {
//         const container = document.getElementById("chit-document");
//         container.innerHTML = "";
//         container.appendChild(createPage1());

//         if (allTransactions.length === 0) {
//           container.appendChild(createDataPage([], 0, 0, closingBalance));
//           return;
//         }

//         const ROWS_PER_PAGE = 10;
//         let chunks = [];
//         for (let i = 0; i < allTransactions.length; i += ROWS_PER_PAGE) {
//           chunks.push(allTransactions.slice(i, i + ROWS_PER_PAGE));
//         }

//         const lastIdx = chunks.length - 1;
//         if (chunks[lastIdx].length === ROWS_PER_PAGE) {
//           if (chunks.length > 1) {
//             const movedRow = chunks[lastIdx].pop();
//             chunks.push([movedRow]);
//           } else {
//             const movedRow = chunks[0].pop();
//             chunks = [chunks[0], [movedRow]];
//           }
//         }

//         const lastPageIndex = chunks.length - 1;
//         chunks.forEach((chunk, i) => {
//           container.appendChild(createDataPage(chunk, i, lastPageIndex, closingBalance));
//         });
//       }

//       renderDocument();
//     </script>
//   </body>
// </html>
//   `;
// };

export const imageToBase64 = (imagePath) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      try {
        const base64 = canvas.toDataURL("image/png");
        resolve(base64);
      } catch (error) {
        reject(error);
      }
    };
    img.onerror = () => reject(new Error(`Failed to load image: ${imagePath}`));
    img.src = imagePath;
  });
};

const generateHTMLContent = (chitData) => {
  return `
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" lang="" xml:lang="">
  <head>
    <title>Chit Fund Statement</title>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <style type="text/css">
      body { margin: 0; padding: 0; background-color: white; font-family: Helvetica, Arial, sans-serif; }
      .chit-page { width: 1836px; height: 892px; position: relative; margin: 0; background-repeat: no-repeat; background-size: 1836px 892px; page-break-after: always; }
      p { margin: 0; padding: 0; }
      .ft10 { font-size: 16px; font-family: Helvetica; color: #000000; }
      .ft9 { font-size: 14px; font-family: Helvetica; color: #000000; }
      .ft11 { font-size: 14px; font-family: Helvetica; color: #000000; font-weight: bold; }
      .ft12 { font-size: 16px; line-height: 17px; font-family: Helvetica; color: #000000; }
      .ft20 { font-size: 16px; font-family: Helvetica; color: #000000; }
      .ft21 { font-size: 14px; font-family: Helvetica; color: #000000; font-weight: bold; }
      .ft22 { font-size: 16px; font-family: Helvetica; color: #000000; }
      .ft30 { font-size: 16px; font-family: Helvetica; color: #000000; font-weight: bold;}
      .ft31 { font-size: 16px; font-family: Helvetica; color: #000000; }
    </style>
  </head>
  <body>
    <div id="chit-document"></div>
    <script>
      const validTransactions = ${JSON.stringify(chitData?.Entry_section || [])};
      const singleTransactions = validTransactions[0] || {};
      const allTransactions = validTransactions.slice(1);
      const chitInfo = ${JSON.stringify(chitData || {})};
      const groupInfo = ${JSON.stringify(chitData.Main_section.group || {})};
      const applicationInfo = ${JSON.stringify(chitData.Main_section.application || {})};
      const auctionList = ${JSON.stringify(chitData?.Main_section?.auction || [])};
      const paymentInfo = ${JSON.stringify(chitData.Main_section.payment || {})};
      const rocDetailsInfo = ${JSON.stringify(chitData.Main_section.roc || {})};
      
      const auctionInfo = auctionList.find(a => a.lot_no == applicationInfo.lot_no) || {};
      // ── Helpers ───────────────────────────────────────────────────
      const formatLabel = (str) => {
        if (!str || str === "-" || str === "--") return "--";
        return str.split("_")
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(" ");
      };

      const capFirst = (str) => {
        if (!str || str === "-" || str === "--") return "--";
        return str.charAt(0).toUpperCase() + str.slice(1);
      };

      const safeParse = (val) => {
        try { return val ? JSON.parse(val) : null; }
        catch { return null; }
      };

      // ── formatDate ────────────────────────────────────────────────
      const formatDate = (dateStr) => {
        if (!dateStr || typeof dateStr !== "string") return "-";
        const [datePart = ""] = dateStr.trim().split(/[ T]/);
        const [year, month, day] = datePart.split("-");
        if (!year || !month || !day) return "-";
        return day.padStart(2, "0") + "-" + month.padStart(2, "0") + "-" + year;
      };

      // ── Surety Display ────────────────────────────────────────────
      const getSuretyDisplay = () => {
        const p         = paymentInfo;
        const finalType = p.final_surety_type;


        // ── Final Surety (paymentInfo) ─────────────────────────────
        const getFinalDisplay = () => {
          if (!finalType) return null;
          if (finalType === "property_security") {
            const data = safeParse(p.property_security_value);
            if (!data) return null;
            const propValueType = data?.property_value?.type          || null;
            const propData      = data?.property_value?.property_data || {};
            const charges       = Array.isArray(data?.property_charges) ? data.property_charges : [];

            const docHolder = propData.document_holder
              ? capFirst(propData.document_holder) : null;
            const regNo   = propData.registration_no || null;
            const regDate = propData.registration_date
              ? formatDate(propData.registration_date) : null;

            const chargesStr = charges.length > 0
              ? charges.map(c => {
                  const parts = [];
                  if (c.pledged_chit_id) parts.push(c.pledged_chit_id);
                  if (c.pledged_name)    parts.push(c.pledged_name);
                  if (c.pledged_future_due != null) parts.push("Due: " + c.pledged_future_due);
                  return parts.join(" - ");
                }).filter(Boolean).join(",")
              : null;

            return [
              formatLabel(data.property_type),
              formatLabel(propValueType),
              docHolder,
              regNo,
              regDate ? regDate : null, 
              chargesStr,
              data.final_surety_comment ? capFirst(data.final_surety_comment) : null,
            ].filter(v => v && v !== "--" && v !== "-").join(" , ");
          }

            if (finalType === "undertaking") {
              const data = safeParse(p.undertaking_values);
              return [
                data?.months,
                data?.final_surety_comment
                  ? capFirst(data.final_surety_comment)
                  : null,
              ]
                .filter(v => v && v !== "--")
                .join(" , ") || "--";
            }

          if (finalType === "personal_surety") {
            const data = safeParse(p.personal_surety_value);
            if (!data) return null;

            const noOfGuarantee = Number(data.no_of_guarantee) || 0;
            const guarantees    = Array.isArray(data.guarantee_values) ? data.guarantee_values : [];

            const displayCount = Math.min(noOfGuarantee, 5);
            const displayList  = guarantees.slice(0, displayCount);
            const guaranteeStr = displayList
            .map((g, i) => {
              const parts = [
                g.name ? capFirst(g.name) : null,
                g.address ? capFirst(g.address) : null,
              ]
                .filter(Boolean)
                .join(" , ");

              return (i + 1) + ". " + parts;
            })
            .map((text, i) => {
              if (i === 3) return "<br>" + text;
              return text;
            })
            .join(" , ");

            const employeeType = data.employee_type
            ? data.employee_type.split("_")[0] // take first part
            : "";
            const suretyType = p.personal_surety_type
            ? p.personal_surety_type.split("_")[0] // take first part
            : "";
    
            return [
              capFirst(suretyType) + " (" + capFirst(employeeType) + ")",
              guaranteeStr || null,
              data.final_surety_comment ? capFirst(data.final_surety_comment) : null,
            ].filter(v => v && v !== "-" && v !== "--").join(" , ");
          }
          if (finalType === "others") {
            const type = p.other_surety_type;

            // 🔹 GOLD GUARANTEE
              if (type === "gold_guarantee") {
                const data = safeParse(p.gold_guarantee_value);
                if (!data) return null;

                // 🔸 Item details (optional)
                const items = Array.isArray(data.item_details)
                  ? data.item_details
                  : [];

                const itemStr = items.length > 0
                  ? items
                      .map(function (it, i) {
                        return (
                          (i + 1) +
                          ". " +
                          [it.item_name, it.item_weight ? "Wt: " + it.item_weight : null]
                            .filter(Boolean)
                            .join(" - ")
                        );
                      })
                      .join("<br>")
                  : null;

                return [
                  formatLabel(type), // Gold Guarantee
                  data.total_weight ? "Weight: " + data.total_weight : null,
                  data.no_of_item != null ? "Items: " + data.no_of_item : null,
                  data.valuation_amt != null ? "Value: " + data.valuation_amt : null,
                  data.locker_location,
                  itemStr, // ✅ multiple items line by line
                  data.final_surety_comment
                    ? capFirst(data.final_surety_comment)
                    : null,
                ]
                  .filter(Boolean)
                  .join(" , ");
              }

            // 🔹 SIP GUARANTEE
            if (type === "sip_guarantee") {
              const data = safeParse(p.sip_guarantee_value);
              if (!data) return null;

              return [
                formatLabel(type), // SIP Guarantee
                data.bank_name,
                data.issued_date ? formatDate(data.issued_date) : null,
                data.valid_date ? formatDate(data.valid_date) : null,
                data.prize_amount != null ? "Prize: " + data.prize_amount : null,
                data.no_of_split_guarantee != null
                  ? "Split: " + data.no_of_split_guarantee
                  : null,
                data.final_surety_comment
                  ? capFirst(data.final_surety_comment)
                  : null,
              ]
                .filter(Boolean)
                .join(" , ");
            }

            if (type === "lic_policy") {
              const data = safeParse(p.lic_policy_value);
              if (!data) return null;

              const policies = Array.isArray(data.policy_details)
                ? data.policy_details
                : [];

              const policyStr = policies
                .map(function (pol, i) {
                  const parts = [
                    pol.policy_holder_name,
                    pol.policy_no ? "Policy No: " + pol.policy_no : null,
                    pol.policy_registration_no
                      ? "Reg No: " + pol.policy_registration_no
                      : null,
                    pol.registration_date
                      ? formatDate(pol.registration_date)
                      : null,
                    pol.surrender_value
                      ? "Value: " + pol.surrender_value
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" - ");

                  return (i + 1) + ". " + parts;
                })
                .join("<br>");

              return [
                formatLabel(type),
                policyStr,
                data.final_surety_comment
                  ? capFirst(data.final_surety_comment)
                  : null,
              ]
                .filter(Boolean)
                .join(" , ");
            }
            if (type === "bank_guarantee") {
              const data = safeParse(p.bank_guarantee_value);
              if (!data) return null;

              return [
                formatLabel(type),
                data.bank_name,
                data.bank_guarantee_no,
                data.bank_guarantee_amt != null
                  ? "Amt: " + data.bank_guarantee_amt
                  : null,
                data.issue_date ? formatDate(data.issue_date) : null,
                data.valid_date ? formatDate(data.valid_date) : null,
                data.final_surety_comment
                  ? capFirst(data.final_surety_comment)
                  : null,
              ]
                .filter(Boolean)
                .join(" , ");
            }

            // 🔹 fallback (other types future use)
            return formatLabel(type);
          }

          if (["chit_undertaking","full_settlement","continuous_property","final_settlement"].includes(finalType)) {
            const keyMap = {
              chit_undertaking   : "chit_undertaking_value",
              full_settlement    : "full_settlement_value",
              continuous_property: "continuous_property_value",
              final_settlement   : "final_settlement_value",
            };
            
            const data = safeParse(p[keyMap[finalType]]);
            if (!data) return null;

            if (finalType === "continuous_property") {
                const data = safeParse(p.continuous_property_value);
                if (!data) return null;

                const charges = Array.isArray(data.charges_datas)
                  ? data.charges_datas
                  : [];

                const chargesStr = charges
                  .map((c, i) => {
                    const parts = [
                      c.chit_id,
                      c.full_name,
                      c.termination_date ? formatDate(c.termination_date) : null,
                      c.future_dues != null ? "Due: " + c.future_dues : null,
                      c.document_type ? formatLabel(c.document_type) : null,
                    ]
                      .filter(Boolean)
                      .join(" - ");

                    return (i + 1) + ". " + parts;
                  })
                  .join("<br>"); // ✅ multiple lines

                return [
                  chargesStr,
                  data.final_surety_comment
                    ? capFirst(data.final_surety_comment)
                    : null,
                ]
                  .filter(v => v && v !== "--")
                  .join(" , ");
              }

             if (finalType === "chit_undertaking") {

                let resultArr = [];

                // 🔹 NON PRIZED CHIT
                if (data.non_prized_chit) {
                  const npc = data.non_prized_chit;

                  const npcStr = [
                    npc.chit_id,
                    npc.full_name,
                    npc.termination_date ? formatDate(npc.termination_date) : null,
                    npc.chit_credit?.credit_values?.Total
                      ? "Total: " + npc.chit_credit.credit_values.Total
                      : null
                  ]
                    .filter(Boolean)
                    .join(" - ");

                  resultArr.push(npcStr);
                }

                // 🔹 PRIZED CHIT (charges_value)
                if (
                  data.prized_chit &&
                  Array.isArray(data.prized_chit.charges_value)
                ) {
                  const chargesStr = data.prized_chit.charges_value
                    .map(function (c, i) {
                      const parts = [
                        c.chit_id,
                        c.full_name,
                        c.termination_date ? formatDate(c.termination_date) : null,
                        c.future_dues != null ? "Due: " + c.future_dues : null,
                      ]
                        .filter(Boolean)
                        .join(" - ");

                      return (i + 1) + ". " + parts;
                    })
                    .join("<br>");

                  resultArr.push(chargesStr);
                }

                return [
                  resultArr.join("<br>"), // ✅ line by line
                  data.final_surety_comment
                    ? capFirst(data.final_surety_comment)
                    : null,
                ]
                  .filter(Boolean)
                  .join(" , ");
              }
            if (finalType === "final_settlement") {
              const data = safeParse(p.final_settlement_value);
              if (!data) return null;

              const mainStr = [
                data.chit_id,
                data.lot_no,
                data.full_name,
                data.termination_date ? formatDate(data.termination_date) : null,
                data.remaining_duration != null
                  ? "Remaining: " + data.remaining_duration
                  : null,
                data.future_dues != null ? "Due: " + data.future_dues : null,
              ]
                .filter(Boolean)
                .join(" - ");

              // 🔹 OTHER SETTLEMENT (optional)
              let otherStr = null;

              if (data.other_settlement) {
                otherStr = [
                  data.other_chit_id,
                  data.other_full_name,
                  data.other_settlement_amt != null
                    ? "Settle: " + data.other_settlement_amt
                    : null,
                ]
                  .filter(Boolean)
                  .join(" - ");
              }

              return [
                mainStr,
                otherStr ? "<br>" + otherStr : null, // ✅ next line
                data.final_surety_comment
                  ? capFirst(data.final_surety_comment)
                  : null,
              ]
                .filter(Boolean)
                .join(" , ");
            }

           if (Array.isArray(data.diminution_values) && data.diminution_values.length > 0) {
            const dimStr = data.diminution_values
              .map(function (d, i) {
                const parts = [
                  d.chit_id,
                  d.full_name,
                  d.future_dues != null ? "Due: " + d.future_dues : null,
                  d.settlement_amt ? "Settle: " + d.settlement_amt : null,
                ]
                  .filter(Boolean)
                  .join(" , ");

                return (i + 1) + ". " + parts;
              })
              .join("<br>");

            return [
              dimStr,
              data.final_surety_comment
                ? capFirst(data.final_surety_comment)
                : null,
            ]
              .filter(v => v && v !== "--")
              .join(" , ");
          }

          // ✅ ELSE normal data
          return [
            data.surety_chit_id || data.chit_id,
            data.surety_lot_no || data.lot_no,
            data.surety_future_due || data.future_dues,
            capFirst(data.final_surety_comment),
          ]
            .filter(v => v && v !== "--")
            .join(" , ");
          }
           
          return null;
        };

       const hasValidPayment =
          p &&
          typeof p === "object" &&
          Object.keys(p).length > 0 &&
          p.final_surety_type;

        if (!hasValidPayment) {
          return "-";
        }

        const getFinalComment = () => {
          const valueKeys = [
            "property_security_value",
            "undertaking_values",
            "personal_surety_value",
            "gold_guarantee_value",
            "sip_guarantee_value",
            "lic_policy_value",
            "bank_guarantee_value",
            "chit_undertaking_value",
            "full_settlement_value",
            "continuous_property_value",
            "final_settlement_value",
          ];

          for (const key of valueKeys) {
            if (!p[key]) continue;

            const data = safeParse(p[key]);

            if (data?.final_surety_comment) {
              return capFirst(data.final_surety_comment);
            }
          }

          return "-";
        };

        return getFinalComment();
      };

      const truncateText = (text, limit = 120) => {
          if (!text) return "";
          return text.length > limit ? text.substring(0, limit) + "..." : text;
      };

      const suretyDisplay = getSuretyDisplay();

      const formateCommence     = formatDate(groupInfo.commencement_date);
      const formateTerminate    = formatDate(groupInfo.termination_date);
      const formateAuction      = formatDate(auctionInfo.auction_date);
      const formatePayment      = formatDate(paymentInfo.cheque_issued_date);
      const formateSingle       = formatDate(singleTransactions.date);
      const formatePso          = formatDate(rocDetailsInfo.pso_date);
      const formateRegistration = formatDate(rocDetailsInfo.registration_date);

      const isPaymentCompleted = paymentInfo.payment_final_approval === true &&
                                 !!paymentInfo.cheque_issued_date;

      const voucherDisplay     = isPaymentCompleted ? (paymentInfo.trans_id || '-') : '-';
      const paymentDateDisplay = isPaymentCompleted ? formatePayment : '-';

      let grandDueTotal      = 0;
      let grandDividendTotal = 0;

      const singleDue      = Number(singleTransactions.ins_due)     || 0;
      const singleDividend = Number(singleTransactions.ins_dividend) || 0;
      const singlePaid     = Number(singleTransactions.pay_amount)   || 0;
      grandDueTotal      = singleDue;
      grandDividendTotal = singleDividend;
      grandPaidTotal     = singlePaid;

      const visibleAll = validTransactions.filter(t =>
        t.date !== null && t.date !== undefined && t.date !== ""
      );

      const visibleFiltered = visibleAll.filter(t => {
        const isPrize = typeof t.amount_type === "string" &&
                        t.amount_type.toUpperCase().includes("PRIZE");
        if (isPrize && !isPaymentCompleted) return false;
        return true;
      });
      const lastVisible    = visibleFiltered[visibleFiltered.length - 1];
      const closingBalance = Number(lastVisible?.total_amount) || 0;

      function createPage1() {
        const page = document.createElement("div");
        page.className = "chit-page";
        page.style.backgroundImage = "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732215/rwcvoqn9o77rjqyo8mfl.png)";

        const html = \`
        <img src="https://res.cloudinary.com/dga5mslky/image/upload/v1774688992/logo_vp24bq.png" 
    style="position:absolute; top:35px; left:565px; width:108px; height:75px; object-fit:contain; z-index:10; background:white;" />
    <p style="position:absolute;top:90px;left:760px;white-space:nowrap" class="ft10">13 - A1, Cutchery Road, MAYILADUTURAI - 609 001, Tamil Nadu</p>
    <p style="position:absolute;top:50px;left:752px;white-space:nowrap" class="ft11">THE MAYAVARAM FINANCIAL CHIT CORPORATION LIMITED</p>
    <p style="position:absolute;top:125px;left:302px;white-space:nowrap" class="ft11">LEDGER TO BE MAINTAINED UNDER SECTION 23 OF THE CHIT FUNDS ACT 1982 (ACT 40/82) AND RULES 25 OF THE TAMILNADU CHIT FUNDS RULES 1984/PUDUCHERY CHIT FUNDS RULES 1986</p>
    <p style="position:absolute;top:159px;left:82px;white-space:nowrap" class="ft11">BRANCH</p>
    <p style="position:absolute;top:185px;left:82px;white-space:nowrap" class="ft11">DATE OF</p>
    <p style="position:absolute;top:206px;left:49px;white-space:nowrap" class="ft11">COMMENCEMENT</p>
    <p style="position:absolute;top:185px;left:242px;white-space:nowrap" class="ft11">DATE OF</p>
    <p style="position:absolute;top:206px;left:222px;white-space:nowrap" class="ft11">TERMINATION</p>
    <p style="position:absolute;top:185px;left:360px;white-space:nowrap" class="ft11">SUBSCRIPTION</p>
    <p style="position:absolute;top:206px;left:405px;white-space:nowrap" class="ft11">RS.</p>
    <p style="position:absolute;top:197px;left:624px;white-space:nowrap" class="ft11">GROUP NO</p>
    <p style="position:absolute;top:185px;left:860px;white-space:nowrap" class="ft11">DURATION</p>
    <p style="position:absolute;top:206px;left:858px;white-space:nowrap" class="ft11">( MONTHS )</p>
    <p style="position:absolute;top:185px;left:975px;white-space:nowrap" class="ft11">DATE OF</p>
    <p style="position:absolute;top:206px;left:974px;white-space:nowrap" class="ft11">AUCTION</p>
    <p style="position:absolute;top:234px;left:970px;white-space:nowrap" class="ft10">\${formateAuction}</p>
    <p style="position:absolute;top:185px;left:1092px;white-space:nowrap" class="ft11">NO OF</p>
    <p style="position:absolute;top:206px;left:1082px;white-space:nowrap" class="ft11">AUCTION</p>
    <p style="position:absolute;top:234px;left:1110px;white-space:nowrap" class="ft10">\${auctionInfo.auction_no || '-'}/\${groupInfo.duration || '-'}</p>
    <p style="position:absolute;top:197px;left:1205px;white-space:nowrap" class="ft11">PRIZE AMOUNT RS.</p>
    <p style="position:absolute;top:234px;left:1250px;white-space:nowrap" class="ft10">\${auctionInfo.prize_amount || '-'}</p>
    <p style="position:absolute;top:197px;left:1440px;white-space:nowrap" class="ft11">VOUCHER NO.</p>
    <p style="position:absolute;top:234px;left:1430px;white-space:nowrap" class="ft10">\${voucherDisplay}</p>
    <p style="position:absolute;top:197px;left:1632px;white-space:nowrap" class="ft11">DATE OF PAYMENT</p>
    <p style="position:absolute;top:234px;left:1672px;white-space:nowrap" class="ft10">\${paymentDateDisplay}</p>
    <p style="position:absolute;top:159px;left:215px;white-space:nowrap" class="ft10">\${applicationInfo.branch || '--'}</p>
    <p style="position:absolute;top:309px;left:1244px;white-space:nowrap" class="ft10">\${applicationInfo.lot_no || '-'}</p>
    <p style="position:absolute;top:234px;left:237px;white-space:nowrap" class="ft10">\${formateTerminate}</p>
    <p style="position:absolute;top:234px;left:392px;white-space:nowrap" class="ft10">\${groupInfo.monthly_due || '-'}</p>
    <p style="position:absolute;top:234px;left:604px;white-space:nowrap" class="ft10">\${groupInfo.chit_id || '-'}</p>
    <p style="position:absolute;top:234px;left:892px;white-space:nowrap" class="ft10">\${groupInfo.duration || '-'}</p>
    <p style="position:absolute;top:260px;left:113px;white-space:nowrap" class="ft11">OFFICE WHERE THE CHIT AGREEMENT</p>
    <p style="position:absolute;top:281px;left:150px;white-space:nowrap" class="ft11">OF THE CHIT IS REGISTERED</p>
    <p style="position:absolute;top:260px;left:494px;white-space:nowrap" class="ft11">REGISTRATION NO. OF THE CHIT AGREEMENT</p>
    <p style="position:absolute;top:309px;left:508px;white-space:nowrap" class="ft11">AGREEMENT NO</p>
    <p style="position:absolute;top:309px;left:703px;white-space:nowrap" class="ft11">PSO NO</p>
    <p style="position:absolute;top:263px;left:966px;white-space:nowrap" class="ft11">SECTION - I</p>
    <p style="position:absolute;top:285px;left:908px;white-space:nowrap" class="ft11">RECEIPTS AND PAYMENTS</p>
    <p style="position:absolute;top:307px;left:899px;white-space:nowrap" class="ft11">IN RESPECT OF SUBSCRIBER</p>
    <p style="position:absolute;top:309px;left:100px;white-space:nowrap" class="ft10">\${rocDetailsInfo.registration_office_name || '---'}</p>
    <p style="position:absolute;top:347px;left:490px;white-space:nowrap" class="ft10">\${rocDetailsInfo.registration_no || '-'} - \${formateRegistration || '-'}</p>
    <p style="position:absolute;top:347px;left:682px;white-space:nowrap" class="ft10">\${rocDetailsInfo.pso_no || '-'} - \${formatePso || '-'}</p>
    <p style="position:absolute;top:234px;left:77px;white-space:nowrap" class="ft10">\${formateCommence}</p>
    <p style="position:absolute;top:272px;left:1240px;white-space:nowrap" class="ft11">LOT NO</p>
    <p style="position:absolute;top:272px;left:1405px;white-space:nowrap" class="ft11">NO. OF TICKETS TAKEN</p>
    <p style="position:absolute;top:272px;left:1637px;white-space:nowrap" class="ft11">CHIT AMOUNT RS.</p>
    <p style="position:absolute;top:309px;left:1465px;white-space:nowrap" class="ft10">\${applicationInfo.lot_no || '-'}</p>
    <p style="position:absolute;top:309px;left:1675px;white-space:nowrap" class="ft10">\${groupInfo.amount || '-'}</p>
    <p style="position:absolute;top:384px;left:86px;white-space:nowrap" class="ft11">NAME OF THE SUBSCRIBER</p>
    <p style="position:absolute;top:421px;left:130px;white-space:nowrap" class="ft10">\${applicationInfo.salutation.charAt(0).toUpperCase() + applicationInfo.salutation.slice(1).toLowerCase()}. \${applicationInfo.full_name}</p>
    <p style="position:absolute;top:384px;left:1185px;white-space:nowrap" class="ft11">NAME OF THE SURETY AND ADDRESS</p>
    <p style="position:absolute;top:384px;left:370px;white-space:nowrap" class="ft11">SUBSCRIBER ADRESS</p>
    <p style="position:absolute;top:410px;left:358px;white-space:nowrap; width:450px;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;white-space:normal;word-break:break-word;" class="ft10">\${applicationInfo.address || ''}, <br /> \${applicationInfo.city || ''}, \${applicationInfo.state || ''}, \${applicationInfo.pincode || ''}</p>
    <p style="position:absolute;top:405px;left:850px;white-space:nowrap;width:950px;display: -webkit-box;-webkit-line-clamp: 3;-webkit-box-orient: vertical;white-space:normal;word-break:break-word;" class="ft9">\${truncateText(suretyDisplay, 440)}</p>
    <p style="position:absolute;top:472px;left:30px;white-space:nowrap" class="ft11">SECTION - II DEPOSIT AND WITHDRAWAL ACCOUNT OF THE FOREMAN</p>
    <p style="position:absolute;top:493px;left:30px;white-space:nowrap" class="ft11">NAME OF THE BANK IN WHICH MONEY IS DEPOSITED</p>
    <p style="position:absolute;top:472px;left:865px;white-space:nowrap" class="ft11">MODE OF</p>
    <p style="position:absolute;top:493px;left:862px;white-space:nowrap" class="ft11">SECURITY</p>
    <p style="position:absolute;top:484px;left:1540px;white-space:nowrap" class="ft11">STATUS&nbsp;&nbsp;&nbsp;&nbsp; <span style="font-size: 15px; line-height: 17px; font-weight:400; color:#000;">\${applicationInfo.app_status || '-'}</span></p>
    <p style="position:absolute;top:475px;left:965px;white-space:nowrap" class="ft12">\${formatLabel(paymentInfo?.final_surety_type || applicationInfo?.surety_type) || '--'}</p>
    <p style="position:absolute;top:546px;left:50px;white-space:nowrap" class="ft11">DATE</p>
    <p style="position:absolute;top:600px;left:45px;white-space:nowrap" class="ft11">-</p>
    <p style="position:absolute;top:522px;left:159px;white-space:nowrap" class="ft11">FOR WHAT PURPOSE</p>
    <p style="position:absolute;top:544px;left:132px;white-space:nowrap" class="ft11">DEPOSITED OR WITHDRAWN</p>
    <p style="position:absolute;top:534px;left:384px;white-space:nowrap" class="ft11">AMOUNT</p>
    <p style="position:absolute;top:555px;left:374px;white-space:nowrap" class="ft11">DEPOSITED</p>
    <p style="position:absolute;top:546px;left:495px;white-space:nowrap" class="ft11">INTEREST ACCRUING</p>
    <p style="position:absolute;top:534px;left:666px;white-space:nowrap" class="ft11">BALANCE AFTER EACH TRANSACTION</p>
    <p style="position:absolute;top:546px;left:979px;white-space:nowrap" class="ft11">AMOUNT WITHDRAWN</p>
    <p style="position:absolute;top:546px;left:1240px;white-space:nowrap" class="ft11">BALANCE</p>
    <p style="position:absolute;top:534px;left:1390px;white-space:nowrap" class="ft11">NUMBER IN THE DAY BOOK</p>
    <p style="position:absolute;top:546px;left:1711px;white-space:nowrap" class="ft11">REMARKS</p>
    <p style="position:absolute;top:522px;left:1603px;white-space:nowrap" class="ft11">SIGNATURE</p>
    <p style="position:absolute;top:544px;left:1620px;white-space:nowrap" class="ft11">OF THE</p>
    <p style="position:absolute;top:566px;left:1609px;white-space:nowrap" class="ft11">FOREMAN</p>
    <p style="position:absolute;top:702px;left:58px;white-space:nowrap" class="ft21">DATE</p>
    <p style="position:absolute;top:790px;left:40px;white-space:nowrap" class="ft10">\${formateSingle}</p>
    <p style="position:absolute;top:665px;left:131px;white-space:nowrap" class="ft21">NUMBER</p>
    <p style="position:absolute;top:686px;left:153px;white-space:nowrap" class="ft21">OF</p>
    <p style="position:absolute;top:707px;left:132px;white-space:nowrap" class="ft21">INSTALL</p>
    <p style="position:absolute;top:728px;left:142px;white-space:nowrap" class="ft21">MENT</p>
    <p style="position:absolute;top:790px;left:145px;white-space:nowrap" class="ft22">\${(singleTransactions.amount_type || "").toUpperCase() === "SUB" ? singleTransactions.ins_no : singleTransactions.auction_no ?? "-"}</p>
    <p style="position:absolute;top:670px;left:224px;white-space:nowrap" class="ft21">ON WHAT A/C</p>
    <p style="position:absolute;top:691px;left:212px;white-space:nowrap" class="ft21">RECEIVED / PAID</p>
    <p style="position:absolute;top:712px;left:207px;white-space:nowrap" class="ft21">BY THE FOREMAN</p>
    <p style="position:absolute;top:790px;left:240px;white-space:nowrap" class="ft22">\${singleTransactions.amount_type || "-"}</p>
    <p style="position:absolute;top:665px;left:372px;white-space:nowrap" class="ft21">AMOUNT OF</p>
    <p style="position:absolute;top:686px;left:360px;white-space:nowrap" class="ft21">SUBSCRIPTION</p>
    <p style="position:absolute;top:707px;left:378px;white-space:nowrap" class="ft21">FOR EACH</p>
    <p style="position:absolute;top:728px;left:364px;white-space:nowrap" class="ft21">INSTALLMENT</p>
    <p style="position:absolute;top:790px;left:385px;white-space:nowrap" class="ft22">\${singleTransactions.ins_due || "0"}</p>
    <p style="position:absolute;top:665px;left:491px;white-space:nowrap" class="ft21">DIVIDEND DUE TO THE</p>
    <p style="position:absolute;top:686px;left:507px;white-space:nowrap" class="ft21">SUBSCRIBER FOR</p>
    <p style="position:absolute;top:707px;left:498px;white-space:nowrap" class="ft21">EACH INSTALLMENT</p>
    <p style="position:absolute;top:790px;left:498px;white-space:nowrap" class="ft22">\${singleTransactions.ins_dividend || "0"}</p>
    <p style="position:absolute;top:686px;left:675px;white-space:nowrap" class="ft21">JOURNAL VOUCHER /</p>
    <p style="position:absolute;top:707px;left:707px;white-space:nowrap" class="ft21">RECEIPT NO.</p>
    <p style="position:absolute;top:790px;left:680px;white-space:nowrap" class="ft22">\${singleTransactions.receipt_no || "-"}</p>
    <p style="position:absolute;top:686px;left:867px;white-space:nowrap" class="ft21">DATE OF</p>
    <p style="position:absolute;top:707px;left:849px;white-space:nowrap" class="ft21">REALISATION</p>
    <p style="position:absolute;top:665px;left:997px;white-space:nowrap" class="ft21">AMOUNT PAID BY</p>
    <p style="position:absolute;top:686px;left:1012px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:710px;left:982px;white-space:nowrap" class="ft21">SHARE</p>
    <p style="position:absolute;top:732px;left:975px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:790px;left:970px;white-space:nowrap" class="ft22">\${singleTransactions.pay_amount || "-"}</p>
    <p style="position:absolute;top:725px;left:1079px;white-space:nowrap" class="ft21">INTEREST</p>
    <p style="position:absolute;top:790px;left:1090px;white-space:nowrap" class="ft22">0</p>
    <p style="position:absolute;top:665px;left:1191px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:686px;left:1186px;white-space:nowrap" class="ft21">RECEIVED</p>
    <p style="position:absolute;top:710px;left:1190px;white-space:nowrap" class="ft21">BACK BY</p>
    <p style="position:absolute;top:725px;left:1174px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:790px;left:1180px;white-space:nowrap" class="ft22">\${singleTransactions.prize_amount || "0"}</p>
    <p style="position:absolute;top:705px;left:1306px;white-space:nowrap" class="ft21">TOTAL</p>
    <p style="position:absolute;top:790px;left:1300px;white-space:nowrap" class="ft22">\${singleTransactions.total_amount ?? '0'}</p>
    <p style="position:absolute;top:665px;left:1385px;white-space:nowrap" class="ft21">THE GENERAL</p>
    <p style="position:absolute;top:686px;left:1396px;white-space:nowrap" class="ft21">NUMBER IN</p>
    <p style="position:absolute;top:707px;left:1398px;white-space:nowrap" class="ft21">DAY BOOK</p>
    <p style="position:absolute;top:665px;left:1519px;white-space:nowrap" class="ft21">SIGNATURE OF THE</p>
    <p style="position:absolute;top:725px;left:1498px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:725px;left:1609px;white-space:nowrap" class="ft21">FOREMAN</p>
    <p style="position:absolute;top:705px;left:1711px;white-space:nowrap" class="ft21">REMARKS</p>
    <p style="position:absolute;top:628px;left:831px;white-space:nowrap" class="ft21">SECTION - I ( CONTINUED ) </p>
        \`;
        page.innerHTML = html;
        return page;
      }

      function createDataPage(transactions, pageIndex, lastPageIndex, closingBalance) {
        const page = document.createElement("div");
        page.className = "chit-page";
        page.style.backgroundImage = "url(https://res.cloudinary.com/djceg0ozc/image/upload/v1726732326/gbhpfnaew18drqqnno4j.png)";

        const headers = \`
    <p style="position:absolute;top:87px;left:982px;white-space:nowrap" class="ft21">SHARE</p>
    <p style="position:absolute;top:108px;left:975px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:38px;left:131px;white-space:nowrap" class="ft21">NUMBER</p>
    <p style="position:absolute;top:61px;left:153px;white-space:nowrap" class="ft21">OF</p>
    <p style="position:absolute;top:83px;left:132px;white-space:nowrap" class="ft21">INSTALL</p>
    <p style="position:absolute;top:106px;left:142px;white-space:nowrap" class="ft21">MENT</p>
    <p style="position:absolute;top:38px;left:1191px;white-space:nowrap" class="ft21">AMOUNT</p>
    <p style="position:absolute;top:61px;left:1186px;white-space:nowrap" class="ft21">RECEIVED</p>
    <p style="position:absolute;top:83px;left:1190px;white-space:nowrap" class="ft21">BACK BY</p>
    <p style="position:absolute;top:106px;left:1174px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:99px;left:1498px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:38px;left:491px;white-space:nowrap" class="ft21">DIVIDEND DUE TO THE</p>
    <p style="position:absolute;top:61px;left:507px;white-space:nowrap" class="ft21">SUBSCRIBER FOR</p>
    <p style="position:absolute;top:83px;left:498px;white-space:nowrap" class="ft21">EACH INSTALLMENT</p>
    <p style="position:absolute;top:50px;left:867px;white-space:nowrap" class="ft21">DATE OF</p>
    <p style="position:absolute;top:72px;left:849px;white-space:nowrap" class="ft21">REALISATION</p>
    <p style="position:absolute;top:38px;left:1385px;white-space:nowrap" class="ft21">THE GENERAL</p>
    <p style="position:absolute;top:61px;left:1396px;white-space:nowrap" class="ft21">NUMBER IN</p>
    <p style="position:absolute;top:83px;left:1398px;white-space:nowrap" class="ft21">DAY BOOK</p>
    <p style="position:absolute;top:75px;left:1306px;white-space:nowrap" class="ft21">TOTAL</p>
    <p style="position:absolute;top:99px;left:1079px;white-space:nowrap" class="ft21">INTEREST</p>
    <p style="position:absolute;top:99px;left:1609px;white-space:nowrap" class="ft21">FOREMAN</p>
    <p style="position:absolute;top:75px;left:58px;white-space:nowrap" class="ft21">DATE</p>
    <p style="position:absolute;top:37px;left:997px;white-space:nowrap" class="ft21">AMOUNT PAID BY</p>
    <p style="position:absolute;top:58px;left:1012px;white-space:nowrap" class="ft21">SUBSCRIBER</p>
    <p style="position:absolute;top:38px;left:372px;white-space:nowrap" class="ft21">AMOUNT OF</p>
    <p style="position:absolute;top:61px;left:360px;white-space:nowrap" class="ft21">SUBSCRIPTION</p>
    <p style="position:absolute;top:83px;left:378px;white-space:nowrap" class="ft21">FOR EACH</p>
    <p style="position:absolute;top:106px;left:364px;white-space:nowrap" class="ft21">INSTALLMENT</p>
    <p style="position:absolute;top:75px;left:1711px;white-space:nowrap" class="ft21">REMARKS</p>
    <p style="position:absolute;top:62px;left:675px;white-space:nowrap" class="ft21">JOURNAL VOUCHER /</p>
    <p style="position:absolute;top:83px;left:707px;white-space:nowrap" class="ft21">RECEIPT NO.</p>
    <p style="position:absolute;top:49px;left:1519px;white-space:nowrap" class="ft21">SIGNATURE OF THE</p>
    <p style="position:absolute;top:50px;left:224px;white-space:nowrap" class="ft21">ON WHAT A/C</p>
    <p style="position:absolute;top:72px;left:212px;white-space:nowrap" class="ft21">RECEIVED / PAID</p>
    <p style="position:absolute;top:94px;left:207px;white-space:nowrap" class="ft21">BY THE FOREMAN</p>
        \`;
        page.innerHTML = headers;

        const START_TOP   = 161;
        const ROW_SPACING = 72;
        let visibleIndex  = 0;

        transactions.forEach((txn) => {
          const isPrize = typeof txn.amount_type === "string" &&
                          txn.amount_type.toUpperCase().includes("PRIZE");
          if (isPrize && !isPaymentCompleted) return;

          const top      = START_TOP + visibleIndex * ROW_SPACING;
          const ftClass  = "ft20";
          const due      = Number(txn.ins_due) || 0;
          const paid      = Number(txn.pay_amount) || 0;
          const dividend = Number(txn.ins_dividend) || 0;

          grandDueTotal      += due;
          grandPaidTotal     += paid;
          grandDividendTotal += dividend;

          const txnTotal = txn.total_amount ?? '0';
          const receiptDisplay = Array.isArray(txn.receipt_no)
            ? txn.receipt_no.join(", ")
            : (txn.receipt_no || '-');

          page.innerHTML += \`
      <p style="position:absolute;top:\${top}px;left:42px;white-space:nowrap"   class="\${ftClass}">\${formatDate(txn.date)}</p>
      <p style="position:absolute;top:\${top}px;left:145px;white-space:nowrap"  class="\${ftClass}">\${txn.ins_no}</p>
      <div style="position:absolute;top:\${top}px;left:221px;white-space:normal;line-height:18px;margin-top:-15px" class="\${ftClass}">\${txn.amount_type || "-"}</div>      <p style="position:absolute;top:\${top}px;left:390px;white-space:nowrap"  class="\${ftClass}">\${txn.ins_due || '0'}</p>
      <p style="position:absolute;top:\${top}px;left:540px;white-space:nowrap"  class="\${ftClass}">\${txn.ins_dividend || '0'}</p>
      <p style="position:absolute;top:\${top}px;left:680px;white-space:nowrap"  class="\${ftClass}">\${receiptDisplay}</p>
      <p style="position:absolute;top:\${top}px;left:980px;white-space:nowrap" class="\${ftClass}">\${txn.pay_amount || '0'}</p>
      <p style="position:absolute;top:\${top}px;left:1200px;white-space:nowrap" class="\${ftClass}">\${txn.prize_amount || '0'}</p>
      <p style="position:absolute;top:\${top}px;left:1100px;white-space:nowrap" class="\${ftClass}">0</p>
      <p style="position:absolute;top:\${top}px;left:1317px;white-space:nowrap" class="\${ftClass}">\${txnTotal}</p>
          \`;
          visibleIndex++;
        });

        if (pageIndex === lastPageIndex) {
          let footerTop;
          if (visibleIndex === 0) {
            footerTop = 200;
          } else {
            const lastRowTop = START_TOP + (visibleIndex - 1) * ROW_SPACING;
            footerTop = lastRowTop + 90;
          }
          page.innerHTML += \`
  <p style="position:absolute;top:\${footerTop - 18}px;left:360px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
  <p style="position:absolute;top:\${footerTop - 18}px;left:960px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
  <p style="position:absolute;top:\${footerTop - 18}px;left:1270px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
  <p style="position:absolute;top:\${footerTop}px;left:417px;white-space:nowrap" class="ft31"><b>\${grandDueTotal}</b></p>
  <p style="position:absolute;top:\${footerTop}px;left:540px;white-space:nowrap" class="ft31"><b>\${grandDividendTotal}</b></p>
  <p style="position:absolute;top:\${footerTop}px;left:1000px;white-space:nowrap" class="ft31"><b>\${grandPaidTotal}</b></p>
  <p style="position:absolute;top:\${footerTop}px;left:1085px;white-space:nowrap" class="ft31"><b>CLOSING BALANCE</b></p>
  <p style="position:absolute;top:\${footerTop}px;left:1316px;white-space:nowrap" class="ft30">\${closingBalance}</p>
  <p style="position:absolute;top:\${footerTop + 18}px;left:360px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - - - - - - - - - - - - - - - - - - -</p>
  <p style="position:absolute;top:\${footerTop + 18}px;left:960px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
  <p style="position:absolute;top:\${footerTop + 18}px;left:1270px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - -</p>
  <p style="position:absolute;top:\${footerTop + 45}px;left:35px;white-space:nowrap" class="ft31"><b>EXCESS AMOUNT</b></p>
  <p style="position:absolute;top:\${footerTop + 45}px;left:327px;white-space:nowrap" class="ft30">0</p>
  <p style="position:absolute;top:\${footerTop + 63}px;left:200px;white-space:nowrap;letter-spacing:1px;" class="ft30">- - - - - - - - - - - - - - - - - - - -</p>
          \`;
        }
        return page;
      }

      function renderDocument() {
        const container = document.getElementById("chit-document");
        container.innerHTML = "";
        container.appendChild(createPage1());

        if (allTransactions.length === 0) {
          container.appendChild(createDataPage([], 0, 0, closingBalance));
          return;
        }

        const ROWS_PER_PAGE = 10;
        let chunks = [];
        for (let i = 0; i < allTransactions.length; i += ROWS_PER_PAGE) {
          chunks.push(allTransactions.slice(i, i + ROWS_PER_PAGE));
        }

        const lastIdx = chunks.length - 1;
        if (chunks[lastIdx].length === ROWS_PER_PAGE) {
          if (chunks.length > 1) {
            const movedRow = chunks[lastIdx].pop();
            chunks.push([movedRow]);
          } else {
            const movedRow = chunks[0].pop();
            chunks = [chunks[0], [movedRow]];
          }
        }

        const lastPageIndex = chunks.length - 1;
        chunks.forEach((chunk, i) => {
          container.appendChild(createDataPage(chunk, i, lastPageIndex, closingBalance));
        });
      }

      renderDocument();
    </script>
  </body>
</html>
  `;
};

export const ledgerReceiptPDF = async (chitData, formData = {}) => {
  try {
    const loadScript = (src) =>
      new Promise((resolve, reject) => {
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

    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
    );
    await loadScript(
      "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js",
    );
    await new Promise((r) => setTimeout(r, 200));

    if (!window.html2canvas || !window.PDFLib)
      throw new Error("Required libraries failed to load");

    const { PDFDocument, rgb, StandardFonts } = window.PDFLib;

    const page1Bg =
      "https://res.cloudinary.com/djceg0ozc/image/upload/v1726732215/rwcvoqn9o77rjqyo8mfl.png";

    const iframe = document.createElement("iframe");
    iframe.style.cssText =
      "position:absolute;left:-9999px;top:-9999px;width:1836px;height:892px;border:none;";
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    const htmlContent = generateHTMLContent(chitData, page1Bg, formData);

    iframeDoc.open();
    iframeDoc.write(htmlContent);
    iframeDoc.close();

    await new Promise((resolve) => setTimeout(resolve, 1200));

    const pages = iframeDoc.querySelectorAll(".chit-page");
    if (pages.length === 0) throw new Error("No pages generated");

    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const PAGE_W = 1836;
    const PAGE_H = 892;

    for (let i = 0; i < pages.length; i++) {
      const page = pdfDoc.addPage([PAGE_W, PAGE_H]);

      const canvas = await window.html2canvas(pages[i], {
        scale: 1.8,
        useCORS: true,
        backgroundColor: "#ffffff",
        width: PAGE_W,
        height: PAGE_H,
        logging: false,
      });

      const pngDataUrl = canvas.toDataURL("image/png");
      const base64 = pngDataUrl.split(",")[1];
      const imgBytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
      const pngImage = await pdfDoc.embedPng(imgBytes);

      page.drawImage(pngImage, { x: 0, y: 0, width: PAGE_W, height: PAGE_H });

      const elements = pages[i].querySelectorAll(
        "p[style*='position:absolute'], div[style*='position:absolute']",
      );

      const seen = new WeakSet();

      elements.forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);

        const rawText = (el.textContent || "").replace(/\s+/g, " ").trim();
        if (!rawText) return;

        const style = el.getAttribute("style") || "";
        const topMatch = style.match(/top:\s*([\d.]+)px/);
        const leftMatch = style.match(/left:\s*([\d.]+)px/);
        if (!topMatch || !leftMatch) return;

        const x = parseFloat(leftMatch[1]);
        const cssY = parseFloat(topMatch[1]);
        if (x < 0 || cssY < 0 || x > PAGE_W || cssY > PAGE_H) return;

        const inlineFontSize = style.match(/font-size:\s*([\d.]+)px/);
        let fontSize = inlineFontSize ? parseFloat(inlineFontSize[1]) : 16;
        const cls = el.className || "";
        if (/\bft11\b|\bft21\b/.test(cls)) fontSize = 14;

        const isBold =
          /font-weight:\s*bold/.test(style) ||
          /\bft11\b|\bft21\b|\bft30\b/.test(cls);

        const pdfY = PAGE_H - cssY - fontSize;
        if (pdfY < 0 || pdfY > PAGE_H) return;

        const maxChars = Math.floor((PAGE_W - x) / (fontSize * 0.5));
        const text =
          rawText.length > maxChars ? rawText.substring(0, maxChars) : rawText;

        try {
          page.drawText(text, {
            x,
            y: pdfY,
            size: fontSize,
            font: isBold ? fontBold : font,
            opacity: 0.001,
            color: rgb(1, 1, 1),
          });
        } catch (_) {}
      });
    }

    document.body.removeChild(iframe);

    const chitId =
      chitData?.Main_section?.group?.chit_id || chitData?.groupNo || "Ledger";
    const lotNo = chitData?.Main_section?.application?.lot_no || "";
    const today = new Date().toLocaleDateString("en-IN").replace(/\//g, "-");
    const filename = `IndividualLedger_${chitId}_${lotNo}_${today}.pdf`;

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });

    if (formData?.returnBlob) {
      return { success: true, blob, filename };
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);

    return { success: true, filename, pages: pages.length };
  } catch (error) {
    console.error("Error generating PDF:", error);
    return { success: false, error: error.message };
  }
};
export const generatePreviewPages = async (chitData, formData = {}) => {
  try {
    const page1Bg =
      "https://res.cloudinary.com/djceg0ozc/image/upload/cors/v1726732215/rwcvoqn9o77rjqyo8mfl.png";

    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.left = "-9999px";
    iframe.style.width = "1836px";
    iframe.style.height = "892px";
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentDocument;
    const htmlContent = generateHTMLContent(chitData, page1Bg, formData);

    iframeDoc.open();
    iframeDoc.write(htmlContent);
    iframeDoc.close();

    await new Promise((resolve) => setTimeout(resolve, 500));

    const pages = Array.from(iframeDoc.querySelectorAll(".chit-page"));
    const pageHTMLs = pages.map((page) => page.outerHTML);

    document.body.removeChild(iframe);

    return { success: true, pages: pageHTMLs };
  } catch (error) {
    console.error("Error generating preview:", error);
    return { success: false, error: error.message };
  }
};