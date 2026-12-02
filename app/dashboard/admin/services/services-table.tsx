"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { toast } from "@/components/ui/toast"
import {
  deleteAdminService,
  updateAdminServiceStatus,
} from "@/lib/actions/admin"

type AdminService = {
  _id: string | { $oid?: string }
  serviceName?: string
  category?: string
  description?: string
  price?: number
  location?: string
  image?: string
  images?: string[]
  status?: string
  approvalStatus?: string
  vendorName?: string
  businessName?: string
  vendorEmail?: string
}

const serviceId = (value: AdminService["_id"]) =>
  typeof value === "string" ? value : value.$oid || ""

export default function AdminServicesTable({
  initialServices,
}: {
  initialServices: AdminService[]
}) {
  const [services, setServices] = useState(initialServices)
  const [busyId, setBusyId] = useState("")
  const [searchText, setSearchText] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const visibleServices = useMemo(() => {
    const search = searchText.trim().toLowerCase()

    return services.filter((service) => {
      const status = (service.status || service.approvalStatus || "pending").toLowerCase()
      const vendor = service.businessName || service.vendorName || service.vendorEmail || ""
      const text = `${service.serviceName || ""} ${service.category || ""} ${service.location || ""} ${vendor}`.toLowerCase()
      return (!search || text.includes(search)) && (statusFilter === "all" || status === statusFilter)
    })
  }, [services, searchText, statusFilter])

  const changeStatus = async (service: AdminService, status: string) => {
    const id = serviceId(service._id)
    setBusyId(id)

    try {
      await updateAdminServiceStatus(id, status)
      setServices((current) =>
        current.map((item) =>
          serviceId(item._id) === id ? { ...item, status, approvalStatus: status } : item
        )
      )
      toast.add({
        type: "success",
        title: "Service updated",
        description: `The service is now ${status}.`,
      })
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not update service",
        description: error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setBusyId("")
    }
  }

  const removeService = async (service: AdminService) => {
    const id = serviceId(service._id)
    setBusyId(id)

    try {
      await deleteAdminService(id)
      setServices((current) => current.filter((item) => serviceId(item._id) !== id))
      toast.add({
        type: "success",
        title: "Service deleted",
        description: `${service.serviceName || "The service"} was removed.`,
      })
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not delete service",
        description: error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setBusyId("")
    }
  }

  return (
    <main className="min-h-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold tracking-[0.18em] text-[#A98542] uppercase">
          Admin dashboard
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#123D30]">Manage Services</h1>
        <p className="mt-2 text-sm text-[#6F8778]">
          Review vendor listings, change their status, or remove a service.
        </p>

        <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-[#E5DED2] bg-white p-4 sm:flex-row sm:items-center">
          <label className="flex-1">
            <span className="sr-only">Search services</span>
            <input
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search by service, vendor, category, or location"
              className="h-10 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F2] px-3 text-sm outline-none focus:border-[#123D30]"
            />
          </label>
          <label>
            <span className="sr-only">Filter by service status</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-10 w-full rounded-xl border border-[#E5DED2] bg-white px-3 text-sm capitalize text-[#123D30] sm:w-44"
            >
              <option value="all">All statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
              <option value="inactive">Inactive</option>
            </select>
          </label>
        </div>

        {visibleServices.length === 0 ? (
          <div className="mt-7 rounded-2xl border border-dashed border-[#D9CFBC] bg-white p-12 text-center text-[#6F8778]">
            {services.length === 0 ? "No services have been submitted yet." : "No services match those filters."}
          </div>
        ) : (
          <div className="mt-7 space-y-4">
            {visibleServices.map((service) => {
              const id = serviceId(service._id)
              const status = service.status || service.approvalStatus || "pending"
              const image = service.image || service.images?.[0]

              return (
                <article
                  key={id}
                  className="flex flex-col gap-5 rounded-2xl border border-[#E5DED2] bg-white p-5 sm:flex-row sm:items-center"
                >
                  {image ? (
                    <Image
                      src={image}
                      alt={service.serviceName || "Wedding service"}
                      width={112}
                      height={88}
                      unoptimized
                      className="h-24 w-full rounded-xl object-cover sm:w-28"
                    />
                  ) : (
                    <div className="flex h-24 w-full items-center justify-center rounded-xl bg-[#F5F0E5] font-serif text-3xl text-[#123D30] sm:w-28">
                      W
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-semibold text-[#123D30]">
                        {service.serviceName || "Untitled service"}
                      </h2>
                      <span className="rounded-full bg-[#F5F0E5] px-3 py-1 text-xs capitalize text-[#6F5120]">
                        {status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#6F8778]">
                      {service.category || "Category not provided"} · {service.location || "Location not provided"}
                    </p>
                    <p className="mt-1 text-sm text-[#6F8778]">
                      Vendor: {service.businessName || service.vendorName || service.vendorEmail || "Not provided"}
                      {service.price !== undefined && ` · $${Number(service.price).toLocaleString("en-US")}`}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    <label className="sr-only" htmlFor={`status-${id}`}>Change service status</label>
                    <select
                      id={`status-${id}`}
                      value={status}
                      disabled={busyId === id}
                      onChange={(event) => void changeStatus(service, event.target.value)}
                      className="h-10 rounded-lg border border-[#E5DED2] bg-white px-3 text-sm capitalize text-[#123D30] disabled:opacity-60"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approve</option>
                      <option value="rejected">Reject</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    <button
                      type="button"
                      disabled={busyId === id}
                      onClick={() => void removeService(service)}
                      className="h-10 rounded-lg border border-red-200 px-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
