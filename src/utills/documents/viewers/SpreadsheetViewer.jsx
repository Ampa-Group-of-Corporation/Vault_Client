import { useMemo, useState } from "react";
import {
  Box,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import * as XLSX from "xlsx";
import useFileBuffer from "./useFileBuffer";
import ViewerStatus from "./ViewerStatus";

const MAX_ROWS = 500; // keeps big sheets from freezing the browser

// Handles .xlsx, .xls and .csv
export default function SpreadsheetViewer({ url }) {
  const { buffer, loading, error } = useFileBuffer(url);
  const [tab, setTab] = useState(0);

  const { sheets, parseError } = useMemo(() => {
    if (!buffer) return { sheets: [], parseError: null };
    try {
      const wb = XLSX.read(buffer, { type: "array" });
      const parsed = wb.SheetNames.map((name) => ({
        name,
        // raw:false -> values appear formatted exactly as in Excel (dates, currency)
        rows: XLSX.utils.sheet_to_json(wb.Sheets[name], {
          header: 1,
          defval: "",
          blankrows: false,
          raw: false,
        }),
      }));
      return { sheets: parsed, parseError: null };
    } catch {
      return { sheets: [], parseError: "Unable to read this spreadsheet." };
    }
  }, [buffer]);

  if (loading || error || parseError) {
    return <ViewerStatus loading={loading} error={error || parseError} />;
  }
  if (sheets.length === 0) return <ViewerStatus message="This file has no sheets." />;

  const current = sheets[Math.min(tab, sheets.length - 1)];
  const allRows = current.rows;
  const rows = allRows.slice(0, MAX_ROWS);
  const colCount = rows.reduce((max, r) => Math.max(max, r.length), 0);
  const [header = [], ...body] = rows;
  const pad = (row) => Array.from({ length: colCount }, (_, i) => row[i] ?? "");

  return (
    <Box sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
      {sheets.length > 1 && (
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{ borderBottom: "1px solid #E0E0E0", minHeight: 40 }}
        >
          {sheets.map((s) => (
            <Tab key={s.name} label={s.name} sx={{ minHeight: 40 }} />
          ))}
        </Tabs>
      )}

      {allRows.length === 0 ? (
        <ViewerStatus message="This sheet is empty." />
      ) : (
        <TableContainer sx={{ flex: 1, minHeight: 0 }}>
          <Table stickyHeader size="small">
            <TableHead>
              <TableRow>
                {pad(header).map((cell, i) => (
                  <TableCell key={i} sx={{ fontWeight: 700, whiteSpace: "nowrap" }}>
                    {String(cell)}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {body.map((row, r) => (
                <TableRow key={r} hover>
                  {pad(row).map((cell, c) => (
                    <TableCell key={c} sx={{ whiteSpace: "nowrap" }}>
                      {String(cell)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {allRows.length > MAX_ROWS && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ p: 1, borderTop: "1px solid #E0E0E0" }}
        >
          Showing first {MAX_ROWS} of {allRows.length} rows. Download the file to see everything.
        </Typography>
      )}
    </Box>
  );
}