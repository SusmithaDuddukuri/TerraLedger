// TerraLedger - Add corporate credit portfolio aggregation
// Domain: Corporate
// Reusable TypeScript feature foundation.

export interface CorporatePortfolioInput {
  [key: string]: unknown;
}

export interface CorporatePortfolioValidation {
  valid: boolean;
  completeness: number;
  providedFields: string[];
  missingFields: string[];
  errors: string[];
}

export const CorporatePortfolioRequiredFields = [
  "organizationId", "holdings", "retirements", "portfolioValue"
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

export function validateCorporatePortfolio(
  input: CorporatePortfolioInput
): CorporatePortfolioValidation {
  const providedFields = CorporatePortfolioRequiredFields.filter(
    (field) => hasValue(input[field])
  );

  const missingFields = CorporatePortfolioRequiredFields.filter(
    (field) => !hasValue(input[field])
  );

  const total = CorporatePortfolioRequiredFields.length;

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
