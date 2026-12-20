"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createHospital } from "../actions";
import {
  OWNERSHIP_OPTIONS,
  initialHospitalFormState,
  type HospitalField,
} from "@/lib/hospital-form";

const inputClass =
  "w-full rounded-md border border-black/15 bg-white px-3 py-2 text-sm outline-none focus:border-foreground focus:ring-1 focus:ring-foreground aria-[invalid=true]:border-red-500 dark:border-white/15 dark:bg-zinc-950";

function Label({ name, children, optional }: { name: HospitalField; children: string; optional?: boolean }) {
  return (
    <label htmlFor={name} className="text-sm font-medium">
      {children}
      {optional && <span className="ml-1 font-normal text-zinc-500">(optional)</span>}
    </label>
  );
}

function FieldError({ name, message }: { name: HospitalField; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${name}-error`} className="text-xs text-red-600">
      {message}
    </p>
  );
}

export function HospitalForm() {
  const [state, formAction, pending] = useActionState(createHospital, initialHospitalFormState);

  // Props shared by every input: name, id, kept value, and error wiring.
  const field = (name: HospitalField) => ({
    id: name,
    name,
    defaultValue: state.values[name] ?? "",
    "aria-invalid": state.errors[name] ? true : undefined,
    "aria-describedby": state.errors[name] ? `${name}-error` : undefined,
    className: inputClass,
  });


  return (
    // key resets the uncontrolled inputs to the returned values after each submit
    <form key={JSON.stringify(state.values)} action={formAction} className="flex flex-col gap-8" noValidate>
      {state.message && (
        <p role="alert" className="rounded-md border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-700 dark:text-red-400">
          {state.message}
        </p>
      )}

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-sm font-semibold text-zinc-500 uppercase">Hospital</legend>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label name="name">Name</Label>
          <input {...field("name")} required autoComplete="organization" placeholder="e.g. Central District Hospital" />
          <FieldError name="name" message={state.errors.name} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label name="ownership">Ownership</Label>
          <select {...field("ownership")} defaultValue={state.values.ownership ?? "PUBLIC"}>
            {OWNERSHIP_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError name="ownership" message={state.errors.ownership} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label name="bedCapacity" optional>Bed capacity</Label>
          <input {...field("bedCapacity")} type="number" min={0} inputMode="numeric" />
          <FieldError name="bedCapacity" message={state.errors.bedCapacity} />
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-sm font-semibold text-zinc-500 uppercase">Location</legend>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label name="location">Location</Label>
          <input {...field("location")} required autoComplete="street-address" placeholder="Street address, town or GPS" />
          <FieldError name="location" message={state.errors.location} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label name="district">District</Label>
          <input {...field("district")} required />
          <FieldError name="district" message={state.errors.district} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label name="province" optional>Province</Label>
          <input {...field("province")} autoComplete="address-level1" />
          <FieldError name="province" message={state.errors.province} />
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 text-sm font-semibold text-zinc-500 uppercase">Responsibility &amp; contact</legend>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label name="responsibility">Responsibility</Label>
          <input {...field("responsibility")} required placeholder="Person or entity in charge, e.g. Dr. A. Mabunda, Ministry of Health" />
          <FieldError name="responsibility" message={state.errors.responsibility} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label name="phone" optional>Phone</Label>
          <input {...field("phone")} type="tel" autoComplete="tel" />
          <FieldError name="phone" message={state.errors.phone} />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label name="email" optional>Email</Label>
          <input {...field("email")} type="email" autoComplete="email" />
          <FieldError name="email" message={state.errors.email} />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label name="notes" optional>Notes</Label>
          <textarea {...field("notes")} rows={3} />
          <FieldError name="notes" message={state.errors.notes} />
        </div>
      </fieldset>

      <div className="flex items-center justify-end gap-3 border-t border-black/10 pt-6 dark:border-white/10">
        <Link href="/dashboard/hospitals" className="h-10 rounded-full px-5 text-sm leading-10 text-zinc-600 dark:text-zinc-400">
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background disabled:opacity-60"
        >
          {pending ? "Saving…" : "Add hospital"}
        </button>
      </div>
    </form>
  );
}
