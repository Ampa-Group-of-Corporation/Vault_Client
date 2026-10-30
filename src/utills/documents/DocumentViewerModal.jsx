import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import DownloadIcon from "@mui/icons-material/Download";
import ImageViewer from "./viewers/ImageViewer";
import SpreadsheetViewer from "./viewers/SpreadsheetViewer";
import WordViewer from "./viewers/WordViewer";
import ViewerStatus from "./viewers/ViewerStatus";
import PdfViewer from "./viewers/PdfViwer";

const VIEWERS = {
  pdf: PdfViewer,
  image: ImageViewer,
  spreadsheet: SpreadsheetViewer,
  word: WordViewer,
};

// file = object returned by getFileInfo(url), or null when closed
export default function DocumentViewerModal({ file, onClose }) {
  const Viewer = file ? VIEWERS[file.type] : null;

  return (
    <Dialog
      open={Boolean(file)}
      onClose={onClose}
      maxWidth="lg"
      PaperProps={{ sx: { height: "90vh", width: "60vw" } }}
    >
      {file && (
        <>
          <DialogTitle
            sx={{ display: "flex", alignItems: "center", gap: 1, py: 1, pr: 1 }}
          >
            <file.Icon sx={{ color: file.color }} />
            <Typography
              variant="subtitle1"
              fontWeight={600}
              noWrap
              sx={{ flex: 1, minWidth: 0 }}
            >
              {file.fileName}
            </Typography>
            <Tooltip title="Open in new tab / download">
              <IconButton
                component="a"
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                download={file.fileName}
              >
                <DownloadIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Open in new tab">
              <IconButton
                component="a"
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <OpenInNewIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Close">
              <IconButton onClick={onClose}>
                <CloseIcon />
              </IconButton>
            </Tooltip>
          </DialogTitle>

          <DialogContent
            dividers
            sx={{
              p: 0,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {Viewer ? (
              // key resets viewer state (zoom, selected sheet, ...) when the file changes
              <Viewer
                key={file.url}
                url={file.url}
                title={file.fileName}
                extension={file.extension}
              />
            ) : (
              <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <ViewerStatus message="Preview is not available for this file type." />
                <Box sx={{ textAlign: "center", pb: 4 }}>
                  <Button
                    variant="contained"
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open file
                  </Button>
                </Box>
              </Box>
            )}
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}
