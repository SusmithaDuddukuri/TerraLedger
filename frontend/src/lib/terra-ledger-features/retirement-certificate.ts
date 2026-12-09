// TerraLedger - Add retirement certificate metadata validation
// Domain: Retirement
// Reusable TypeScript feature foundation.

export interface RetirementCertificateInput {
  [key: string]: unknown;
}

export interface RetirementCertificateValidation {
  valid: boolean;
  completeness: number;
  providedFields: string[];
  missingFields: string[];
  errors: string[];
}

export const RetirementCertificateRequiredFields = [
  "certificateId", "retirementId", "beneficiary", "retirementDate"
] as const;

function hasValue(value: unknown): boolean {
  if (value === null || value === undefined) return false;

  if (typeof value === "string") {
    return value.trim().length > 0;
  }

  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  if (Array.isArray(value)) {
    return value.length > 0;
  }

  if (typeof value === "object") {
    return Object.keys(value as object).length > 0;
  }

  return typeof value === "boolean";
}

export function validateRetirementCertificate(
  input: RetirementCertificateInput
): RetirementCertificateValidation {
  const providedFields = RetirementCertificateRequiredFields.filter(
    (field) => hasValue(input[field])
  );

  const missingFields = RetirementCertificateRequiredFields.filter(
    (field) => !hasValue(input[field])
  );

  const total = RetirementCertificateRequiredFields.length;

  const completeness = total === 0
    ? 100
    : Math.round((providedFields.length / total) * 100);

  return {
    valid: missingFields.length === 0,
    completeness,
    providedFields: [...providedFields],
    missingFields: [...missingFields],
    errors: missingFields.map(
      (field) => "Missing required field: " + field
    ),
  };
}
