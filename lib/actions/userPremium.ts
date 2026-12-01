"use server";

import { protectedMutation } from "@/lib/core/getsession";

const BaseUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.SERVER_DEFAULT_API ||
  "http://localhost:8000";

  export const getPremiumUserById = async(userId:string)=>{
    const res = await protectedMutation(`${BaseUrl}/users/${userId}/premium`, "GET")
    return res.json()
}
