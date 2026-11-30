import { useState, useEffect, useRef } from "react";
import { SkipNext, SkipPrevious } from "@mui/icons-material";
import * as XLSX from "xlsx";

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "100%",
    backgroundColor: "#1a2e5a",
    overflow: "hidden",
    fontFamily: "garet",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 20px",
    backgroundColor: "#1a2e5a",
    flexShrink: 0,
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 600,
    letterSpacing: "0.3px",
    margin: 0,
  },
  closeBtn: {
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "1.5px solid #ffffff",
    borderRadius: "6px",
    padding: "6px 18px",
    fontSize: "14px",
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.5px",
    transition: "all 0.2s",
    fontFamily: "garet",
  },
  content: {
    flex: 1,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
  },
  multiNav: {
    display: "flex",
    alignItems: "center",
    gap: "5rem",
    padding: "8px 16px",
    backgroundColor: "#1a2e5a",
    justifyContent: "center",
    flexShrink: 0,
  },
  navBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "36px",
    height: "36px",
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "2px solid #ffffff",
    borderRadius: "50%",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  navLabel: {
    color: "#ffffff",
    fontSize: "14px",
    fontWeight: 600,
    minWidth: "60px",
    textAlign: "center",
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────
const getFileExtension = (file) => {
  if (typeof file === "string")
    return file.split(".").pop()?.toLowerCase() || "";
  if (file instanceof File)
    return file.name.split(".").pop()?.toLowerCase() || "";
  return "";
};

const getFileName = (file) => {
  if (typeof file === "string") return file.split("/").pop() || file;
  if (file instanceof File) return file.name;
  return "File";
};

// ─── Load mammoth browser bundle once ────────────────────────────────────────
let mammothLoadPromise = null;
const loadMammoth = () => {
  if (mammothLoadPromise) return mammothLoadPromise;
  mammothLoadPromise = new Promise((resolve, reject) => {
    if (window.mammoth) {
      resolve(window.mammoth);
      return;
    }
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js";
    script.onload = () => resolve(window.mammoth);
    script.onerror = () => {
      mammothLoadPromise = null; // allow retry
      reject(new Error("Failed to load mammoth.js from CDN"));
    };
    document.head.appendChild(script);
  });
  return mammothLoadPromise;
};

// ─── CSV Parser ───────────────────────────────────────────────────────────────
const parseCSV = (text) => {
  const lines = text.trim().split("\n");
  if (!lines.length) return { headers: [], rows: [] };
  const parseLine = (line) => {
    const result = [];
    let cur = "";
    let inQuote = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuote = !inQuote;
      } else if (ch === "," && !inQuote) {
        result.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    result.push(cur.trim());
    return result;
  };
  return { headers: parseLine(lines[0]), rows: lines.slice(1).map(parseLine) };
};

// ─── Shared loading / error states ───────────────────────────────────────────
const LoadingState = ({ label = "Loading…" }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
      gap: "12px",
      backgroundColor: "#f4f7fd",
      color: "#1a2e5a",
    }}
  >
    <div
      style={{
        width: "36px",
        height: "36px",
        border: "3px solid #d0d7e8",
        borderTop: "3px solid #1a2e5a",
        borderRadius: "50%",
        animation: "fp-spin 0.8s linear infinite",
      }}
    />
    <style>{`@keyframes fp-spin { to { transform: rotate(360deg); } }`}</style>
    <span style={{ fontWeight: 600, fontSize: "14px" }}>{label}</span>
  </div>
);

const ErrorState = ({ message, src }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
      gap: "14px",
      backgroundColor: "#fff5f5",
      padding: "24px",
    }}
  >
    <span style={{ fontSize: "36px" }}>⚠️</span>
    <span
      style={{
        color: "#c0392b",
        fontWeight: 600,
        maxWidth: "80%",
        textAlign: "center",
        fontSize: "14px",
      }}
    >
      {message}
    </span>
    {src && (
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "#ffffff",
          backgroundColor: "#1a2e5a",
          padding: "8px 20px",
          borderRadius: "6px",
          fontSize: "13px",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        Open File Directly
      </a>
    )}
  </div>
);

// ─── Image Viewer ─────────────────────────────────────────────────────────────
const ImageViewer = ({ src }) => {
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    setStatus("loading");
    // Pre-load via JS Image so we get reliable onload/onerror
    const img = new Image();
    img.onload = () => setStatus("ready");
    img.onerror = () => setStatus("error");
    img.src = src;
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  if (status === "loading") return <LoadingState label="Loading image…" />;
  if (status === "error")
    return (
      <ErrorState
        message="Failed to load image. The file may be unavailable or the format is unsupported."
        src={src}
      />
    );

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        padding: "20px",
        backgroundColor: "#ffffff",
        overflow: "auto",
      }}
    >
      <img
        src={src}
        alt="Preview"
        style={{
          maxWidth: "100%",
          maxHeight: "100%",
          objectFit: "contain",
          boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
        }}
      />
    </div>
  );
};

// ─── PDF Viewer ───────────────────────────────────────────────────────────────
// iframes do NOT fire onError for PDFs reliably across browsers.
// We only use onLoad to hide the spinner — no timeout, no false error state.
const PDFViewer = ({ src }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
  }, [src]);

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        position: "relative",
      }}
    >
      {loading && (
        <div
          style={{ position: "absolute", inset: 0, zIndex: 2, display: "flex" }}
        >
          <LoadingState label="Loading PDF…" />
        </div>
      )}
      <iframe
        key={src}
        src={src}
        title="PDF Preview"
        onLoad={() => setLoading(false)}
        style={{
          width: "100%",
          flex: 1,
          border: "none",
          height: "100%",
          backgroundColor: "#ffffff",
          // Keep iframe mounted always so onLoad fires; just hide while loading
          visibility: loading ? "hidden" : "visible",
        }}
      />
    </div>
  );
};

// ─── DOC / DOCX Viewer ────────────────────────────────────────────────────────
const DocViewer = ({ file }) => {
  const [html, setHtml] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setHtml(null);

    const readDoc = async () => {
      try {
        let arrayBuffer;
        if (file instanceof File) {
          arrayBuffer = await file.arrayBuffer();
        } else if (typeof file === "string") {
          const res = await fetch(file);
          if (!res.ok)
            throw new Error(`Network error: ${res.status} ${res.statusText}`);
          arrayBuffer = await res.arrayBuffer();
        } else {
          throw new Error("Unsupported file input type");
        }
        const mammoth = await loadMammoth();
        const result = await mammoth.convertToHtml({ arrayBuffer });
        if (!result || !result.value)
          throw new Error("Document appears to be empty");
        setHtml(result.value);
      } catch (err) {
        console.error("DocViewer error:", err);
        setError(err.message || "Failed to render document");
      } finally {
        setLoading(false);
      }
    };

    readDoc();
  }, [file]);

  if (loading) return <LoadingState label="Loading document…" />;
  if (error)
    return (
      <ErrorState
        message={`Could not render document: ${error}`}
        src={file instanceof File ? null : file}
      />
    );

  return (
    <div
      style={{
        flex: 1,
        overflow: "auto",
        backgroundColor: "#e8eaf0",
        padding: "24px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          boxShadow: "0 2px 16px rgba(0,0,0,0.15)",
          borderRadius: "2px",
          padding: "48px 56px",
          minHeight: "400px",
        }}
      >
        <style>{`
          .docx-body table { border-collapse: collapse; width: 100%; margin: 12px 0; }
          .docx-body td, .docx-body th { border: 1px solid #d0d7e8; padding: 8px 12px; font-size: 13px; vertical-align: top; }
          .docx-body th { background: #1a2e5a; color: #fff; font-weight: 700; }
          .docx-body p { margin: 6px 0; }
          .docx-body h1,.docx-body h2,.docx-body h3 { color: #1a2e5a; margin: 18px 0 8px; }
          .docx-body ul,.docx-body ol { padding-left: 20px; }
          .docx-body li { margin: 4px 0; }
          .docx-body strong { font-weight: 700; }
          .docx-body em { font-style: italic; }
        `}</style>
        <div
          className="docx-body"
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "14px",
            lineHeight: "1.9",
            color: "#1a1a1a",
          }}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
};

// ─── Column letter helper ─────────────────────────────────────────────────────
const colLetter = (i) => {
  let s = "";
  let n = i + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
};

// ─── XLSX / CSV Table Viewer ──────────────────────────────────────────────────
const TableViewer = ({ file, extension }) => {
  const [sheets, setSheets] = useState({});
  const [sheetNames, setSheetNames] = useState([]);
  const [activeSheet, setActiveSheet] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCell, setSelectedCell] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setSelectedCell(null);

    const readFile = async () => {
      try {
        if (extension === "csv") {
          const text =
            file instanceof File
              ? await file.text()
              : await fetch(file).then((r) => {
                  if (!r.ok) throw new Error(`Network error: ${r.status}`);
                  return r.text();
                });
          const parsed = parseCSV(text);
          setSheets({ Sheet1: parsed });
          setSheetNames(["Sheet1"]);
          setActiveSheet("Sheet1");
        } else {
          const arrayBuffer =
            file instanceof File
              ? await file.arrayBuffer()
              : await fetch(file).then((r) => {
                  if (!r.ok) throw new Error(`Network error: ${r.status}`);
                  return r.arrayBuffer();
                });
          const workbook = XLSX.read(arrayBuffer, { type: "array" });
          const names = workbook.SheetNames;
          if (!names.length) throw new Error("No sheets found in workbook");
          const allSheets = {};
          names.forEach((name) => {
            const ws = workbook.Sheets[name];
            const jsonData = XLSX.utils.sheet_to_json(ws, {
              header: 1,
              defval: "",
            });
            const headers = jsonData[0] || [];
            allSheets[name] = {
              headers: headers.map(String),
              rows: jsonData.slice(1),
            };
          });
          setSheets(allSheets);
          setSheetNames(names);
          setActiveSheet(names[0]);
        }
      } catch (err) {
        setError("Failed to load spreadsheet: " + err.message);
      } finally {
        setLoading(false);
      }
    };
    readFile();
  }, [file, extension]);

  if (loading) return <LoadingState label="Loading spreadsheet…" />;
  if (error)
    return (
      <ErrorState message={error} src={file instanceof File ? null : file} />
    );

  const current = sheets[activeSheet] || { headers: [], rows: [] };
  const filteredRows = current.rows;

  const selectedValue =
    selectedCell != null
      ? String(filteredRows[selectedCell.row]?.[selectedCell.col] ?? "")
      : "";
  const selectedRef =
    selectedCell != null
      ? `${colLetter(selectedCell.col)}${selectedCell.row + 2}`
      : "";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        overflow: "hidden",
        backgroundColor: "#f0f2f8",
      }}
    >
      {/* ── Formula bar ── */}
      <div
        style={{
          display: "flex",
          alignItems: "stretch",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #d0d7e8",
          flexShrink: 0,
          minHeight: "34px",
        }}
      >
        <div
          style={{
            minWidth: "64px",
            padding: "6px 10px",
            borderRight: "1px solid #d0d7e8",
            color: "#1a2e5a",
            fontWeight: 700,
            fontSize: "12px",
            fontFamily: "garet, sans-serif",
            textAlign: "center",
            backgroundColor: "#f4f7fd",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {selectedRef || "—"}
        </div>
        <div
          style={{
            flex: 1,
            padding: "6px 12px",
            fontSize: "13px",
            fontFamily: "garet, sans-serif",
            color: "#1a2e5a",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            lineHeight: "1.5",
            maxHeight: selectedValue.length > 80 ? "120px" : "auto",
            overflowY: selectedValue.length > 80 ? "auto" : "visible",
            transition: "max-height 0.2s ease",
          }}
        >
          {selectedValue || (
            <span style={{ color: "#b0bdd6", fontStyle: "italic" }}>
              Click a cell to view its full content
            </span>
          )}
        </div>
      </div>

      {/* ── Sheet tabs ── */}
      {sheetNames.length > 1 && (
        <div
          style={{
            display: "flex",
            gap: "0",
            backgroundColor: "#e0e5f0",
            borderBottom: "2px solid #c8d0e8",
            flexShrink: 0,
            overflowX: "auto",
          }}
        >
          {sheetNames.map((name) => (
            <button
              key={name}
              onClick={() => {
                setActiveSheet(name);
                setSelectedCell(null);
              }}
              style={{
                padding: "7px 18px",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                border: "none",
                borderRight: "1px solid #c8d0e8",
                fontFamily: "garet, sans-serif",
                letterSpacing: "0.3px",
                transition: "all 0.15s",
                whiteSpace: "nowrap",
                backgroundColor:
                  activeSheet === name ? "#ffffff" : "transparent",
                color: activeSheet === name ? "#1a2e5a" : "#5a7aaa",
                borderBottom:
                  activeSheet === name
                    ? "2px solid #1a2e5a"
                    : "2px solid transparent",
                marginBottom: activeSheet === name ? "-2px" : "0",
              }}
            >
              📄 {name}
            </button>
          ))}
        </div>
      )}

      {/* ── Table area ── */}
      {current.headers.length === 0 ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            gap: "12px",
            color: "#1a2e5a",
            backgroundColor: "#ffffff",
          }}
        >
          <span style={{ fontSize: "36px" }}>📭</span>
          <span style={{ fontWeight: 600 }}>No data found in this sheet</span>
        </div>
      ) : (
        <div style={{ flex: 1, overflow: "auto", backgroundColor: "#ffffff" }}>
          <table
            style={{
              borderCollapse: "collapse",
              fontSize: "13px",
              fontFamily: "garet, sans-serif",
              tableLayout: "fixed",
              minWidth: `${Math.max(600, current.headers.length * 130)}px`,
            }}
          >
            <colgroup>
              <col style={{ width: "48px" }} />
              {current.headers.map((_, i) => (
                <col key={i} style={{ width: "150px" }} />
              ))}
            </colgroup>
            <thead style={{ position: "sticky", top: 0, zIndex: 3 }}>
              <tr>
                <th
                  style={{
                    backgroundColor: "#e8ecf4",
                    borderRight: "1px solid #c8d0e8",
                    borderBottom: "1px solid #c8d0e8",
                    padding: "4px",
                    fontSize: "10px",
                    color: "#8aa3d0",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  #
                </th>
                {current.headers.map((_, i) => (
                  <th
                    key={i}
                    style={{
                      backgroundColor: "#e8ecf4",
                      borderRight: "1px solid #c8d0e8",
                      borderBottom: "1px solid #c8d0e8",
                      padding: "4px 8px",
                      fontSize: "10px",
                      color: "#8aa3d0",
                      textAlign: "center",
                      fontWeight: 600,
                      letterSpacing: "0.5px",
                    }}
                  >
                    {colLetter(i)}
                  </th>
                ))}
              </tr>
              <tr>
                <th
                  style={{
                    backgroundColor: "#1a2e5a",
                    borderRight: "1px solid #2d4a8a",
                    borderBottom: "2px solid #0f1d3a",
                    padding: "9px 8px",
                    fontSize: "11px",
                    color: "#8aa3d0",
                    textAlign: "center",
                    fontWeight: 600,
                  }}
                >
                  {current.rows.length}
                </th>
                {current.headers.map((h, i) => (
                  <th
                    key={i}
                    style={{
                      backgroundColor: "#1a2e5a",
                      color: "#ffffff",
                      padding: "9px 12px",
                      textAlign: "left",
                      fontWeight: 700,
                      fontSize: "12px",
                      letterSpacing: "0.3px",
                      borderRight: "1px solid #2d4a8a",
                      borderBottom: "2px solid #0f1d3a",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                    title={h}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, ri) => {
                const isSelected = selectedCell?.row === ri;
                return (
                  <tr
                    key={ri}
                    style={{
                      backgroundColor: isSelected
                        ? "#e8f0fe"
                        : ri % 2 === 0
                          ? "#ffffff"
                          : "#f7f9fd",
                    }}
                  >
                    <td
                      style={{
                        backgroundColor: isSelected ? "#c5d8fc" : "#f0f2f8",
                        borderRight: "2px solid #c8d0e8",
                        borderBottom: "1px solid #e4e8f0",
                        padding: "7px 8px",
                        textAlign: "center",
                        fontSize: "11px",
                        color: "#8aa3d0",
                        fontWeight: 600,
                        position: "sticky",
                        left: 0,
                        zIndex: 1,
                      }}
                    >
                      {ri + 2}
                    </td>
                    {current.headers.map((_, ci) => {
                      const isThisSelected =
                        selectedCell?.row === ri && selectedCell?.col === ci;
                      const cellVal = row[ci] ?? "";
                      return (
                        <td
                          key={ci}
                          onClick={() =>
                            setSelectedCell(
                              isThisSelected ? null : { row: ri, col: ci },
                            )
                          }
                          title={String(cellVal)}
                          style={{
                            padding: "7px 12px",
                            borderBottom: "1px solid #e4e8f0",
                            borderRight: "1px solid #e8ecf4",
                            color: "#1a2e5a",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            maxWidth: "150px",
                            cursor: "pointer",
                            outline: isThisSelected
                              ? "2px solid #1a2e5a"
                              : "none",
                            outlineOffset: "-2px",
                            backgroundColor: isThisSelected
                              ? "#dce8ff"
                              : "inherit",
                            transition: "background-color 0.1s",
                          }}
                        >
                          {String(cellVal)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// ─── Fallback / Unknown File Viewer ──────────────────────────────────────────
const FallbackViewer = ({ file, src }) => {
  // For unknown types, skip loading state — just show the open button immediately.
  // There's no reliable way to "preview" an unknown file type anyway.
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        gap: "12px",
        backgroundColor: "#f4f7fd",
      }}
    >
      <span style={{ fontSize: "40px" }}>📄</span>
      <span style={{ color: "#1a2e5a", fontWeight: 600, fontSize: "15px" }}>
        {getFileName(file)}
      </span>
      <span style={{ color: "#7a90b8", fontSize: "13px" }}>
        This file type cannot be previewed
      </span>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "#ffffff",
          backgroundColor: "#1a2e5a",
          padding: "9px 22px",
          borderRadius: "6px",
          fontSize: "14px",
          fontWeight: 600,
          textDecoration: "none",
          marginTop: "4px",
        }}
      >
        Open File
      </a>
    </div>
  );
};

// ─── Main FilePreview Component ───────────────────────────────────────────────
export const FilePreview = ({ fileUrl, title = "Preview", onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset index when fileUrl changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [fileUrl]);

  if (!fileUrl) {
    return <p style={{ color: "#fff", padding: 16 }}>No file selected</p>;
  }

  const files = Array.isArray(fileUrl) ? fileUrl : [fileUrl];
  const file = files[currentIndex];
  const extension = getFileExtension(file);
  // Memoize object URLs — create once per File object
  const src = file instanceof File ? URL.createObjectURL(file) : file;

  const isImage = ["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(
    extension,
  );
  const isPDF = extension === "pdf";
  const isXLSX = ["xlsx", "xls"].includes(extension);
  const isCSV = extension === "csv";
  const isDoc = ["doc", "docx"].includes(extension);

  const next = () => setCurrentIndex((p) => Math.min(p + 1, files.length - 1));
  const prev = () => setCurrentIndex((p) => Math.max(p - 1, 0));

  const renderContent = () => {
    if (isImage) return <ImageViewer key={src} src={src} />;
    if (isPDF) return <PDFViewer key={src} src={src} />;
    if (isXLSX || isCSV)
      return <TableViewer key={src} file={file} extension={extension} />;
    if (isDoc) return <DocViewer key={src} file={file} />;
    return <FallbackViewer file={file} src={src} />;
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.header}>
        <h2 style={styles.headerTitle}>{title}</h2>
        {onClose && (
          <button
            style={styles.closeBtn}
            onClick={onClose}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#ffffff";
              e.currentTarget.style.color = "#1a2e5a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#ffffff";
            }}
          >
            CLOSE
          </button>
        )}
      </div>
      <div style={styles.content}>{renderContent()}</div>
      {files.length > 1 && (
        <div style={styles.multiNav}>
          <button
            onClick={prev}
            disabled={currentIndex === 0}
            style={{
              ...styles.navBtn,
              opacity: currentIndex === 0 ? 0.4 : 1,
              cursor: currentIndex === 0 ? "not-allowed" : "pointer",
            }}
          >
            <SkipPrevious sx={{ ml: "2px", mr: "2px" }} />
          </button>
          <span style={styles.navLabel}>
            {currentIndex + 1} / {files.length}
          </span>
          <button
            onClick={next}
            disabled={currentIndex === files.length - 1}
            style={{
              ...styles.navBtn,
              opacity: currentIndex === files.length - 1 ? 0.4 : 1,
              cursor:
                currentIndex === files.length - 1 ? "not-allowed" : "pointer",
            }}
          >
            <SkipNext sx={{ ml: "2px", mr: "2px" }} />
          </button>
        </div>
      )}
    </div>
  );
};

export default FilePreview;
