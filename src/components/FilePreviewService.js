import { useState } from "react";
import TouchButton from "./Buttons/TouchButton";

const getFileExtension = (file) => {
  if (typeof file === "string") {
    return file.split(".").pop()?.toLowerCase();
  }

  if (file instanceof File) {
    return file.name.split(".").pop()?.toLowerCase();
  }

  return "";
};

// export const FilePreview = ({ fileUrl }) => {
//   if (!fileUrl) return <p>No file selected</p>;

//   const extension = getFileExtension(fileUrl);

//   if (["png", "jpg", "jpeg", "gif", "svg", "webp"].includes(extension)) {
//     return (
//       <img
//         src={
//           typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl)
//         }
//         alt="Preview"
//         style={{ width: "375px", height: "auto" }}
//       />
//     );
//   }

//   if (extension === "pdf") {
//     return (
//       <iframe
//         src={
//           typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl)
//         }
//         width="375"
//         height="450"
//         title="PDF Preview"
//         style={{ border: "none" }}
//       />
//     );
//   }

//   if (["doc", "docx", "xls", "xlsx", "ppt", "pptx"].includes(extension)) {
//     return (
//       <iframe
//         src={`https://docs.google.com/gview?url=${encodeURIComponent(
//           typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl),
//         )}&embedded=true`}
//         width="375"
//         height="450"
//         title="Document Preview"
//       />
//     );
//   }

//   return (
//     <a
//       href={
//         typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl)
//       }
//       target="_blank"
//       rel="noopener noreferrer"
//     >
//       Open File
//     </a>
//   );
// };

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

  return (
    <div style={{ textAlign: "center" }}>
      {/* 📸 Preview */}
      {["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(extension) ? (
        <img
          src={src}
          alt="Preview"
          style={{
            width: "400px",
            height: "350px",
            objectFit: "contain",
          }}
        />
      ) : extension === "pdf" ? (
        <iframe
          src={src}
          width="375"
          height="400"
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
          <TouchButton text={"Prev"} onClick={prev} />
          <span
            style={{
              margin: "0 10px",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            {currentIndex + 1} / {files.length}
          </span>
          <TouchButton text={"Next"} onClick={next} />
        </div>
      )}
    </div>
  );
};
