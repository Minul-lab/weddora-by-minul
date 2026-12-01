

"use server";

import { protectedMutation } from "@/lib/core/getsession";
import type { CreateServicePayload } from "@/types";

const BaseUrl =
  process.env.SERVER_DEFAULT_API ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000";

export const CreateServices = async (data: CreateServicePayload) => {
  const res = await protectedMutation(`${BaseUrl}/services`, "POST", data);

  const result = await res.json();

  if (!res.ok) {
    throw new Error("Failed to create service");
  }

  return {
    success: true,
    insertedId: String(result.insertedId),
  };
};

export const DeleteService = async (jobId: string) => {
  const res = await protectedMutation(`${BaseUrl}/services/${jobId}`, "DELETE")

  if (!res.ok) {
    throw new Error("Failed to delete service")
  }

  return res.json()
}


 
