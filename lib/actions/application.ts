"use server";

import type { ApplicationPayload } from "@/types";
import { protectedMutation } from "@/lib/core/getsession";

const BaseUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.SERVER_DEFAULT_API ||
  "http://localhost:8000";

export const CreateApplication = async (data: ApplicationPayload) => {
  const res = await protectedMutation(`${BaseUrl}/applications`, "POST", data);

  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(result.message || "Failed to create application");
  }

  return result;
};

export const getApplicationsByUserId = async (userId: string) => {
  const res = await protectedMutation(
    `${BaseUrl}/applications/user/${userId}`,
    "GET"
  );

  if (!res.ok) {
    throw new Error("Failed to fetch applications");
  }

  return res.json();
};
export const getApplicationsByVendorId = async (vendorID: string) => {
  const res = await protectedMutation(
    `${BaseUrl}/applications/vendor/${vendorID}`,
    "GET"
  );

  if (!res.ok) {
    throw new Error("Failed to fetch applications");
  }

  return res.json();
};

export type ApplicationDecision = "accepted" | "rejected";

export const updateApplicationStatus = async (
  applicationId: string,
  status: ApplicationDecision
) => {
  const res = await protectedMutation(
    `${BaseUrl}/applications/${applicationId}/status`,
    "PATCH",
    { status }
  );

  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(result.message || "Failed to update booking request");
  }

  return result;
};

export const cancelApplication = async (applicationId: string) => {
  const res = await protectedMutation(
    `${BaseUrl}/applications/${applicationId}/cancel`,
    "PATCH"
  );

  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(result.message || "Failed to cancel booking request");
  }

  return result;
};
