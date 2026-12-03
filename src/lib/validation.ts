// Keep these rules in sync with vayal-vimani-vendor-mobile/src/lib/validation.ts.

export type FieldErrors = Partial<Record<SignupField, string>>;

export type SignupField =
  | "name"
  | "phone"
  | "password"
  | "confirmPassword"
  | "businessName"
  | "businessAddress"
  | "location"
  | "droneLicenseNumber"
  | "idProofType"
  | "idProofNumber"
  | "licenseDocument";

export const LICENSE_DOCUMENT_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;
export const LICENSE_DOCUMENT_MAX_BYTES = 5 * 1024 * 1024;

const EXTENSION_MIME: Record<string, string> = {
  pdf: "application/pdf",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

/** Picker MIME types are unreliable on some Android devices; fall back to the extension. */
export function resolveDocumentMimeType(name: string, mimeType?: string | null): string {
  const normalized = (mimeType || "").toLowerCase();
  if (normalized === "image/jpg") return "image/jpeg";
  if ((LICENSE_DOCUMENT_TYPES as readonly string[]).includes(normalized)) return normalized;
  const extension = name.split(".").pop()?.toLowerCase() ?? "";
  return EXTENSION_MIME[extension] ?? normalized;
}

export function validateLicenseDocument(
  document: { name: string; mimeType: string; size?: number | null } | null,
): string {
  if (!document) return "";
  if (!(LICENSE_DOCUMENT_TYPES as readonly string[]).includes(document.mimeType)) {
    return "Upload a PDF, JPG, PNG, or WebP file.";
  }
  if (document.size != null && document.size <= 0) return "The selected file is empty.";
  if (document.size != null && document.size > LICENSE_DOCUMENT_MAX_BYTES) {
    return "The license document must be 5 MB or smaller.";
  }
  return "";
}

export function formatFileSize(bytes?: number | null): string {
  if (bytes == null) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export type IdProofType = "AADHAAR" | "PAN" | "VOTER_ID" | "OTHER";

const NAME_PATTERN = /^[\p{L}][\p{L}\p{M} .'-]*$/u;
const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const LICENSE_PATTERN = /^[A-Z0-9][A-Z0-9 /-]*$/;

export function validateName(value: string, label = "Owner name"): string {
  const trimmed = value.trim();
  if (!trimmed) return `${label} is required.`;
  if (trimmed.length < 2) return `${label} must be at least 2 characters.`;
  if (trimmed.length > 150) return `${label} must not exceed 150 characters.`;
  if (!NAME_PATTERN.test(trimmed)) {
    return `${label} can only contain letters, spaces, dots, apostrophes and hyphens.`;
  }
  return "";
}

export function validateIndianMobile(digits: string): string {
  if (!digits) return "Mobile number is required.";
  if (!/^\d+$/.test(digits)) return "Mobile number can only contain digits.";
  if (digits.length !== 10) return "Mobile number must be exactly 10 digits.";
  if (!INDIAN_MOBILE.test(digits)) return "Indian mobile numbers start with 6, 7, 8 or 9.";
  if (/^(\d)\1{9}$/.test(digits)) return "Enter a real mobile number.";
  return "";
}

export function validateNewPassword(value: string): string {
  if (!value) return "Password is required.";
  if (value.length < 8) return "Password must be at least 8 characters.";
  if (value.length > 128) return "Password must not exceed 128 characters.";
  if (/^\s|\s$/.test(value)) return "Password cannot start or end with a space.";
  if (!/[A-Za-z]/.test(value) || !/\d/.test(value)) {
    return "Password must contain at least one letter and one number.";
  }
  return "";
}

export function validateConfirmPassword(password: string, confirm: string): string {
  if (!confirm) return "Confirm your password.";
  if (password !== confirm) return "Passwords do not match.";
  return "";
}

export function validateBusinessName(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "Business name is required.";
  if (trimmed.length < 2) return "Business name must be at least 2 characters.";
  if (trimmed.length > 200) return "Business name must not exceed 200 characters.";
  if (!/\p{L}/u.test(trimmed)) return "Business name must contain letters.";
  return "";
}

export function validateBusinessAddress(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.length < 10)
    return "Enter a complete address (at least 10 characters) or leave it blank.";
  if (trimmed.length > 5000) return "Business address must not exceed 5000 characters.";
  return "";
}

export function validateLocation(districtId: string, blockId: string, villageId: string): string {
  if (blockId && !districtId) return "Select a district before choosing a block.";
  if (villageId && !blockId) return "Select a block before choosing a village.";
  return "";
}

export function validateDroneLicense(value: string): string {
  const normalized = value.trim().toUpperCase();
  if (!normalized) return "Drone license number is required.";
  if (normalized.length < 4) return "Drone license number must be at least 4 characters.";
  if (normalized.length > 100) return "Drone license number must not exceed 100 characters.";
  if (!LICENSE_PATTERN.test(normalized)) {
    return "Use only letters, numbers, spaces, hyphens and slashes.";
  }
  if (!/\d/.test(normalized)) return "Drone license number must contain at least one digit.";
  return "";
}

export function normalizeIdProofNumber(type: string, value: string): string {
  const trimmed = value.trim();
  if (type === "AADHAAR") return trimmed.replace(/[\s-]/g, "");
  if (type === "PAN" || type === "VOTER_ID") return trimmed.replace(/\s/g, "").toUpperCase();
  return trimmed;
}

export function validateIdProof(
  type: string,
  rawNumber: string,
): {
  idProofType: string;
  idProofNumber: string;
} {
  const number = normalizeIdProofNumber(type, rawNumber);
  if (!type) {
    return { idProofType: "Identity proof type is required.", idProofNumber: "" };
  }
  if (!number) {
    return { idProofType: "", idProofNumber: "Identity proof number is required." };
  }
  switch (type as IdProofType) {
    case "AADHAAR":
      if (!/^\d{12}$/.test(number)) {
        return { idProofType: "", idProofNumber: "Aadhaar number must be 12 digits." };
      }
      if (/^[01]/.test(number) || !verhoeffValid(number)) {
        return { idProofType: "", idProofNumber: "Enter a valid Aadhaar number." };
      }
      break;
    case "PAN":
      if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(number)) {
        return { idProofType: "", idProofNumber: "PAN must look like ABCDE1234F." };
      }
      break;
    case "VOTER_ID":
      if (!/^[A-Z]{3}\d{7}$/.test(number)) {
        return {
          idProofType: "",
          idProofNumber: "Voter ID must be 3 letters followed by 7 digits.",
        };
      }
      break;
    case "OTHER":
      if (number.length < 4 || number.length > 50) {
        return { idProofType: "", idProofNumber: "Identity number must be 4 to 50 characters." };
      }
      if (!/^[A-Za-z0-9 /-]+$/.test(number)) {
        return {
          idProofType: "",
          idProofNumber: "Use only letters, numbers, spaces, hyphens and slashes.",
        };
      }
      break;
    default:
      return { idProofType: "Select a valid identity proof type.", idProofNumber: "" };
  }
  return { idProofType: "", idProofNumber: "" };
}

// Verhoeff checksum used by Aadhaar numbers.
const VERHOEFF_D = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];
const VERHOEFF_P = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

function verhoeffValid(digits: string): boolean {
  let c = 0;
  const reversed = digits.split("").reverse();
  for (let i = 0; i < reversed.length; i += 1) {
    c = VERHOEFF_D[c][VERHOEFF_P[i % 8][Number(reversed[i])]];
  }
  return c === 0;
}

export function validateDroneModel(value: string): string {
  const trimmed = (value ?? "").trim();
  if (!trimmed) return "Drone model is required.";
  if (trimmed.length < 2) return "Drone model must be at least 2 characters.";
  if (trimmed.length > 150) return "Drone model must not exceed 150 characters.";
  return "";
}

export function validateUavId(value: string, otherIds: string[] = []): string {
  const normalized = (value ?? "").trim().toUpperCase();
  if (!normalized) return "UAV registration ID is required.";
  if (normalized.length < 4) return "UAV registration ID must be at least 4 characters.";
  if (normalized.length > 100) return "UAV registration ID must not exceed 100 characters.";
  if (!LICENSE_PATTERN.test(normalized)) {
    return "Use only letters, numbers, spaces, hyphens and slashes.";
  }
  if (!/\d/.test(normalized)) return "UAV registration ID must contain at least one digit.";
  if (otherIds.some((id) => (id ?? "").trim().toUpperCase() === normalized)) {
    return "This UAV registration ID is already listed.";
  }
  return "";
}

export function validateCapacityLiters(value: number | undefined): string {
  if (value === undefined || value === null) return "";
  if (Number.isNaN(value)) return "Enter a valid number.";
  if (value <= 0) return "Capacity must be greater than 0 liters.";
  if (value > 999999.99) return "Capacity must be 999999.99 liters or less.";
  if (!/^\d+(\.\d{1,2})?$/.test(String(value))) return "Use at most 2 decimal places.";
  return "";
}
