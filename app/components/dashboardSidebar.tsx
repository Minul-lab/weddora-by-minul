"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Crown } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

import { authClient } from "@/lib/auth-client"
import { getPremiumUserById } from "@/lib/actions/userPremium"

import {
  LayoutDashboard,
  CalendarDays,
  UserRound,
  BriefcaseBusiness,
  PlusCircle,
  ClipboardList,
  CreditCard,
  Users,
  FileCheck,
  ReceiptText,
} from "lucide-react"

import type { DashboardRole, MenuItem } from "@/types"


const menuItemsByRole: Record<DashboardRole, MenuItem[]> = {
  customer: [
    {
      id: "overview",
      name: "Overview",
      url: "/dashboard/customer",
      icon: LayoutDashboard,
    },
    {
      id: "my-bookings",
      name: "My Bookings",
      url: "/dashboard/customer/bookings",
      icon: CalendarDays,
    },
    {
      id: "profile",
      name: "Profile Settings",
      url: "/dashboard/customer/profile",
      icon: UserRound,
    },
  ],

  vendor: [
    {
      id: "overview",
      name: "Overview",
      url: "/dashboard/vendor",
      icon: LayoutDashboard,
    },
    {
      id: "my-services",
      name: "My Services",
      url: "/dashboard/vendor/my-services",
      icon: BriefcaseBusiness,
    },
    {
      id: "add-service",
      name: "Add Service",
      url: "/dashboard/vendor/my-services/new",
      icon: PlusCircle,
    },
    {
      id: "booking-requests",
      name: "Booking Requests",
      url: "/dashboard/vendor/bookings",
      icon: ClipboardList,
    },
    {
      id: "subscription",
      name: "Subscription",
      url: "/dashboard/vendor/subscription",
      icon: CreditCard,
    },
    {
      id: "profile",
      name: "Profile Settings",
      url: "/dashboard/vendor/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      id: "overview",
      name: "Overview",
      url: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      id: "manage-users",
      name: "Manage Users",
      url: "/dashboard/admin/users",
      icon: Users,
    },
    {
      id: "manage-services",
      name: "Manage Services",
      url: "/dashboard/admin/services",
      icon: FileCheck,
    },
    {
      id: "transactions",
      name: "Transactions",
      url: "/dashboard/admin/transactions",
      icon: ReceiptText,
    },
  ],
}

const DashboardSidebar = () => {
  const { data: session, isPending } = authClient.useSession()
  const [isPremium, setIsPremium] = useState(false)

  const userRole = session?.user?.accountType || session?.user?.role
  const userId = session?.user?.id || ""

  const role: DashboardRole =
    userRole === "vendor" || userRole === "admin" ? userRole : "customer"

  useEffect(() => {
    if (role !== "vendor" || !userId) {
      setIsPremium(false)
      return
    }

    let isCurrent = true
    getPremiumUserById(userId)
      .then((user) => {
        if (isCurrent) {
          setIsPremium(user.premium || user.subscriptionPlan === "premium")
        }
      })
      .catch(() => {
        if (isCurrent) setIsPremium(false)
      })

    return () => {
      isCurrent = false
    }
  }, [role, userId])

  if (isPending) {
    return <div>Loading...</div>
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <h2 className="px-2 py-3 text-xl font-bold">Weddora</h2>
        <div className="flex items-center gap-3 px-2 pb-4">
          {session?.user.image ? (
            <Image
              src={session.user.image}
              alt={session.user.name || "Your profile"}
              width={40}
              height={40}
              unoptimized
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C6A15B] font-bold text-[#123D30]">
              {session?.user.name?.charAt(0).toUpperCase() || "U"}
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {session?.user.name || "My Account"}
            </p>
            <p className="text-xs capitalize text-white/70">{role}</p>
            {role === "vendor" && isPremium && (
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#C6A15B] px-2 py-0.5 text-[11px] font-semibold text-[#123D30]">
                <Crown className="h-3 w-3" aria-hidden="true" /> Premium vendor
              </span>
            )}
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {menuItemsByRole[role].map((item) => {
              const Icon = item.icon

              return (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton render={<a href={item.url} />}>
                    <Icon />
                    <span>{item.name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  )
}

export default DashboardSidebar
