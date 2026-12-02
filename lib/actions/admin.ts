"use server"

import { protectedMutation } from "@/lib/core/getsession"

const BaseUrl =
  process.env.SERVER_DEFAULT_API ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000"

export const getAdminServices = async () => {
  const response = await protectedMutation(`${BaseUrl}/admin/services`, "GET")
  if (!response.ok) throw new Error("Could not load services")
  return response.json()
}

export const updateAdminServiceStatus = async (id: string, status: string) => {
  const response = await protectedMutation(
    `${BaseUrl}/admin/services/${id}/status`,
    "PATCH",
    { status }
  )
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || "Could not update service")
  return result
}

export const deleteAdminService = async (id: string) => {
  const response = await protectedMutation(`${BaseUrl}/admin/services/${id}`, "DELETE")
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || "Could not delete service")
  return result
}

export const getAdminTransactions = async () => {
  const response = await protectedMutation(`${BaseUrl}/admin/transactions`, "GET")
  if (!response.ok) throw new Error("Could not load transactions")
  return response.json()
}

export const updateUserBlockedStatus = async (id: string, isBlocked: boolean) => {
  const response = await protectedMutation(
    `${BaseUrl}/users/${id}/block`,
    "PATCH",
    { isBlocked }
  )
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.message || "Could not update user status")
  return result
}

export const updateUserSubscriptionPlan = async (
  id: string,
  subscriptionPlan: "free" | "premium"
) => {
  const response = await protectedMutation(
    `${BaseUrl}/users/${id}/subscription-plan`,
    "PATCH",
    { subscriptionPlan }
  )
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(result.message || "Could not update subscription plan")
  }
  return result
}
