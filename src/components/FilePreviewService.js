import { useState } from "react";
import { SkipNext, SkipPrevious } from "@mui/icons-material";

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "100%",
    backgroundColor: "#1a2e5a",
    borderRadius: "8px",
    overflow: "hidden",
    fontFamily: "'Segoe UI', system-ui, sans-serif",
  },

  // ── Header (title + CLOSE button) ──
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
    fontSize: "18px",
    fontWeight: 700,
    letterSpacing: "0.3px",
    margin: 0,
  },
  closeBtn: {
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "2px solid #ffffff",
    borderRadius: "6px",
    padding: "6px 18px",
    fontSize: "13px",
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.5px",
    transition: "all 0.2s",
  },

  // ── Content area ──
  content: {
    flex: 1,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },

  // ── Multi-file nav ──
  multiNav: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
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

// ─── Helper ───────────────────────────────────────────────────────────────────
const getFileExtension = (file) => {
  if (typeof file === "string")
    return file.split(".").pop()?.toLowerCase() || "";
  if (file instanceof File)
    return file.name.split(".").pop()?.toLowerCase() || "";
  return "";
};

// ─── Main FilePreview Component ───────────────────────────────────────────────
export const FilePreview = ({ fileUrl, title = "Preview", onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!fileUrl) {
    return <p style={{ color: "#fff", padding: 16 }}>No file selected</p>;
  }

  const files = Array.isArray(fileUrl) ? fileUrl : [fileUrl];
  const file = files[currentIndex];
  const extension = getFileExtension(file);
  const src = typeof file === "string" ? file : URL.createObjectURL(file);

  const isImage = ["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(
    extension,
  );
  const isPDF = extension === "pdf";

  const next = () => setCurrentIndex((p) => Math.min(p + 1, files.length - 1));
  const prev = () => setCurrentIndex((p) => Math.max(p - 1, 0));

  return (
    <div style={styles.wrapper}>
      {/* ── Header: Title + Close ── */}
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

      {/* ── Content ── */}
      <div style={styles.content}>
        {isImage ? (
          // ── Image preview ──
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flex: 1,
              padding: "20px",
              backgroundColor: "#404040",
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
                boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
              }}
            />
          </div>
        ) : isPDF ? (
          <iframe
            src={src}
            title="PDF Preview"
            style={{
              width: "100%",
              flex: 1,
              border: "none",
              display: "block",
              minHeight: 0,
              height: "100%",
            }}
          />
        ) : (
          // ── Other files ──
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              flex: 1,
              backgroundColor: "#404040",
            }}
          >
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#4a9eff", fontSize: "16px" }}
            >
              Open File
            </a>
          </div>
        )}
      </div>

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
            <SkipPrevious sx={{ mt: "4px", ml: "2px", mr: "2px" }} />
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
            <SkipNext sx={{ mt: "4px", ml: "2px", mr: "2px" }} />
          </button>
        </div>
      )}
    </div>
  );
};

export default FilePreview;
