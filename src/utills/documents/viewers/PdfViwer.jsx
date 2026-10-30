import { Box } from "@mui/material";

// Uses the browser's built-in PDF viewer.
// If the server sends "Content-Disposition: attachment", the browser will
// download instead of previewing; fix that on the server/bucket.
export default function PdfViewer({ url, title }) {
  return (
    <Box sx={{ flex: 1, minHeight: 0 }}>
      <iframe
        src={url}
        title={title}
        style={{ width: "100%", height: "100%", border: 0 }}
      />
    </Box>
  );
}