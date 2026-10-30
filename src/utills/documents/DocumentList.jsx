import { useMemo, useState } from "react";
import { Box, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { getFileInfo } from "./fileTypes";
import DocumentViewerModal from "./DocumentViewerModal";

const normalizeDocuments = (value) => {
  if (!value) return [];

  let list = value;

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      list = Array.isArray(parsed) ? parsed : [value];
    } catch {
      list = value.split(",");
    }
  }

  if (!Array.isArray(list)) return [];

  return list
    .filter((item) => typeof item === "string" && item.trim() !== "")
    .map((item) => item.trim());
};

export default function DocumentList({ documents = [], onDelete }) {
  const [activeFile, setActiveFile] = useState(null);

  const files = useMemo(
    () => normalizeDocuments(documents).map(getFileInfo),
    [documents],
  );
  
  return (
    <>
      {files.map((file, index) => (
        <Box
          key={`${file.url}-${index}`}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 1.5,
            mb: 1,
            border: "1px solid #E0E0E0",
            borderRadius: 2,
            bgcolor: "#31396c",
            "&:hover": { borderColor: "#BDBDBD" },
          }}
        >
          <file.Icon sx={{ fontSize: 34, color: file.color }} />

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="body2"
              fontWeight={600}
              color={"#b1d0e0"}
              sx={{ overflowWrap: "anywhere" }}
            >
              {file.fileName}
            </Typography>
            <Typography variant="caption" color="#b1d0e0">
              {file.label}
            </Typography>
          </Box>

          <Stack direction="row" spacing={0.5}>
            <Tooltip title="View file">
              <IconButton size="small" onClick={() => setActiveFile(file)}>
                <VisibilityOutlinedIcon
                  fontSize="small"
                  sx={{ color: "#b1d0e0" }}
                />
              </IconButton>
            </Tooltip>

            {onDelete && (
              <Tooltip title="Delete file">
                <IconButton
                  size="small"
                  onClick={() => onDelete(file.url, index)}
                  sx={{ color: "#D32F2F", "&:hover": { bgcolor: "#FDECEC" } }}
                >
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        </Box>
      ))}

      <DocumentViewerModal
        file={activeFile}
        onClose={() => setActiveFile(null)}
      />
    </>
  );
}
