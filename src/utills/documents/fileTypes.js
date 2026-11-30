import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import DescriptionIcon from "@mui/icons-material/Description";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";

// One entry per viewer type. Add a new type here + a viewer in DocumentViewerModal.
export const FILE_TYPES = {
  pdf: { label: "PDF document", Icon: PictureAsPdfIcon, color: "#D32F2F" },
  image: { label: "Image", Icon: ImageOutlinedIcon, color: "#7B1FA2" },
  spreadsheet: { label: "Spreadsheet", Icon: DescriptionIcon, color: "#188038" },
  word: { label: "Word document", Icon: ArticleOutlinedIcon, color: "#1A56DB" },
  unknown: { label: "File", Icon: InsertDriveFileOutlinedIcon, color: "#616161" },
};

// extension -> type
const EXT_MAP = {
  pdf: "pdf",
  png: "image",
  jpg: "image",
  jpeg: "image",
  gif: "image",
  webp: "image",
  bmp: "image",
  svg: "image",
  xlsx: "spreadsheet",
  xls: "spreadsheet",
  csv: "spreadsheet",
  docx: "word",
  doc: "word",
};

// Strip query string / hash first so signed URLs (S3 etc.) still work.
const cleanPath = (url = "") => url.split("#")[0].split("?")[0];

export const getFileName = (url) => {
  const raw = cleanPath(url).split("/").pop() || "";
  try {
    return decodeURIComponent(raw).replace(/^\d+-/, "");
  } catch {
    return raw.replace(/^\d+-/, "");
  }
};

export const getExtension = (fileName) => {
  const i = fileName.lastIndexOf(".");
  return i === -1 ? "" : fileName.slice(i + 1).toLowerCase();
};

export const getFileInfo = (url) => {
  const fileName = getFileName(url);
  const extension = getExtension(fileName);
  const type = EXT_MAP[extension] || "unknown";
  return { url, fileName, extension, type, ...FILE_TYPES[type] };
};