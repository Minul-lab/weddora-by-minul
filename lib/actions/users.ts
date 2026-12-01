"use server";

import { protectedMutation } from "@/lib/core/getsession";

const BaseUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.SERVER_DEFAULT_API ||
  "http://localhost:8000";


export const updateUserRole = async (userId: string, newRole: string) => {
  const res = await protectedMutation(
    `${BaseUrl}/users/${userId}/role`,
    "PATCH",
    { role: newRole }
  );
  return res.json();
}
