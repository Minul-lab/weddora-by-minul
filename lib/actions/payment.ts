"use server";

import { protectedMutation } from "@/lib/core/getsession";

const BaseUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.SERVER_DEFAULT_API ||
  "http://localhost:8000";
export const checkOutVerify = async (sessionId: string) => {
  const res = await protectedMutation(
    `${BaseUrl}/payments/checkout-verify/`,
    "POST",
    { sessionId }
  );
  return res.json();
};
