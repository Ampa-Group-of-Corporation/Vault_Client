import { useEffect, useState } from "react";

// Downloads a file as an ArrayBuffer (used by the spreadsheet and docx viewers).
// The file server must allow CORS for this to work.
export default function useFileBuffer(url) {
  const [state, setState] = useState({ buffer: null, loading: true, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ buffer: null, loading: true, error: null });

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load file (${res.status})`);
        return res.arrayBuffer();
      })
      .then((buffer) => {
        if (!cancelled) setState({ buffer, loading: false, error: null });
      })
      .catch((err) => {
        if (!cancelled) {
          setState({
            buffer: null,
            loading: false,
            error:
              err.message === "Failed to fetch"
                ? "Could not load the file. Check that the file server allows CORS."
                : err.message,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}