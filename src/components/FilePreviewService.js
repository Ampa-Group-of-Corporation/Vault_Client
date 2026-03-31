import { useState } from "react";
import TouchButton from "./Buttons/TouchButton";
import { SkipNext, SkipPrevious } from "@mui/icons-material";

const primaryButtonStyle = {
  backgroundColor: "#2564eb00",
  color: "rgb(33 42 97)",
  border: "2px solid rgb(33 42 97)",
  borderRadius: "50%",
  cursor: "pointer",
  transition: "background-color 0.2s ease",
};

const secondaryButtonStyle = {
  backgroundColor: "#2564eb00",
  color: "rgb(33 42 97)",
  border: "2px solid rgb(33 42 97)",
  borderRadius: "50%",
  cursor: "pointer",
  transition: "background-color 0.2s ease",
};

const getFileExtension = (file) => {
  if (typeof file === "string") {
    return file.split(".").pop()?.toLowerCase();
  }

  if (file instanceof File) {
    return file.name.split(".").pop()?.toLowerCase();
  }

  return "";
};

export const FilePreview = ({ fileUrl }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!fileUrl) return <p>No file selected</p>;

  const files = Array.isArray(fileUrl) ? fileUrl : [fileUrl];

  const file = files[currentIndex];
  const extension = getFileExtension(file);
  const src = typeof file === "string" ? file : URL.createObjectURL(file);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % files.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? files.length - 1 : prev - 1));
  };

  console.log(files.length, currentIndex, "current index valus....");
  return (
    <div style={{ textAlign: "center" }}>
      {/* 📸 Preview */}
      {["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(extension) ? (
        <img
          src={src}
          alt="Preview"
          style={{
            width: "375px",
            height: "375px",                
            objectFit: "contain",
          }}
        />
      ) : extension === "pdf" ? (
        <iframe
          src={src}
          width="375"
          height="375"
          title="PDF Preview"
          style={{ border: "none" }}
        />
      ) : (
        <a href={src} target="_blank" rel="noopener noreferrer">
          Open File
        </a>
      )}

      {/* ⬅️➡️ Controls (only if multiple) */}
      {files.length > 1 && (
        <div
          style={{
            marginTop: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={prev}
            style={{
              ...secondaryButtonStyle,
              cursor: currentIndex === 0 ? "not-allowed" : "pointer",
            }}
            disabled={currentIndex === 0}
          >
            <SkipPrevious
              sx={{
                mt: "4px",
                ml: "2px",
                mr: "2px",
              }}
            />
          </button>
          <span
            style={{
              margin: "0 10px",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {currentIndex + 1} / {files.length}
          </span>
          <button
            onClick={next}
            style={{
              ...primaryButtonStyle,
              cursor:
                currentIndex === files.length - 1 ? "not-allowed" : "pointer",
            }}
            disabled={currentIndex === files.length - 1}
          >
            <SkipNext
              sx={{
                mt: "4px",
                ml: "2px",
                mr: "2px",
              }}
            />
          </button>
        </div>
      )}
    </div>
  );
};
