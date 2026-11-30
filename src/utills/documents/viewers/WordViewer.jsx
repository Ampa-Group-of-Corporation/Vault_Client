import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";
import { renderAsync } from "docx-preview";
import useFileBuffer from "./useFileBuffer";
import ViewerStatus from "./ViewerStatus";

export default function WordViewer({ url, extension, title }) {
  if (extension === "doc") {
    const src = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`;
    return (
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <iframe src={src} title={title} style={{ width: "100%", height: "100%", border: 0 }} />
      </Box>
    );
  }
  return <DocxViewer url={url} />;
}

function DocxViewer({ url }) {
  const { buffer, loading, error } = useFileBuffer(url);
  const containerRef = useRef(null);
  const [renderError, setRenderError] = useState(null);

  useEffect(() => {
    if (!buffer || !containerRef.current) return;
    containerRef.current.innerHTML = "";
    setRenderError(null);

    renderAsync(buffer, containerRef.current, null, {
      inWrapper: true,
      breakPages: true,
      ignoreWidth: false,
    }).catch(() => setRenderError("Unable to render this document."));
  }, [buffer]);

  return (
    <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <ViewerStatus loading={loading} error={error || renderError} />
      {/* Container must always be mounted so the ref exists when the buffer arrives */}
      <Box
        ref={containerRef}
        sx={{
          flex: 1,
          minHeight: 0,
          overflow: "auto",
          bgcolor: "#E0E0E0",
          display: loading || error ? "none" : "block",
        }}
      />
    </Box>
  );
}