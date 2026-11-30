import { useState } from "react";
import { Box, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import RotateRightIcon from "@mui/icons-material/RotateRight";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import ViewerStatus from "./ViewerStatus";

const MIN_ZOOM = 0.25;
const MAX_ZOOM = 4;

export default function ImageViewer({ url, title }) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [failed, setFailed] = useState(false);

  const reset = () => {
    setZoom(1);
    setRotation(0);
  };

  if (failed) return <ViewerStatus error="Unable to load this image." />;

  return (
    <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      <Stack
        direction="row"
        spacing={0.5}
        alignItems="center"
        justifyContent="center"
        sx={{ p: 0.5, borderBottom: "1px solid #E0E0E0" }}
      >
        <Tooltip title="Zoom out">
          <span>
            <IconButton
              size="small"
              disabled={zoom <= MIN_ZOOM}
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - 0.25))}
            >
              <ZoomOutIcon />
            </IconButton>
          </span>
        </Tooltip>
        <Typography variant="caption" sx={{ minWidth: 44, textAlign: "center" }}>
          {Math.round(zoom * 100)}%
        </Typography>
        <Tooltip title="Zoom in">
          <span>
            <IconButton
              size="small"
              disabled={zoom >= MAX_ZOOM}
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + 0.25))}
            >
              <ZoomInIcon />
            </IconButton>
          </span>
        </Tooltip>
        <Tooltip title="Rotate">
          <IconButton size="small" onClick={() => setRotation((r) => (r + 90) % 360)}>
            <RotateRightIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Reset">
          <IconButton size="small" onClick={reset}>
            <RestartAltIcon />
          </IconButton>
        </Tooltip>
      </Stack>

      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          overflow: "auto",
          display: "flex",
          bgcolor: "#F5F5F5",
          p: 2,
        }}
      >
        <img
          src={url}
          alt={title}
          onError={() => setFailed(true)}
          style={{
            margin: "auto",
            maxWidth: zoom === 1 ? "100%" : "none",
            maxHeight: zoom === 1 ? "100%" : "none",
            transform: `scale(${zoom}) rotate(${rotation}deg)`,
            transformOrigin: "center",
            transition: "transform 0.15s ease",
          }}
        />
      </Box>
    </Box>
  );
}