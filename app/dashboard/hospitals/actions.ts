"use server";

import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { syncCurrentUser } from "@/lib/user";
import {
  HOSPITAL_FIELDS,
  parseHospital,
  type HospitalFormState,
} from "@/lib/hospital-form";

export async function createHospital(
  _prev: HospitalFormState,
  formData: FormData,
): Promise<HospitalFormState> {
  // Server Actions are public endpoints: always re-check the session here.
  await auth.protect();

  const values: HospitalFormState["values"] = {};
  for (const field of HOSPITAL_FIELDS) {
    const v = formData.get(field);
    if (typeof v === "string") values[field] = v;
  }

  const parsed = parseHospital(values);
  if (!parsed.ok) {
    return { values, errors: parsed.errors, message: "Please fix the highlighted fields." };
  }

  const user = await syncCurrentUser();
  if (!user) redirect("/sign-in");

  try {
    await prisma.hospital.create({
      data: { ...parsed.data, createdById: user.id },
    });
  } catch (error) {
    console.error("createHospital failed", error);
    return { values, errors: {}, message: "Could not save the hospital. Please try again." };
  }

  redirect("/dashboard/hospitals");
}
