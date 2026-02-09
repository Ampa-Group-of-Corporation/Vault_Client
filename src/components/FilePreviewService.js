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
  if (!fileUrl) return <p>No file selected</p>;

  const extension = getFileExtension(fileUrl);

  if (["png", "jpg", "jpeg", "gif", "svg", "webp"].includes(extension)) {
    return (
      <img
        src={
          typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl)
        }
        alt="Preview"
        style={{ width: "500px", height: "auto" }}
      />
    );
  }

  if (extension === "pdf") {
    return (
      <iframe
        src={
          typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl)
        }
        width="500"
        height="600"
        title="PDF Preview"
        style={{ border: "none" }}
      />
    );
  }

  if (["doc", "docx", "xls", "xlsx", "ppt", "pptx"].includes(extension)) {
    return (
      <iframe
        src={`https://docs.google.com/gview?url=${encodeURIComponent(
          typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl),
        )}&embedded=true`}
        width="500"
        height="600"
        title="Document Preview"
      />
    );
  }

  return (
    <a
      href={
        typeof fileUrl === "string" ? fileUrl : URL.createObjectURL(fileUrl)
      }
      target="_blank"
      rel="noopener noreferrer"
    >
      Open File
    </a>
  );
};
