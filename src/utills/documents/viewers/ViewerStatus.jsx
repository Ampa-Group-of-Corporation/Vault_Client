import { Box, CircularProgress, Typography } from "@mui/material";

export default function ViewerStatus({ loading, error, message }) {
  if (!loading && !error && !message) return null;

  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        p: 3,
        textAlign: "center",
      }}
    >
      {loading && <CircularProgress size={32} />}
      <Typography color={error ? "error" : "text.secondary"}>
        {loading ? "Loading preview..." : error || message}
      </Typography>
    </Box>
  );
}