// TerraLedger - Add retirement integrity checks
// Domain: Integrity
// Reusable TypeScript feature foundation.

export interface RetirementIntegrityInput {
  [key: string]: unknown;
}

export interface RetirementIntegrityValidation {
  valid: boolean;
  completeness: number;
  providedFields: string[];
  missingFields: string[];
  errors: string[];
}

export const RetirementIntegrityRequiredFields = [
  "creditId", "retirementId", "retiredAmount", "previousRetirementAmount"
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

export function validateRetirementIntegrity(
  input: RetirementIntegrityInput
): RetirementIntegrityValidation {
  const providedFields = RetirementIntegrityRequiredFields.filter(
    (field) => hasValue(input[field])
  );

  const missingFields = RetirementIntegrityRequiredFields.filter(
    (field) => !hasValue(input[field])
  );

  const total = RetirementIntegrityRequiredFields.length;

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
