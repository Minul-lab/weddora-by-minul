import { getAdminServices } from "@/lib/actions/admin"
import AdminServicesTable from "./services-table"

export default async function AdminServicesPage() {
  try {
    const services = await getAdminServices()
    return <AdminServicesTable initialServices={services} />
  } catch {
    return (
      <main className="min-h-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-2xl border border-red-200 bg-white p-6 text-sm text-red-700">
          Could not load services. Please refresh and try again.
        </div>
      </main>
    )
  }
}
