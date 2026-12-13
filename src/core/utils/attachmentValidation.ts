export const MAX_ATTACHMENT_SIZE = {
  image: 8 * 1024 * 1024,
  document: 10 * 1024 * 1024,
};

const ALLOWED_IMAGES = new Set(["image/png", "image/jpeg"]);
const ALLOWED_DOCUMENTS = new Set([
  "application/pdf",
  "text/plain",
  "text/csv",
  "application/csv",
  "application/vnd.ms-excel",
]);

const BLOCKED_EXTENSIONS = new Set([
  "exe",
  "bat",
  "cmd",
  "scr",
  "js",
  "jsx",
  "ts",
  "tsx",
  "html",
  "htm",
  "svg",
  "php",
  "jsp",
  "asp",
  "aspx",
  "dll",
  "jar",
  "apk",
  "ps1",
  "sh",
  "bash",
  "msi",
]);

const normalizeMimeType = (value?: string | null) =>
  (value ?? "").trim().toLowerCase();

const getFileExtension = (fileName?: string | null) => {
  if (!fileName) return "";
  const match = fileName.split(/[\\/]/).pop()?.match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toLowerCase() : "";
};

const sanitizeFileName = (fileName?: string | null) => {
  const baseName = (fileName ?? "arquivo")
    .trim()
    .replace(/\\/g, "/")
    .split("/")
    .pop()
    ?.replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!baseName || baseName.length === 0) return "arquivo";

  const safeName = baseName.replace(/[^a-zA-Z0-9._ -]/g, "").trim();

  return safeName || "arquivo";
};

export const getAttachmentTypeKind = (mimeType?: string | null, fileName?: string | null) => {
  const normalizedMime = normalizeMimeType(mimeType);
  const extension = getFileExtension(fileName);

  if (normalizedMime.startsWith("image/") || ["png", "jpg", "jpeg"].includes(extension)) {
    return "image";
  }

  if (["pdf", "txt", "csv"].includes(extension) || ALLOWED_DOCUMENTS.has(normalizedMime)) {
    return "document";
  }

  return "unknown";
};

export type ValidatedAttachment = {
  valid: true;
  uri: string;
  name: string;
  type: string;
  size: number;
  isImage: boolean;
  mimeType: string;
};

export type AttachmentValidationError = {
  valid: false;
  message: string;
};

export const validateAttachment = ({
  uri,
  name,
  mimeType,
  size,
  type,
}: {
  uri: string;
  name?: string | null;
  mimeType?: string | null;
  size?: number | null;
  type?: string | null;
}): ValidatedAttachment | AttachmentValidationError => {
  if (!uri) {
    return { valid: false, message: "Arquivo sem origem válida." };
  }

  const sanitizedName = sanitizeFileName(name);
  const extension = getFileExtension(sanitizedName);
  const normalizedMime = normalizeMimeType(mimeType ?? type ?? "");
  const fileSize = Number(size ?? 0);
  const kind = getAttachmentTypeKind(normalizedMime, sanitizedName);

  if (sanitizedName.includes("..") || sanitizedName.includes("/") || sanitizedName.includes("\\")) {
    return { valid: false, message: "Nome do arquivo inválido." };
  }

  if (BLOCKED_EXTENSIONS.has(extension)) {
    return {
      valid: false,
      message: "Tipo de arquivo não permitido por segurança.",
    };
  }

  if (kind === "image") {
    if (!ALLOWED_IMAGES.has(normalizedMime) && !["png", "jpg", "jpeg"].includes(extension)) {
      return {
        valid: false,
        message: "Apenas imagens PNG e JPG/JPEG são aceitas.",
      };
    }

    if (fileSize > MAX_ATTACHMENT_SIZE.image) {
      return {
        valid: false,
        message: "A imagem excede o limite de 8 MB.",
      };
    }

    const finalMime = normalizedMime.startsWith("image/") ? normalizedMime : "image/jpeg";

    return {
      valid: true,
      uri,
      name: sanitizedName,
      type: finalMime,
      size: fileSize,
      isImage: true,
      mimeType: finalMime,
    };
  }

  if (kind === "document") {
    if (
      !ALLOWED_DOCUMENTS.has(normalizedMime) &&
      !["pdf", "txt", "csv"].includes(extension)
    ) {
      return {
        valid: false,
        message: "Documentos permitidos: PDF, TXT e CSV.",
      };
    }

    if (fileSize > MAX_ATTACHMENT_SIZE.document) {
      return {
        valid: false,
        message: "O documento excede o limite de 10 MB.",
      };
    }

    const finalMime = normalizedMime || (extension === "pdf" ? "application/pdf" : extension === "csv" ? "text/csv" : "text/plain");

    return {
      valid: true,
      uri,
      name: sanitizedName,
      type: finalMime,
      size: fileSize,
      isImage: false,
      mimeType: finalMime,
    };
  }

  return {
    valid: false,
    message: "Formato de arquivo não suportado.",
  };
};
