// Shared by the Add Hospital form (client) and its Server Action (server).

export const OWNERSHIP_OPTIONS = [
  { value: "PUBLIC", label: "Public" },
  { value: "PRIVATE", label: "Private" },
  { value: "NGO", label: "NGO / Mission" },
] as const;

export type Ownership = (typeof OWNERSHIP_OPTIONS)[number]["value"];

export const HOSPITAL_FIELDS = [
  "name",
  "ownership",
  "location",
  "district",
  "province",
  "responsibility",
  "phone",
  "email",
  "bedCapacity",
  "notes",
] as const;

export type HospitalField = (typeof HOSPITAL_FIELDS)[number];

export type HospitalFormState = {
  values: Partial<Record<HospitalField, string>>;
  errors: Partial<Record<HospitalField, string>>;
  message?: string;
};

export const initialHospitalFormState: HospitalFormState = { values: {}, errors: {} };

export type HospitalInput = {
  name: string;
  ownership: Ownership;
  location: string;
  district: string;
  province: string | null;
  responsibility: string;
  phone: string | null;
  email: string | null;
  bedCapacity: number | null;
  notes: string | null;
};

const MAX = { short: 120, long: 1000 };

/** Validates raw form values. Returns either clean data or per-field errors. */
export function parseHospital(
  values: HospitalFormState["values"],
):
  | { ok: true; data: HospitalInput }
  | { ok: false; errors: HospitalFormState["errors"] } {
  const errors: HospitalFormState["errors"] = {};
  const text = (field: HospitalField) => (values[field] ?? "").trim();
  const optional = (field: HospitalField) => text(field) || null;

  const required = (field: HospitalField, label: string) => {
    const v = text(field);
    if (!v) errors[field] = `${label} is required.`;
    else if (v.length > MAX.short) errors[field] = `${label} must be ${MAX.short} characters or fewer.`;
    return v;
  };

  const name = required("name", "Name");
  const location = required("location", "Location");
  const district = required("district", "District");
  const responsibility = required("responsibility", "Responsibility");

  const ownership = text("ownership") as Ownership;
  if (!OWNERSHIP_OPTIONS.some((o) => o.value === ownership)) {
    errors.ownership = "Choose an ownership type.";
  }

  const email = optional("email");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  const phone = optional("phone");
  if (phone && !/^[+\d][\d\s()-]{5,19}$/.test(phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  let bedCapacity: number | null = null;
  const beds = text("bedCapacity");
  if (beds) {
    bedCapacity = Number(beds);
    if (!Number.isInteger(bedCapacity) || bedCapacity < 0 || bedCapacity > 100000) {
      errors.bedCapacity = "Enter a whole number of beds.";
    }
  }

  const notes = optional("notes");
  if (notes && notes.length > MAX.long) {
    errors.notes = `Notes must be ${MAX.long} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      ownership,
      location,
      district,
      province: optional("province"),
      responsibility,
      phone,
      email,
      bedCapacity,
      notes,
    },
  };
}
